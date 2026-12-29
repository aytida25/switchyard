(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))r(l);new MutationObserver(l=>{for(const c of l)if(c.type==="childList")for(const h of c.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&r(h)}).observe(document,{childList:!0,subtree:!0});function i(l){const c={};return l.integrity&&(c.integrity=l.integrity),l.referrerPolicy&&(c.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?c.credentials="include":l.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function r(l){if(l.ep)return;l.ep=!0;const c=i(l);fetch(l.href,c)}})();var Nd={exports:{}},xl={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Lv;function mE(){if(Lv)return xl;Lv=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function i(r,l,c){var h=null;if(c!==void 0&&(h=""+c),l.key!==void 0&&(h=""+l.key),"key"in l){c={};for(var d in l)d!=="key"&&(c[d]=l[d])}else c=l;return l=c.ref,{$$typeof:o,type:r,key:h,ref:l!==void 0?l:null,props:c}}return xl.Fragment=e,xl.jsx=i,xl.jsxs=i,xl}var Ov;function gE(){return Ov||(Ov=1,Nd.exports=mE()),Nd.exports}var yt=gE(),Ld={exports:{}},le={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var zv;function _E(){if(zv)return le;zv=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),c=Symbol.for("react.consumer"),h=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),m=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),_=Symbol.for("react.lazy"),g=Symbol.for("react.activity"),x=Symbol.for("react.view_transition"),y=Symbol.iterator;function T(H){return H===null||typeof H!="object"?null:(H=y&&H[y]||H["@@iterator"],typeof H=="function"?H:null)}var D={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},M=Object.assign,S={};function L(H,V,ft){this.props=H,this.context=V,this.refs=S,this.updater=ft||D}L.prototype.isReactComponent={},L.prototype.setState=function(H,V){if(typeof H!="object"&&typeof H!="function"&&H!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,H,V,"setState")},L.prototype.forceUpdate=function(H){this.updater.enqueueForceUpdate(this,H,"forceUpdate")};function U(){}U.prototype=L.prototype;function b(H,V,ft){this.props=H,this.context=V,this.refs=S,this.updater=ft||D}var F=b.prototype=new U;F.constructor=b,M(F,L.prototype),F.isPureReactComponent=!0;var z=Array.isArray;function N(){}var P={H:null,A:null,T:null,S:null},R=Object.prototype.hasOwnProperty;function C(H,V,ft){var ct=ft.ref;return{$$typeof:o,type:H,key:V,ref:ct!==void 0?ct:null,props:ft}}function I(H,V){return C(H.type,V,H.props)}function nt(H){return typeof H=="object"&&H!==null&&H.$$typeof===o}function st(H){var V={"=":"=0",":":"=2"};return"$"+H.replace(/[=:]/g,function(ft){return V[ft]})}var dt=/\/+/g;function pt(H,V){return typeof H=="object"&&H!==null&&H.key!=null?st(""+H.key):V.toString(36)}function q(H){switch(H.status){case"fulfilled":return H.value;case"rejected":throw H.reason;default:switch(typeof H.status=="string"?H.then(N,N):(H.status="pending",H.then(function(V){H.status==="pending"&&(H.status="fulfilled",H.value=V)},function(V){H.status==="pending"&&(H.status="rejected",H.reason=V)})),H.status){case"fulfilled":return H.value;case"rejected":throw H.reason}}throw H}function rt(H,V,ft,ct,Dt){var Ut=typeof H;(Ut==="undefined"||Ut==="boolean")&&(H=null);var xt=!1;if(H===null)xt=!0;else switch(Ut){case"bigint":case"string":case"number":xt=!0;break;case"object":switch(H.$$typeof){case o:case e:xt=!0;break;case _:return xt=H._init,rt(xt(H._payload),V,ft,ct,Dt)}}if(xt)return Dt=Dt(H),xt=ct===""?"."+pt(H,0):ct,z(Dt)?(ft="",xt!=null&&(ft=xt.replace(dt,"$&/")+"/"),rt(Dt,V,ft,"",function(G){return G})):Dt!=null&&(nt(Dt)&&(Dt=I(Dt,ft+(Dt.key==null||H&&H.key===Dt.key?"":(""+Dt.key).replace(dt,"$&/")+"/")+xt)),V.push(Dt)),1;xt=0;var ht=ct===""?".":ct+":";if(z(H))for(var Tt=0;Tt<H.length;Tt++)ct=H[Tt],Ut=ht+pt(ct,Tt),xt+=rt(ct,V,ft,Ut,Dt);else if(Tt=T(H),typeof Tt=="function")for(H=Tt.call(H),Tt=0;!(ct=H.next()).done;)ct=ct.value,Ut=ht+pt(ct,Tt++),xt+=rt(ct,V,ft,Ut,Dt);else if(Ut==="object"){if(typeof H.then=="function")return rt(q(H),V,ft,ct,Dt);throw V=String(H),Error("Objects are not valid as a React child (found: "+(V==="[object Object]"?"object with keys {"+Object.keys(H).join(", ")+"}":V)+"). If you meant to render a collection of children, use an array instead.")}return xt}function Z(H,V,ft){if(H==null)return H;var ct=[],Dt=0;return rt(H,ct,"","",function(Ut){return V.call(ft,Ut,Dt++)}),ct}function tt(H){if(H._status===-1){var V=H._result,ft=V();ft.then(function(ct){(H._status===0||H._status===-1)&&(H._status=1,H._result=ct,ft.status===void 0&&(ft.status="fulfilled",ft.value=ct))},function(ct){(H._status===0||H._status===-1)&&(H._status=2,H._result=ct,ft.status===void 0&&(ft.status="rejected",ft.reason=ct))}),H._status===-1&&(H._status=0,H._result=ft)}if(H._status===1)return H._result.default;throw H._result}var ot=typeof reportError=="function"?reportError:function(H){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var V=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof H=="object"&&H!==null&&typeof H.message=="string"?String(H.message):String(H),error:H});if(!window.dispatchEvent(V))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",H);return}console.error(H)};function wt(H){var V=P.T,ft={};ft.types=V!==null?V.types:null,P.T=ft;try{var ct=H(),Dt=P.S;Dt!==null&&Dt(ft,ct),typeof ct=="object"&&ct!==null&&typeof ct.then=="function"&&ct.then(N,ot)}catch(Ut){ot(Ut)}finally{V!==null&&ft.types!==null&&(V.types=ft.types),P.T=V}}function Ft(H){var V=P.T;if(V!==null){var ft=V.types;ft===null?V.types=[H]:ft.indexOf(H)===-1&&ft.push(H)}else wt(Ft.bind(null,H))}var ie={map:Z,forEach:function(H,V,ft){Z(H,function(){V.apply(this,arguments)},ft)},count:function(H){var V=0;return Z(H,function(){V++}),V},toArray:function(H){return Z(H,function(V){return V})||[]},only:function(H){if(!nt(H))throw Error("React.Children.only expected to receive a single React element child.");return H}};return le.Activity=g,le.Children=ie,le.Component=L,le.Fragment=i,le.Profiler=l,le.PureComponent=b,le.StrictMode=r,le.Suspense=m,le.ViewTransition=x,le.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=P,le.__COMPILER_RUNTIME={__proto__:null,c:function(H){return P.H.useMemoCache(H)}},le.addTransitionType=Ft,le.cache=function(H){return function(){return H.apply(null,arguments)}},le.cacheSignal=function(){return null},le.cloneElement=function(H,V,ft){if(H==null)throw Error("The argument must be a React element, but you passed "+H+".");var ct=M({},H.props),Dt=H.key;if(V!=null)for(Ut in V.key!==void 0&&(Dt=""+V.key),V)!R.call(V,Ut)||Ut==="key"||Ut==="__self"||Ut==="__source"||Ut==="ref"&&V.ref===void 0||(ct[Ut]=V[Ut]);var Ut=arguments.length-2;if(Ut===1)ct.children=ft;else if(1<Ut){for(var xt=Array(Ut),ht=0;ht<Ut;ht++)xt[ht]=arguments[ht+2];ct.children=xt}return C(H.type,Dt,ct)},le.createContext=function(H){return H={$$typeof:h,_currentValue:H,_currentValue2:H,_threadCount:0,Provider:null,Consumer:null},H.Provider=H,H.Consumer={$$typeof:c,_context:H},H},le.createElement=function(H,V,ft){var ct,Dt={},Ut=null;if(V!=null)for(ct in V.key!==void 0&&(Ut=""+V.key),V)R.call(V,ct)&&ct!=="key"&&ct!=="__self"&&ct!=="__source"&&(Dt[ct]=V[ct]);var xt=arguments.length-2;if(xt===1)Dt.children=ft;else if(1<xt){for(var ht=Array(xt),Tt=0;Tt<xt;Tt++)ht[Tt]=arguments[Tt+2];Dt.children=ht}if(H&&H.defaultProps)for(ct in xt=H.defaultProps,xt)Dt[ct]===void 0&&(Dt[ct]=xt[ct]);return C(H,Ut,Dt)},le.createRef=function(){return{current:null}},le.forwardRef=function(H){return{$$typeof:d,render:H}},le.isValidElement=nt,le.lazy=function(H){return{$$typeof:_,_payload:{_status:-1,_result:H},_init:tt}},le.memo=function(H,V){return{$$typeof:p,type:H,compare:V===void 0?null:V}},le.startTransition=wt,le.unstable_useCacheRefresh=function(){return P.H.useCacheRefresh()},le.use=function(H){return P.H.use(H)},le.useActionState=function(H,V,ft){return P.H.useActionState(H,V,ft)},le.useCallback=function(H,V){return P.H.useCallback(H,V)},le.useContext=function(H){return P.H.useContext(H)},le.useDebugValue=function(){},le.useDeferredValue=function(H,V){return P.H.useDeferredValue(H,V)},le.useEffect=function(H,V){return P.H.useEffect(H,V)},le.useEffectEvent=function(H){return P.H.useEffectEvent(H)},le.useId=function(){return P.H.useId()},le.useImperativeHandle=function(H,V,ft){return P.H.useImperativeHandle(H,V,ft)},le.useInsertionEffect=function(H,V){return P.H.useInsertionEffect(H,V)},le.useLayoutEffect=function(H,V){return P.H.useLayoutEffect(H,V)},le.useMemo=function(H,V){return P.H.useMemo(H,V)},le.useOptimistic=function(H,V){return P.H.useOptimistic(H,V)},le.useReducer=function(H,V,ft){return P.H.useReducer(H,V,ft)},le.useRef=function(H){return P.H.useRef(H)},le.useState=function(H){return P.H.useState(H)},le.useSyncExternalStore=function(H,V,ft){return P.H.useSyncExternalStore(H,V,ft)},le.useTransition=function(){return P.H.useTransition()},le.version="19.3.1",le}var Pv;function lm(){return Pv||(Pv=1,Ld.exports=_E()),Ld.exports}var pr=lm(),Od={exports:{}},Sl={},zd={exports:{}},Pd={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Iv;function vE(){return Iv||(Iv=1,(function(o){function e(q,rt){var Z=q.length;q.push(rt);t:for(;0<Z;){var tt=Z-1>>>1,ot=q[tt];if(0<l(ot,rt))q[tt]=rt,q[Z]=ot,Z=tt;else break t}}function i(q){return q.length===0?null:q[0]}function r(q){if(q.length===0)return null;var rt=q[0],Z=q.pop();if(Z!==rt){q[0]=Z;t:for(var tt=0,ot=q.length,wt=ot>>>1;tt<wt;){var Ft=2*(tt+1)-1,ie=q[Ft],H=Ft+1,V=q[H];if(0>l(ie,Z))H<ot&&0>l(V,ie)?(q[tt]=V,q[H]=Z,tt=H):(q[tt]=ie,q[Ft]=Z,tt=Ft);else if(H<ot&&0>l(V,Z))q[tt]=V,q[H]=Z,tt=H;else break t}}return rt}function l(q,rt){var Z=q.sortIndex-rt.sortIndex;return Z!==0?Z:q.id-rt.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var c=performance;o.unstable_now=function(){return c.now()}}else{var h=Date,d=h.now();o.unstable_now=function(){return h.now()-d}}var m=[],p=[],_=1,g=null,x=3,y=!1,T=!1,D=!1,M=!1,S=typeof setTimeout=="function"?setTimeout:null,L=typeof clearTimeout=="function"?clearTimeout:null,U=typeof setImmediate<"u"?setImmediate:null;function b(q){for(var rt=i(p);rt!==null;){if(rt.callback===null)r(p);else if(rt.startTime<=q)r(p),rt.sortIndex=rt.expirationTime,e(m,rt);else break;rt=i(p)}}function F(q){if(D=!1,b(q),!T)if(i(m)!==null)T=!0,z||(z=!0,nt());else{var rt=i(p);rt!==null&&pt(F,rt.startTime-q)}}var z=!1,N=-1,P=5,R=-1;function C(){return M?!0:!(o.unstable_now()-R<P)}function I(){if(M=!1,z){var q=o.unstable_now();R=q;var rt=!0;try{t:{T=!1,D&&(D=!1,L(N),N=-1),y=!0;var Z=x;try{e:{for(b(q),g=i(m);g!==null&&!(g.expirationTime>q&&C());){var tt=g.callback;if(typeof tt=="function"){g.callback=null,x=g.priorityLevel;var ot=tt(g.expirationTime<=q);if(q=o.unstable_now(),typeof ot=="function"){g.callback=ot,b(q),rt=!0;break e}g===i(m)&&r(m),b(q)}else r(m);g=i(m)}if(g!==null)rt=!0;else{var wt=i(p);wt!==null&&pt(F,wt.startTime-q),rt=!1}}break t}finally{g=null,x=Z,y=!1}rt=void 0}}finally{rt?nt():z=!1}}}var nt;if(typeof U=="function")nt=function(){U(I)};else if(typeof MessageChannel<"u"){var st=new MessageChannel,dt=st.port2;st.port1.onmessage=I,nt=function(){dt.postMessage(null)}}else nt=function(){S(I,0)};function pt(q,rt){N=S(function(){q(o.unstable_now())},rt)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(q){q.callback=null},o.unstable_forceFrameRate=function(q){0>q||125<q?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):P=0<q?Math.floor(1e3/q):5},o.unstable_getCurrentPriorityLevel=function(){return x},o.unstable_next=function(q){switch(x){case 1:case 2:case 3:var rt=3;break;default:rt=x}var Z=x;x=rt;try{return q()}finally{x=Z}},o.unstable_requestPaint=function(){M=!0},o.unstable_runWithPriority=function(q,rt){switch(q){case 1:case 2:case 3:case 4:case 5:break;default:q=3}var Z=x;x=q;try{return rt()}finally{x=Z}},o.unstable_scheduleCallback=function(q,rt,Z){var tt=o.unstable_now();switch(typeof Z=="object"&&Z!==null?(Z=Z.delay,Z=typeof Z=="number"&&0<Z?tt+Z:tt):Z=tt,q){case 1:var ot=-1;break;case 2:ot=250;break;case 5:ot=1073741823;break;case 4:ot=1e4;break;default:ot=5e3}return ot=Z+ot,q={id:_++,callback:rt,priorityLevel:q,startTime:Z,expirationTime:ot,sortIndex:-1},Z>tt?(q.sortIndex=Z,e(p,q),i(m)===null&&q===i(p)&&(D?(L(N),N=-1):D=!0,pt(F,Z-tt))):(q.sortIndex=ot,e(m,q),T||y||(T=!0,z||(z=!0,nt()))),q},o.unstable_shouldYield=C,o.unstable_wrapCallback=function(q){var rt=x;return function(){var Z=x;x=rt;try{return q.apply(this,arguments)}finally{x=Z}}}})(Pd)),Pd}var Bv;function xE(){return Bv||(Bv=1,zd.exports=vE()),zd.exports}var Id={exports:{}},Nn={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Fv;function SE(){if(Fv)return Nn;Fv=1;var o=lm();function e(_){var g="https://react.dev/errors/"+_;if(1<arguments.length){g+="?args[]="+encodeURIComponent(arguments[1]);for(var x=2;x<arguments.length;x++)g+="&args[]="+encodeURIComponent(arguments[x])}return"Minified React error #"+_+"; visit "+g+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var r={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal"),c=Symbol.for("react.recoverable"),h=Symbol.for("react.optimistic_key");function d(_,g,x){var y=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:y==null?null:y===h?h:""+y,children:_,containerInfo:g,implementation:x}}var m=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function p(_,g){if(_==="font")return"";if(typeof g=="string")return g==="use-credentials"?g:""}return Nn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=r,Nn.browser=function(_){return{$$typeof:c,_reason:_}},Nn.createPortal=function(_,g){var x=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!g||g.nodeType!==1&&g.nodeType!==9&&g.nodeType!==11)throw Error(e(299));return d(_,g,null,x)},Nn.flushSync=function(_){var g=m.T,x=r.p;try{if(m.T=null,r.p=2,_)return _()}finally{m.T=g,r.p=x,r.d.f()}},Nn.preconnect=function(_,g){typeof _=="string"&&(g?(g=g.crossOrigin,g=typeof g=="string"?g==="use-credentials"?g:"":void 0):g=null,r.d.C(_,g))},Nn.prefetchDNS=function(_){typeof _=="string"&&r.d.D(_)},Nn.preinit=function(_,g){if(typeof _=="string"&&g&&typeof g.as=="string"){var x=g.as,y=p(x,g.crossOrigin),T=typeof g.integrity=="string"?g.integrity:void 0,D=typeof g.fetchPriority=="string"?g.fetchPriority:void 0;x==="style"?r.d.S(_,typeof g.precedence=="string"?g.precedence:void 0,{crossOrigin:y,integrity:T,fetchPriority:D}):x==="script"&&r.d.X(_,{crossOrigin:y,integrity:T,fetchPriority:D,nonce:typeof g.nonce=="string"?g.nonce:void 0})}},Nn.preinitModule=function(_,g){if(typeof _=="string")if(typeof g=="object"&&g!==null){if(g.as==null||g.as==="script"){var x=p(g.as,g.crossOrigin);r.d.M(_,{crossOrigin:x,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0})}}else g==null&&r.d.M(_)},Nn.preload=function(_,g){if(typeof _=="string"&&typeof g=="object"&&g!==null&&typeof g.as=="string"){var x=g.as,y=p(x,g.crossOrigin);r.d.L(_,x,{crossOrigin:y,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,type:typeof g.type=="string"?g.type:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0,referrerPolicy:typeof g.referrerPolicy=="string"?g.referrerPolicy:void 0,imageSrcSet:typeof g.imageSrcSet=="string"?g.imageSrcSet:void 0,imageSizes:typeof g.imageSizes=="string"?g.imageSizes:void 0,media:typeof g.media=="string"?g.media:void 0})}},Nn.preloadModule=function(_,g){if(typeof _=="string")if(g){var x=p(g.as,g.crossOrigin);r.d.m(_,{as:typeof g.as=="string"&&g.as!=="script"?g.as:void 0,crossOrigin:x,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0})}else r.d.m(_)},Nn.requestFormReset=function(_){r.d.r(_)},Nn.unstable_batchedUpdates=function(_,g){return _(g)},Nn.useFormState=function(_,g,x){return m.H.useFormState(_,g,x)},Nn.useFormStatus=function(){return m.H.useHostTransitionStatus()},Nn.version="19.3.1",Nn}var Hv;function yE(){if(Hv)return Id.exports;Hv=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),Id.exports=SE(),Id.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Gv;function ME(){if(Gv)return Sl;Gv=1;var o=xE(),e=lm(),i=yE();function r(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function c(t){for(var n=t,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(t=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?t:null}function h(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function d(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function m(t){if(c(t)!==t)throw Error(r(188))}function p(t){var n=t.alternate;if(!n){if(n=c(t),n===null)throw Error(r(188));return n!==t?null:t}for(var a=t,s=n;;){var u=a.return;if(u===null)break;var f=u.alternate;if(f===null){if(s=u.return,s!==null){a=s;continue}break}if(u.child===f.child){for(f=u.child;f;){if(f===a)return m(u),t;if(f===s)return m(u),n;f=f.sibling}throw Error(r(188))}if(a.return!==s.return)a=u,s=f;else{for(var v=!1,E=u.child;E;){if(E===a){v=!0,a=u,s=f;break}if(E===s){v=!0,s=u,a=f;break}E=E.sibling}if(!v){for(E=f.child;E;){if(E===a){v=!0,a=f,s=u;break}if(E===s){v=!0,s=f,a=u;break}E=E.sibling}if(!v)throw Error(r(189))}}if(a.alternate!==s)throw Error(r(190))}if(a.tag!==3)throw Error(r(188));return a.stateNode.current===a?t:n}function _(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=_(t),n!==null)return n;t=t.sibling}return null}function g(t,n,a,s,u,f){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&a(t,s,u,f)||(t.tag!==22||t.memoizedState===null)&&(n||t.tag!==5&&t.tag!==27)&&g(t.child,n,a,s,u,f))return!0;t=t.sibling}return!1}function x(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function y(t){var n=!1;for(t=t.return;t!==null&&(t.tag===4&&(n=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return n}function T(t){var n=[null,null],a=x(t);return a===null||D(n,t,a.child,{foundSelf:!1}),n}function D(t,n,a,s){for(;a!==null;){if(a===n)s.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(s.foundSelf)return t[1]=a,!0;t[0]=a}else if((a.tag!==22||a.memoizedState===null)&&D(t,n,a.child,s))return!0;a=a.sibling}return!1}function M(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(r(559))}}var S=null,L=null;function U(t,n,a){return t===a?!0:t===n?(S=t,!0):!1}function b(t,n,a){return t===a?(L=t,!1):t===n?(L!==null&&(S=t),!0):!1}function F(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function z(t,n,a){for(var s=0,u=t;u;u=a(u))s++;u=0;for(var f=n;f;f=a(f))u++;for(;0<s-u;)t=a(t),s--;for(;0<u-s;)n=a(n),u--;for(;s--;){if(t===n||n!==null&&t===n.alternate)return t;t=a(t),n=a(n)}return null}var N=Object.assign,P=Symbol.for("react.element"),R=Symbol.for("react.transitional.element"),C=Symbol.for("react.portal"),I=Symbol.for("react.fragment"),nt=Symbol.for("react.strict_mode"),st=Symbol.for("react.profiler"),dt=Symbol.for("react.consumer"),pt=Symbol.for("react.context"),q=Symbol.for("react.forward_ref"),rt=Symbol.for("react.suspense"),Z=Symbol.for("react.suspense_list"),tt=Symbol.for("react.memo"),ot=Symbol.for("react.lazy"),wt=Symbol.for("react.activity"),Ft=Symbol.for("react.legacy_hidden"),ie=Symbol.for("react.memo_cache_sentinel"),H=Symbol.for("react.view_transition"),V=Symbol.for("react.recoverable"),ft=Symbol.iterator;function ct(t){return t===null||typeof t!="object"?null:(t=ft&&t[ft]||t["@@iterator"],typeof t=="function"?t:null)}var Dt=Symbol.for("react.client.reference");function Ut(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===Dt?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case I:return"Fragment";case st:return"Profiler";case nt:return"StrictMode";case rt:return"Suspense";case Z:return"SuspenseList";case wt:return"Activity";case H:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case C:return"Portal";case pt:return t.displayName||"Context";case dt:return(t._context.displayName||"Context")+".Consumer";case q:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case tt:return n=t.displayName||null,n!==null?n:Ut(t.type)||"Memo";case ot:n=t._payload,t=t._init;try{return Ut(t(n))}catch{}}return null}var xt=Array.isArray,ht=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Tt=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,G={pending:!1,data:null,method:null,action:null},ve=[],kt=-1;function oe(t){return{current:t}}function Ht(t){0>kt||(t.current=ve[kt],ve[kt]=null,kt--)}function ae(t,n){kt++,ve[kt]=t.current,t.current=n}var Gt=oe(null),ue=oe(null),We=oe(null),Ze=oe(null);function O(t,n){switch(ae(We,n),ae(ue,t),ae(Gt,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?V_(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=V_(n),t=k_(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}Ht(Gt),ae(Gt,t)}function A(){Ht(Gt),Ht(ue),Ht(We)}function it(t){var n=t.memoizedState;n!==null&&(Ys._currentValue=n.memoizedState,ae(Ze,t)),n=Gt.current;var a=k_(n,t.type);n!==a&&(ae(ue,t),ae(Gt,a))}function _t(t){ue.current===t&&(Ht(Gt),Ht(ue)),Ze.current===t&&(Ht(Ze),Ys._currentValue=G)}var Mt,mt;function Yt(t){if(Mt===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);Mt=n&&n[1]||"",mt=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Mt+t+mt}var Ct=!1;function Kt(t,n){if(!t||Ct)return"";Ct=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var s={DetermineComponentFrameRoot:function(){try{if(n){var vt=function(){throw Error()};if(Object.defineProperty(vt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(vt,[])}catch(Ot){var Y=Ot}Reflect.construct(t,[],vt)}else{try{vt.call()}catch(Ot){Y=Ot}vt=!1;try{var et=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),vt=!0,new t}finally{vt&&(et!==void 0?Object.defineProperty(t.prototype,"props",et):delete t.prototype.props)}}}else{try{throw Error()}catch(Ot){Y=Ot}(vt=t())&&typeof vt.catch=="function"&&vt.catch(function(){})}}catch(Ot){if(Ot&&Y&&typeof Ot.stack=="string")return[Ot.stack,Y.stack]}return[null,null]}};s.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var u=Object.getOwnPropertyDescriptor(s.DetermineComponentFrameRoot,"name");u&&u.configurable&&Object.defineProperty(s.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var f=s.DetermineComponentFrameRoot(),v=f[0],E=f[1];if(v&&E){var B=v.split(`
`),j=E.split(`
`);for(u=s=0;s<B.length&&!B[s].includes("DetermineComponentFrameRoot");)s++;for(;u<j.length&&!j[u].includes("DetermineComponentFrameRoot");)u++;if(s===B.length||u===j.length)for(s=B.length-1,u=j.length-1;1<=s&&0<=u&&B[s]!==j[u];)u--;for(;1<=s&&0<=u;s--,u--)if(B[s]!==j[u]){if(s!==1||u!==1)do if(s--,u--,0>u||B[s]!==j[u]){var at=`
`+B[s].replace(" at new "," at ");return t.displayName&&at.includes("<anonymous>")&&(at=at.replace("<anonymous>",t.displayName)),at}while(1<=s&&0<=u);break}}}finally{Ct=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?Yt(a):""}function Jt(t,n){switch(t.tag){case 26:case 27:case 5:return Yt(t.type);case 16:return Yt("Lazy");case 13:return t.child!==n&&n!==null?Yt("Suspense Fallback"):Yt("Suspense");case 19:return Yt("SuspenseList");case 0:case 15:return Kt(t.type,!1);case 11:return Kt(t.type.render,!1);case 1:return Kt(t.type,!0);case 31:return Yt("Activity");case 30:return Yt("ViewTransition");default:return""}}function At(t){try{var n="",a=null;do n+=Jt(t,a),a=t,t=t.return;while(t);return n}catch(s){return`
Error generating stack: `+s.message+`
`+s.stack}}var zt=Object.prototype.hasOwnProperty,re=o.unstable_scheduleCallback,Qt=o.unstable_cancelCallback,Pt=o.unstable_shouldYield,fe=o.unstable_requestPaint,X=o.unstable_now,Rt=o.unstable_getCurrentPriorityLevel,Lt=o.unstable_ImmediatePriority,qt=o.unstable_UserBlockingPriority,Et=o.unstable_NormalPriority,St=o.unstable_LowPriority,Zt=o.unstable_IdlePriority,ce=o.log,Xe=o.unstable_setDisableYieldValue,Te=null,nn=null;function _n(t){if(typeof ce=="function"&&Xe(t),nn&&typeof nn.setStrictMode=="function")try{nn.setStrictMode(Te,t)}catch{}}var On=Math.clz32?Math.clz32:Yl,ua=Math.log,wo=Math.LN2;function Yl(t){return t>>>=0,t===0?32:31-(ua(t)/wo|0)|0}var yr=256,ca=262144,Mr=4194304;function mi(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function Er(t,n,a){var s=t.pendingLanes;if(s===0)return 0;var u=0,f=t.suspendedLanes,v=t.pingedLanes;t=t.warmLanes;var E=s&134217727;return E!==0?(s=E&~f,s!==0?u=mi(s):(v&=E,v!==0?u=mi(v):a||(a=E&~t,a!==0&&(u=mi(a))))):(E=s&~f,E!==0?u=mi(E):v!==0?u=mi(v):a||(a=s&~t,a!==0&&(u=mi(a)))),u===0?0:n!==0&&n!==u&&(n&f)===0&&(f=u&-u,a=n&-n,f>=a||f===32&&(a&4194048)!==0)?n:u}function Oa(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function Wl(t,n){(n&8)!==0&&(n|=n&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=n;0<a;){var s=31-On(a),u=1<<s;n|=t[s],a&=~u}return n}function sf(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function jl(){var t=Mr;return Mr<<=1,(Mr&62914560)===0&&(Mr=4194304),t}function Do(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function Tr(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function of(t,n,a,s,u,f){var v=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var E=t.entanglements,B=t.expirationTimes,j=t.hiddenUpdates;for(a=v&~a;0<a;){var at=31-On(a),vt=1<<at;E[at]=0,B[at]=-1;var Y=j[at];if(Y!==null)for(j[at]=null,at=0;at<Y.length;at++){var et=Y[at];et!==null&&(et.lane&=-536870913)}a&=~vt}s!==0&&w(t,s,0),f!==0&&u===0&&t.tag!==0&&(t.suspendedLanes|=f&~(v&~n))}function w(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var s=31-On(n);t.entangledLanes|=n,t.entanglements[s]=t.entanglements[s]|1073741824|a&261930}function K(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var s=31-On(a),u=1<<s;u&n|t[s]&n&&(t[s]|=n),a&=~u}}function lt(t,n){var a=n&-n;return a=(a&42)!==0?1:ut(a),(a&(t.suspendedLanes|n))!==0?0:a}function ut(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function Q(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function bt(){var t=Tt.p;return t!==0?t:(t=window.event,t===void 0?32:Av(t.type))}function It(t,n){var a=Tt.p;try{return Tt.p=t,n()}finally{Tt.p=a}}var Vt=Math.random().toString(36).slice(2),Nt="__reactFiber$"+Vt,Wt="__reactProps$"+Vt,ne="__reactContainer$"+Vt,te="__reactEvents$"+Vt,ye="__reactListeners$"+Vt,Be="__reactHandles$"+Vt,$e="__reactResources$"+Vt,ze="__reactMarker$"+Vt,Ue="__reactLoad$"+Vt;function ee(t){delete t[Nt],delete t[Wt],delete t[ye],delete t[Be]}function Pe(t){var n;if(n=t[Nt])return n;for(var a=t.parentNode;a;){if(n=a[ne]||a[Nt]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=sv(t);t!==null;){if(a=t[Nt])return a;t=sv(t)}return n}t=a,a=t.parentNode}return null}function xe(t){if(t=t[Nt]||t[ne]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function vn(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(r(33))}function ni(t){var n=t[$e];return n||(n=t[$e]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Ne(t){t[ze]=!0}function za(t){t[Ue]=void 0}var Ke=new Set,Gn={};function cn(t,n){rn(t,n),rn(t+"Capture",n)}function rn(t,n){for(Gn[t]=n,t=0;t<n.length;t++)Ke.add(n[t])}var zn=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),us={},Xi={};function OS(t){return zt.call(Xi,t)?!0:zt.call(us,t)?!1:zn.test(t)?Xi[t]=!0:(us[t]=!0,!1)}var Le=!1;function Cm(){var t=Le;return Le=!1,t}function Zl(t,n,a){if(OS(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var s=n.toLowerCase().slice(0,5);if(s!=="data-"&&s!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,a)}}function Kl(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,a)}}function fa(t,n,a,s){if(s===null)t.removeAttribute(a);else{switch(typeof s){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,s)}}function ii(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function wm(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function zS(t,n,a){var s=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof s<"u"&&typeof s.get=="function"&&typeof s.set=="function"){var u=s.get,f=s.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return u.call(this)},set:function(v){a=""+v,f.call(this,v)}}),Object.defineProperty(t,n,{enumerable:s.enumerable}),{getValue:function(){return a},setValue:function(v){a=""+v},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function lf(t){if(!t._valueTracker){var n=wm(t)?"checked":"value";t._valueTracker=zS(t,n,""+t[n])}}function Dm(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),s="";return t&&(s=wm(t)?t.checked?"true":"false":t.value),t=s,t!==a?(n.setValue(t),!0):!1}var PS=/[\n"\\]/g;function gi(t){return t.replace(PS,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function uf(t,n,a,s,u,f,v,E){t.name="",v!=null&&typeof v!="function"&&typeof v!="symbol"&&typeof v!="boolean"?t.type=v:t.removeAttribute("type"),n!=null?v==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+ii(n)):t.value!==""+ii(n)&&(t.value=""+ii(n)):v!=="submit"&&v!=="reset"||t.removeAttribute("value"),n!=null?v==="number"&&t.value==n?cf(t,ii(t.value)):cf(t,ii(n)):a!=null?cf(t,ii(a)):s!=null&&t.removeAttribute("value"),u==null&&f!=null&&(t.defaultChecked=!!f),u!=null&&(t.checked=u&&typeof u!="function"&&typeof u!="symbol"),E!=null&&typeof E!="function"&&typeof E!="symbol"&&typeof E!="boolean"?t.name=""+ii(E):t.removeAttribute("name")}function Um(t,n,a,s,u,f,v,E){if(f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"&&(t.type=f),n!=null||a!=null){if(!(f!=="submit"&&f!=="reset"||n!=null)){lf(t);return}a=a!=null?""+ii(a):"",n=n!=null?""+ii(n):a,E||n===t.value||(t.value=n),t.defaultValue=n}s=s??u,s=typeof s!="function"&&typeof s!="symbol"&&!!s,t.checked=E?t.checked:!!s,t.defaultChecked=!!s,v!=null&&typeof v!="function"&&typeof v!="symbol"&&typeof v!="boolean"&&(t.name=v),lf(t)}function cf(t,n){t.defaultValue!==""+n&&(t.defaultValue=""+n)}function cs(t,n,a,s){if(t=t.options,n){n={};for(var u=0;u<a.length;u++)n["$"+a[u]]=!0;for(a=0;a<t.length;a++)u=n.hasOwnProperty("$"+t[a].value),t[a].selected!==u&&(t[a].selected=u),u&&s&&(t[a].defaultSelected=!0)}else{for(a=""+ii(a),n=null,u=0;u<t.length;u++){if(t[u].value===a){t[u].selected=!0,s&&(t[u].defaultSelected=!0);return}n!==null||t[u].disabled||(n=t[u])}n!==null&&(n.selected=!0)}}function Nm(t,n,a){if(n!=null&&(n=""+ii(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+ii(a):""}function Lm(t,n,a,s){if(n==null){if(s!=null){if(a!=null)throw Error(r(92));if(xt(s)){if(1<s.length)throw Error(r(93));s=s[0]}a=s}a==null&&(a=""),n=a}a=ii(n),t.defaultValue=a,s=t.textContent,s===a&&s!==""&&s!==null&&(t.value=s),lf(t)}function fs(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var IS=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Om(t,n,a){var s=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?s?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":s?t.setProperty(n,a):typeof a!="number"||a===0||IS.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function zm(t,n,a){if(n!=null&&typeof n!="object")throw Error(r(62));if(t=t.style,a!=null){for(var s in a)!a.hasOwnProperty(s)||n!=null&&n.hasOwnProperty(s)||(s.indexOf("--")===0?t.setProperty(s,""):s==="float"?t.cssFloat="":t[s]="",Le=!0);for(var u in n)s=n[u],n.hasOwnProperty(u)&&a[u]!==s&&(Om(t,u,s),Le=!0)}else for(var f in n)n.hasOwnProperty(f)&&Om(t,f,n[f])}function ff(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var BS=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),FS=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Ql(t){return FS.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function qi(){}var hf=null;function df(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var hs=null,ds=null;function Pm(t){var n=xe(t);if(n&&(t=n.stateNode)){var a=t[Wt]||null;t:switch(t=n.stateNode,n.type){case"input":if(uf(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+gi(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var s=a[n];if(s!==t&&s.form===t.form){var u=s[Wt]||null;if(!u)throw Error(r(90));uf(s,u.value,u.defaultValue,u.defaultValue,u.checked,u.defaultChecked,u.type,u.name)}}for(n=0;n<a.length;n++)s=a[n],s.form===t.form&&Dm(s)}break t;case"textarea":Nm(t,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&cs(t,!!a.multiple,n,!1)}}}var pf=!1;function Im(t,n,a){if(pf)return t(n,a);pf=!0;try{var s=t(n);return s}finally{if(pf=!1,(hs!==null||ds!==null)&&(Qu(),hs&&(n=hs,t=ds,ds=hs=null,Pm(n),t)))for(n=0;n<t.length;n++)Pm(t[n])}}function Uo(t,n){var a=t.stateNode;if(a===null)return null;var s=a[Wt]||null;if(s===null)return null;a=s[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(s=!s.disabled)||(t=t.type,s=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!s;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(r(231,n,typeof a));return a}var ha=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),mf=!1;if(ha)try{var No={};Object.defineProperty(No,"passive",{get:function(){mf=!0}}),window.addEventListener("test",No,No),window.removeEventListener("test",No,No)}catch{mf=!1}var Pa=null,gf=null,Jl=null;function Bm(){if(Jl)return Jl;var t,n=gf,a=n.length,s,u="value"in Pa?Pa.value:Pa.textContent,f=u.length;for(t=0;t<a&&n[t]===u[t];t++);var v=a-t;for(s=1;s<=v&&n[a-s]===u[f-s];s++);return Jl=u.slice(t,1<s?1-s:void 0)}function $l(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function tu(){return!0}function Fm(){return!1}function Vn(t){function n(a,s,u,f,v){this._reactName=a,this._targetInst=u,this.type=s,this.nativeEvent=f,this.target=v,this.currentTarget=null;for(var E in t)t.hasOwnProperty(E)&&(a=t[E],this[E]=a?a(f):f[E]);return this.isDefaultPrevented=(f.defaultPrevented!=null?f.defaultPrevented:f.returnValue===!1)?tu:Fm,this.isPropagationStopped=Fm,this}return N(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=tu)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=tu)},persist:function(){},isPersistent:tu}),n}var Ia={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},eu=Vn(Ia),Lo=N({},Ia,{view:0,detail:0}),HS=Vn(Lo),_f,vf,Oo,nu=N({},Lo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Sf,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Oo&&(Oo&&t.type==="mousemove"?(_f=t.screenX-Oo.screenX,vf=t.screenY-Oo.screenY):vf=_f=0,Oo=t),_f)},movementY:function(t){return"movementY"in t?t.movementY:vf}}),Hm=Vn(nu),GS=N({},nu,{dataTransfer:0}),VS=Vn(GS),kS=N({},Lo,{relatedTarget:0}),xf=Vn(kS),XS=N({},Ia,{animationName:0,elapsedTime:0,pseudoElement:0}),qS=Vn(XS),YS=N({},Ia,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),WS=Vn(YS),jS=N({},Ia,{data:0}),Gm=Vn(jS),ZS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},KS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},QS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function JS(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=QS[t])?!!n[t]:!1}function Sf(){return JS}var $S=N({},Lo,{key:function(t){if(t.key){var n=ZS[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=$l(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?KS[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Sf,charCode:function(t){return t.type==="keypress"?$l(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?$l(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),ty=Vn($S),ey=N({},nu,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Vm=Vn(ey),ny=N({},Ia,{submitter:0}),iy=Vn(ny),ay=N({},Lo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Sf}),ry=Vn(ay),sy=N({},Ia,{propertyName:0,elapsedTime:0,pseudoElement:0}),oy=Vn(sy),ly=N({},nu,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),uy=Vn(ly),cy=N({},Ia,{newState:0,oldState:0,source:0}),fy=Vn(cy),hy=[9,13,27,32],yf=ha&&"CompositionEvent"in window,zo=null;ha&&"documentMode"in document&&(zo=document.documentMode);var dy=ha&&"TextEvent"in window&&!zo,km=ha&&(!yf||zo&&8<zo&&11>=zo),Xm=" ",qm=!1;function Ym(t,n){switch(t){case"keyup":return hy.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Wm(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var ps=!1;function py(t,n){switch(t){case"compositionend":return Wm(n);case"keypress":return n.which!==32?null:(qm=!0,Xm);case"textInput":return t=n.data,t===Xm&&qm?null:t;default:return null}}function my(t,n){if(ps)return t==="compositionend"||!yf&&Ym(t,n)?(t=Bm(),Jl=gf=Pa=null,ps=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return km&&n.locale!=="ko"?null:n.data;default:return null}}var gy={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function jm(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!gy[t.type]:n==="textarea"}function Zm(t,n,a,s){hs?ds?ds.push(s):ds=[s]:hs=s,n=ic(n,"onChange"),0<n.length&&(a=new eu("onChange","change",null,a,s),t.push({event:a,listeners:n}))}var Po=null,Io=null;function _y(t){P_(t,0)}function iu(t){var n=vn(t);if(Dm(n))return t}function Km(t,n){if(t==="change")return n}var Qm=!1;if(ha){var Mf;if(ha){var Ef="oninput"in document;if(!Ef){var Jm=document.createElement("div");Jm.setAttribute("oninput","return;"),Ef=typeof Jm.oninput=="function"}Mf=Ef}else Mf=!1;Qm=Mf&&(!document.documentMode||9<document.documentMode)}function $m(){Po&&(Po.detachEvent("onpropertychange",tg),Io=Po=null)}function tg(t){if(t.propertyName==="value"&&iu(Io)){var n=[];Zm(n,Io,t,df(t)),Im(_y,n)}}function vy(t,n,a){t==="focusin"?($m(),Po=n,Io=a,Po.attachEvent("onpropertychange",tg)):t==="focusout"&&$m()}function xy(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return iu(Io)}function Sy(t,n){if(t==="click")return iu(n)}function yy(t,n){if(t==="input"||t==="change")return iu(n)}function My(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var ai=typeof Object.is=="function"?Object.is:My;function Bo(t,n){if(ai(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),s=Object.keys(n);if(a.length!==s.length)return!1;for(s=0;s<a.length;s++){var u=a[s];if(!zt.call(n,u)||!ai(t[u],n[u]))return!1}return!0}function Tf(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function eg(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function ng(t,n){var a=eg(t);t=0;for(var s;a;){if(a.nodeType===3){if(s=t+a.textContent.length,t<=n&&s>=n)return{node:a,offset:n-t};t=s}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=eg(a)}}function ig(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?ig(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function ag(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=Tf(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=Tf(t.document)}return n}function bf(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var Ey=ha&&"documentMode"in document&&11>=document.documentMode,ms=null,Af=null,Fo=null,Rf=!1;function rg(t,n,a){var s=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Rf||ms==null||ms!==Tf(s)||(s=ms,"selectionStart"in s&&bf(s)?s={start:s.selectionStart,end:s.selectionEnd}:(s=(s.ownerDocument&&s.ownerDocument.defaultView||window).getSelection(),s={anchorNode:s.anchorNode,anchorOffset:s.anchorOffset,focusNode:s.focusNode,focusOffset:s.focusOffset}),Fo&&Bo(Fo,s)||(Fo=s,s=ic(Af,"onSelect"),0<s.length&&(n=new eu("onSelect","select",null,n,a),t.push({event:n,listeners:s}),n.target=ms)))}function br(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var gs={animationend:br("Animation","AnimationEnd"),animationiteration:br("Animation","AnimationIteration"),animationstart:br("Animation","AnimationStart"),transitionrun:br("Transition","TransitionRun"),transitionstart:br("Transition","TransitionStart"),transitioncancel:br("Transition","TransitionCancel"),transitionend:br("Transition","TransitionEnd")},Cf={},sg={};ha&&(sg=document.createElement("div").style,"AnimationEvent"in window||(delete gs.animationend.animation,delete gs.animationiteration.animation,delete gs.animationstart.animation),"TransitionEvent"in window||delete gs.transitionend.transition);function Ar(t){if(Cf[t])return Cf[t];if(!gs[t])return t;var n=gs[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in sg)return Cf[t]=n[a];return t}var og=Ar("animationend"),lg=Ar("animationiteration"),ug=Ar("animationstart"),Ty=Ar("transitionrun"),by=Ar("transitionstart"),Ay=Ar("transitioncancel"),cg=Ar("transitionend"),fg=new Map,wf="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");wf.push("scrollEnd");function Ui(t,n){fg.set(t,n),cn(n,[t])}var Ry=0;function da(t,n){if(t.name!=null&&t.name!=="auto")return t.name;if(n.autoName!==null)return n.autoName;t=zi.identifierPrefix;var a=Ry++;return t="_"+t+"t_"+a.toString(32)+"_",n.autoName=t}function hg(t){if(t==null||typeof t=="string")return t;var n=null,a=Ps;if(a!==null)for(var s=0;s<a.length;s++){var u=t[a[s]];if(u!=null){if(u==="none")return"none";n=n==null?u:n+(" "+u)}}return n??t.default}function pa(t,n){return t=hg(t),n=hg(n),n==null?t==="auto"?null:t:n==="auto"?null:n}var au=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},_i=[],_s=0,Df=0;function ru(){for(var t=_s,n=Df=_s=0;n<t;){var a=_i[n];_i[n++]=null;var s=_i[n];_i[n++]=null;var u=_i[n];_i[n++]=null;var f=_i[n];if(_i[n++]=null,s!==null&&u!==null){var v=s.pending;v===null?u.next=u:(u.next=v.next,v.next=u),s.pending=u}f!==0&&dg(a,u,f)}}function su(t,n,a,s){_i[_s++]=t,_i[_s++]=n,_i[_s++]=a,_i[_s++]=s,Df|=s,t.lanes|=s,t=t.alternate,t!==null&&(t.lanes|=s)}function Uf(t,n,a,s){return su(t,n,a,s),ou(t)}function Rr(t,n){return su(t,null,null,n),ou(t)}function dg(t,n,a){t.lanes|=a;var s=t.alternate;s!==null&&(s.lanes|=a);for(var u=!1,f=t.return;f!==null;)f.childLanes|=a,s=f.alternate,s!==null&&(s.childLanes|=a),f.tag===22&&(t=f.stateNode,t===null||t._visibility&1||(u=!0)),t=f,f=f.return;return t.tag===3?(f=t.stateNode,u&&n!==null&&(u=31-On(a),t=f.hiddenUpdates,s=t[u],s===null?t[u]=[n]:s.push(n),n.lane=a|536870912),f):null}function ou(t){if(50<ol)throw ol=0,Ku=null,Error(r(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var vs={};function Cy(t,n,a,s){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=s,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function jn(t,n,a,s){return new Cy(t,n,a,s)}function Nf(t){return t=t.prototype,!(!t||!t.isReactComponent)}function ma(t,n){var a=t.alternate;return a===null?(a=jn(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&1206910976,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function pg(t,n){t.flags&=1206910978;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function lu(t,n,a,s,u,f){var v=0;if(s=t,typeof s=="function")Nf(s)&&(v=1);else if(typeof s=="string")v=nE(t,a,Gt.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(s){case wt:return t=jn(31,a,n,u),t.elementType=wt,t.lanes=f,t;case I:return Cr(a.children,u,f,n);case nt:v=8,u|=24;break;case st:return t=jn(12,a,n,u|2),t.elementType=st,t.lanes=f,t;case rt:return t=jn(13,a,n,u),t.elementType=rt,t.lanes=f,t;case Z:return t=jn(19,a,n,u),t.elementType=Z,t.lanes=f,t;case Ft:case H:return t=u|32,t=jn(30,a,n,t),t.elementType=H,t.lanes=f,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof s=="object"&&s!==null)switch(s.$$typeof){case pt:v=10;break t;case dt:v=9;break t;case q:v=11;break t;case tt:v=14;break t;case ot:v=16,s=null;break t}v=29,a=Error(r(130,t===null?"null":typeof t,"")),s=null}return n=jn(v,a,n,u),n.elementType=t,n.type=s,n.lanes=f,n}function Cr(t,n,a,s){return t=jn(7,t,s,n),t.lanes=a,t}function Lf(t,n,a){return t=jn(6,t,null,n),t.lanes=a,t}function mg(t){var n=jn(18,null,null,0);return n.stateNode=t,n}function Of(t,n,a){return n=jn(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var gg=new WeakMap;function vi(t,n){if(typeof t=="object"&&t!==null){var a=gg.get(t);return a!==void 0?a:(n={value:t,source:n,stack:At(n)},gg.set(t,n),n)}return{value:t,source:n,stack:At(n)}}var xs=[],Ss=0,uu=null,Ho=0,xi=[],Si=0,Ba=null,Yi=1,Wi="";function ga(t,n){xs[Ss++]=Ho,xs[Ss++]=uu,uu=t,Ho=n}function _g(t,n,a){xi[Si++]=Yi,xi[Si++]=Wi,xi[Si++]=Ba,Ba=t;var s=Yi;t=Wi;var u=32-On(s)-1;s&=~(1<<u),a+=1;var f=32-On(n)+u;if(30<f){var v=u-u%5;f=(s&(1<<v)-1).toString(32),s>>=v,u-=v,Yi=1<<32-On(n)+u|a<<u|s,Wi=f+t}else Yi=1<<f|a<<u|s,Wi=t}function cu(t){t.return!==null&&(ga(t,1),_g(t,1,0))}function zf(t){for(;t===uu;)uu=xs[--Ss],xs[Ss]=null,Ho=xs[--Ss],xs[Ss]=null;for(;t===Ba;)Ba=xi[--Si],xi[Si]=null,Wi=xi[--Si],xi[Si]=null,Yi=xi[--Si],xi[Si]=null}function vg(t,n){xi[Si++]=Yi,xi[Si++]=Wi,xi[Si++]=Ba,Yi=n.id,Wi=n.overflow,Ba=t}var En=null,Qe=null,Se=!1,Fa=null,yi=!1,Pf=Error(r(519));function Ha(t){var n=Error(r(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Go(vi(n,t)),Pf}function xg(t){var n=t.stateNode,a=t.type,s=t.memoizedProps;switch(n[Nt]=t,n[Wt]=s,a){case"dialog":Ee("cancel",n),Ee("close",n);break;case"iframe":case"object":case"embed":Ee("load",n);break;case"video":case"audio":for(a=0;a<ul.length;a++)Ee(ul[a],n);break;case"source":Ee("error",n);break;case"img":case"image":case"link":Ee("error",n),Ee("load",n);break;case"details":Ee("toggle",n);break;case"input":Ee("invalid",n),Um(n,s.value,s.defaultValue,s.checked,s.defaultChecked,s.type,s.name,!0);break;case"select":Ee("invalid",n);break;case"textarea":Ee("invalid",n),Lm(n,s.value,s.defaultValue,s.children)}a=s.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||s.suppressHydrationWarning===!0||H_(n.textContent,a)?(s.popover!=null&&(Ee("beforetoggle",n),Ee("toggle",n)),s.onScroll!=null&&Ee("scroll",n),s.onScrollEnd!=null&&Ee("scrollend",n),s.onClick!=null&&(n.onclick=qi),n=!0):n=!1,n||Ha(t,!0)}function fu(t){for(En=t.return;En;)switch(En.tag){case 5:case 31:case 13:yi=!1;return;case 27:case 3:yi=!0;return;default:En=En.return}}function ys(t){if(t!==En)return!1;if(!Se)return fu(t),Se=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||hd(t.type,t.memoizedProps)),a=!a),a&&Qe&&Ha(t),fu(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(317));Qe=rv(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(317));Qe=rv(t)}else n===27?(n=Qe,nr(t.type)?(t=yd,yd=null,Qe=t):Qe=n):Qe=En?Ei(t.stateNode.nextSibling):null;return!0}function wr(){Qe=En=null,Se=!1}function If(){var t=Fa;return t!==null&&(Qn===null?Qn=t:Qn.push.apply(Qn,t),Fa=null),t}function Go(t){Fa===null?Fa=[t]:Fa.push(t)}var Bf=oe(null),Dr=null,_a=null;function Ga(t,n,a){ae(Bf,n._currentValue),n._currentValue=a}function va(t){t._currentValue=Bf.current,Ht(Bf)}function hu(t,n,a){for(;t!==null;){var s=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,s!==null&&(s.childLanes|=n)):s!==null&&(s.childLanes&n)!==n&&(s.childLanes|=n),t===a)break;t=t.return}}function Ff(t,n,a,s){var u=t.child;for(u!==null&&(u.return=t);u!==null;){var f=u.dependencies;if(f!==null){var v=u.child;f=f.firstContext;t:for(;f!==null;){var E=f;f=u;for(var B=0;B<n.length;B++)if(E.context===n[B]){f.lanes|=a,E=f.alternate,E!==null&&(E.lanes|=a),hu(f.return,a,t),s||(v=null);break t}f=E.next}}else if(u.tag===18){if(v=u.return,v===null)throw Error(r(341));v.lanes|=a,f=v.alternate,f!==null&&(f.lanes|=a),hu(v,a,t),v=null}else u.tag===13&&u.memoizedState!==null&&u.memoizedState.dehydrated===null?(u.lanes|=a,v=u.alternate,v!==null&&(v.lanes|=a),hu(u.return,a,t),v=u.child,v=v!==null?v.sibling:null):v=u.child;if(v!==null)v.return=u;else for(v=u;v!==null;){if(v===t){v=null;break}if(u=v.sibling,u!==null){u.return=v.return,v=u;break}v=v.return}u=v}}function Ur(t,n,a,s){t=null;for(var u=n,f=!1;u!==null;){if(!f){if((u.flags&524288)!==0)f=!0;else if((u.flags&262144)!==0)break}if(u.tag===10){var v=u.alternate;if(v===null)throw Error(r(387));if(v=v.memoizedProps,v!==null){var E=u.type;ai(u.pendingProps.value,v.value)||(t!==null?t.push(E):t=[E])}}else if(u===Ze.current){if(v=u.alternate,v===null)throw Error(r(387));v.memoizedState.memoizedState!==u.memoizedState.memoizedState&&(t!==null?t.push(Ys):t=[Ys])}u=u.return}return t!==null&&Ff(n,t,a,s),n.flags|=262144,t!==null}function du(t){for(t=t.firstContext;t!==null;){if(!ai(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Nr(t){Dr=t,_a=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Rn(t){return Sg(Dr,t)}function pu(t,n){return Dr===null&&Nr(t),Sg(t,n)}function Sg(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},_a===null){if(t===null)throw Error(r(308));_a=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else _a=_a.next=n;return a}var wy=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,s){t.push(s)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},Dy=o.unstable_scheduleCallback,Uy=o.unstable_NormalPriority,fn={$$typeof:pt,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Hf(){return{controller:new wy,data:new Map,refCount:0}}function Vo(t){t.refCount--,t.refCount===0&&Dy(Uy,function(){t.controller.abort()})}function yg(t,n){if((t.pendingLanes&4194048)!==0){var a=t.transitionTypes;for(a===null&&(a=t.transitionTypes=[]),t=0;t<n.length;t++){var s=n[t];a.indexOf(s)===-1&&a.push(s)}}}var ko=null;function Ny(t){var n=t.transitionTypes;return t.transitionTypes=null,n}var Xo=null,Gf=0,Lr=0,Ms=null;function Ly(t,n){if(Xo===null){var a=Xo=[];Gf=0,Lr=id(),Ms={status:"pending",value:void 0,then:function(s){a.push(s)}}}return Gf++,n.then(Mg,Mg),n}function Mg(){if(--Gf===0&&(ko=null,Xo!==null)){Ms!==null&&(Ms.status="fulfilled");var t=Xo;Xo=null,Lr=0,Ms=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function Oy(t,n){var a=[],s={status:"pending",value:null,reason:null,then:function(u){a.push(u)}};return t.then(function(){s.status="fulfilled",s.value=n;for(var u=0;u<a.length;u++)(0,a[u])(n)},function(u){for(s.status="rejected",s.reason=u,u=0;u<a.length;u++)(0,a[u])(void 0)}),s}var Eg=ht.S;ht.S=function(t,n){if(m_=X(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&Ly(t,n),ko!==null)for(var a=Hs;a!==null;)yg(a,ko),a=a.next;if(a=t.types,a!==null){for(var s=Hs;s!==null;)yg(s,a),s=s.next;if(Lr!==0){s=ko,s===null&&(s=ko=[]);for(var u=0;u<a.length;u++){var f=a[u];s.indexOf(f)===-1&&s.push(f)}}}Eg!==null&&Eg(t,n)};var Or=oe(null);function Vf(){var t=Or.current;return t!==null?t:je.pooledCache}function mu(t,n){n===null?ae(Or,Or.current):ae(Or,n.pool)}function Tg(){var t=Vf();return t===null?null:{parent:fn._currentValue,pool:t}}var Es=Error(r(460)),kf=Error(r(474)),gu=Error(r(542)),_u={then:function(){}};function bg(t){return t=t.status,t==="fulfilled"||t==="rejected"}function Ag(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then(qi,qi),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,Cg(t),t===void 0&&!("reason"in n)?Error(r(600)):t;default:if(typeof n.status=="string")n.then(qi,qi);else{if(t=je,t!==null&&100<t.shellSuspendCounter)throw Error(r(482));t=n,t.status="pending",t.then(function(s){if(n.status==="pending"){var u=n;u.status="fulfilled",u.value=s}},function(s){if(n.status==="pending"){var u=n;u.status="rejected",u.reason=s}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,Cg(t),t}throw Pr=n,Es}}function zr(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Pr=a,Es):a}}var Pr=null;function Rg(){if(Pr===null)throw Error(r(459));var t=Pr;return Pr=null,t}function Cg(t){if(t===Es||t===gu)throw Error(r(483))}var Ts=null,qo=0;function vu(t){var n=qo;return qo+=1,Ts===null&&(Ts=[]),Ag(Ts,t,n)}function Va(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function xu(t,n){throw n.$$typeof===P?Error(r(525)):(t=Object.prototype.toString.call(n),Error(r(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function wg(t){function n(W,k){if(t){var J=W.deletions;J===null?(W.deletions=[k],W.flags|=16):J.push(k)}}function a(W,k){if(!t)return null;for(;k!==null;)n(W,k),k=k.sibling;return null}function s(W){for(var k=new Map;W!==null;)W.key===null?k.set(W.index,W):k.set(W.key,W),W=W.sibling;return k}function u(W,k){return W=ma(W,k),W.index=0,W.sibling=null,W}function f(W,k,J){return W.index=J,t?(J=W.alternate,J!==null?(J=J.index,J<k?(W.flags|=2,k):J):(W.flags|=134217730,k)):(W.flags|=1048576,k)}function v(W){return t&&W.alternate===null&&(W.flags|=134217730),W}function E(W,k,J,gt){return k===null||k.tag!==6?(k=Lf(J,W.mode,gt),k.return=W,k):(k=u(k,J),k.return=W,k)}function B(W,k,J,gt){var Xt=J.type;return Xt===I?(W=at(W,k,J.props.children,gt,J.key),Va(W,J),W):k!==null&&(k.elementType===Xt||typeof Xt=="object"&&Xt!==null&&Xt.$$typeof===ot&&zr(Xt)===k.type)?(k=u(k,J.props),Va(k,J),k.return=W,k):(k=lu(J.type,J.key,J.props,null,W.mode,gt),Va(k,J),k.return=W,k)}function j(W,k,J,gt){return k===null||k.tag!==4||k.stateNode.containerInfo!==J.containerInfo||k.stateNode.implementation!==J.implementation?(k=Of(J,W.mode,gt),k.return=W,k):(k=u(k,J.children||[]),k.return=W,k)}function at(W,k,J,gt,Xt){return k===null||k.tag!==7?(k=Cr(J,W.mode,gt,Xt),k.return=W,k):(k=u(k,J),k.return=W,k)}function vt(W,k,J){if(typeof k=="string"&&k!==""||typeof k=="number"||typeof k=="bigint")return k=Lf(""+k,W.mode,J),k.return=W,k;if(typeof k=="object"&&k!==null){switch(k.$$typeof){case R:return J=lu(k.type,k.key,k.props,null,W.mode,J),Va(J,k),J.return=W,J;case C:return k=Of(k,W.mode,J),k.return=W,k;case ot:return k=zr(k),vt(W,k,J)}if(xt(k)||ct(k))return k=Cr(k,W.mode,J,null),k.return=W,k;if(typeof k.then=="function")return vt(W,vu(k),J);if(k.$$typeof===pt)return vt(W,pu(W,k),J);xu(W,k)}return null}function Y(W,k,J,gt){var Xt=k!==null?k.key:null;if(typeof J=="string"&&J!==""||typeof J=="number"||typeof J=="bigint")return Xt!==null?null:E(W,k,""+J,gt);if(typeof J=="object"&&J!==null){switch(J.$$typeof){case R:return J.key===Xt?B(W,k,J,gt):null;case C:return J.key===Xt?j(W,k,J,gt):null;case ot:return J=zr(J),Y(W,k,J,gt)}if(xt(J)||ct(J))return Xt!==null?null:at(W,k,J,gt,null);if(typeof J.then=="function")return Y(W,k,vu(J),gt);if(J.$$typeof===pt)return Y(W,k,pu(W,J),gt);xu(W,J)}return null}function et(W,k,J,gt,Xt){if(typeof gt=="string"&&gt!==""||typeof gt=="number"||typeof gt=="bigint")return W=W.get(J)||null,E(k,W,""+gt,Xt);if(typeof gt=="object"&&gt!==null){switch(gt.$$typeof){case R:return W=W.get(gt.key===null?J:gt.key)||null,B(k,W,gt,Xt);case C:return W=W.get(gt.key===null?J:gt.key)||null,j(k,W,gt,Xt);case ot:return gt=zr(gt),et(W,k,J,gt,Xt)}if(xt(gt)||ct(gt))return W=W.get(J)||null,at(k,W,gt,Xt,null);if(typeof gt.then=="function")return et(W,k,J,vu(gt),Xt);if(gt.$$typeof===pt)return et(W,k,J,pu(k,gt),Xt);xu(k,gt)}return null}function Ot(W,k,J,gt){for(var Xt=null,Ae=null,$t=k,se=k=0,pn=null;$t!==null&&se<J.length;se++){$t.index>se?(pn=$t,$t=null):pn=$t.sibling;var De=Y(W,$t,J[se],gt);if(De===null){$t===null&&($t=pn);break}t&&$t&&De.alternate===null&&n(W,$t),k=f(De,k,se),Ae===null?Xt=De:Ae.sibling=De,Ae=De,$t=pn}if(se===J.length)return a(W,$t),Se&&ga(W,se),Xt;if($t===null){for(;se<J.length;se++)$t=vt(W,J[se],gt),$t!==null&&(k=f($t,k,se),Ae===null?Xt=$t:Ae.sibling=$t,Ae=$t);return Se&&ga(W,se),Xt}for($t=s($t);se<J.length;se++)pn=et($t,W,se,J[se],gt),pn!==null&&(t&&(De=pn.alternate,De!==null&&$t.delete(De.key===null?se:De.key)),k=f(pn,k,se),Ae===null?Xt=pn:Ae.sibling=pn,Ae=pn);return t&&$t.forEach(function(or){return n(W,or)}),Se&&ga(W,se),Xt}function jt(W,k,J,gt){if(J==null)throw Error(r(151));for(var Xt=null,Ae=null,$t=k,se=k=0,pn=null,De=J.next();$t!==null&&!De.done;se++,De=J.next()){$t.index>se?(pn=$t,$t=null):pn=$t.sibling;var or=Y(W,$t,De.value,gt);if(or===null){$t===null&&($t=pn);break}t&&$t&&or.alternate===null&&n(W,$t),k=f(or,k,se),Ae===null?Xt=or:Ae.sibling=or,Ae=or,$t=pn}if(De.done)return a(W,$t),Se&&ga(W,se),Xt;if($t===null){for(;!De.done;se++,De=J.next())De=vt(W,De.value,gt),De!==null&&(k=f(De,k,se),Ae===null?Xt=De:Ae.sibling=De,Ae=De);return Se&&ga(W,se),Xt}for($t=s($t);!De.done;se++,De=J.next())De=et($t,W,se,De.value,gt),De!==null&&(t&&(pn=De.alternate,pn!==null&&$t.delete(pn.key===null?se:pn.key)),k=f(De,k,se),Ae===null?Xt=De:Ae.sibling=De,Ae=De);return t&&$t.forEach(function(pE){return n(W,pE)}),Se&&ga(W,se),Xt}function me(W,k,J,gt){if(typeof J=="object"&&J!==null&&J.type===I&&J.key===null&&J.props.ref===void 0&&(J=J.props.children),typeof J=="object"&&J!==null){switch(J.$$typeof){case R:t:{for(var Xt=J.key;k!==null;){if(k.key===Xt){if(Xt=J.type,Xt===I){if(k.tag===7){a(W,k.sibling),gt=u(k,J.props.children),Va(gt,J),gt.return=W,W=gt;break t}}else if(k.elementType===Xt||typeof Xt=="object"&&Xt!==null&&Xt.$$typeof===ot&&zr(Xt)===k.type){a(W,k.sibling),gt=u(k,J.props),Va(gt,J),gt.return=W,W=gt;break t}a(W,k);break}else n(W,k);k=k.sibling}J.type===I?(gt=Cr(J.props.children,W.mode,gt,J.key),Va(gt,J),gt.return=W,W=gt):(gt=lu(J.type,J.key,J.props,null,W.mode,gt),Va(gt,J),gt.return=W,W=gt)}return v(W);case C:t:{for(Xt=J.key;k!==null;){if(k.key===Xt)if(k.tag===4&&k.stateNode.containerInfo===J.containerInfo&&k.stateNode.implementation===J.implementation){a(W,k.sibling),gt=u(k,J.children||[]),gt.return=W,W=gt;break t}else{a(W,k);break}else n(W,k);k=k.sibling}gt=Of(J,W.mode,gt),gt.return=W,W=gt}return v(W);case ot:return J=zr(J),me(W,k,J,gt)}if(xt(J))return Ot(W,k,J,gt);if(ct(J)){if(Xt=ct(J),typeof Xt!="function")throw Error(r(150));return J=Xt.call(J),jt(W,k,J,gt)}if(typeof J.then=="function")return me(W,k,vu(J),gt);if(J.$$typeof===pt)return me(W,k,pu(W,J),gt);xu(W,J)}return typeof J=="string"&&J!==""||typeof J=="number"||typeof J=="bigint"?(J=""+J,k!==null&&k.tag===6?(a(W,k.sibling),gt=u(k,J),gt.return=W,W=gt):(a(W,k),gt=Lf(J,W.mode,gt),gt.return=W,W=gt),v(W)):a(W,k)}return function(W,k,J,gt){try{qo=0;var Xt=me(W,k,J,gt);return Ts=null,Xt}catch($t){if($t===Es||$t===gu)throw $t;var Ae=jn(29,$t,null,W.mode);return Ae.lanes=gt,Ae.return=W,Ae}finally{}}}var Ir=wg(!0),Dg=wg(!1),ka=!1;function Xf(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function qf(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Xa(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function qa(t,n,a){var s=t.updateQueue;if(s===null)return null;if(s=s.shared,(Ie&2)!==0){var u=s.pending;return u===null?n.next=n:(n.next=u.next,u.next=n),s.pending=n,n=ou(t),dg(t,null,a),n}return su(t,s,n,a),ou(t)}function Yo(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var s=n.lanes;s&=t.pendingLanes,a|=s,n.lanes=a,K(t,a)}}function Yf(t,n){var a=t.updateQueue,s=t.alternate;if(s!==null&&(s=s.updateQueue,a===s)){var u=null,f=null;if(a=a.firstBaseUpdate,a!==null){do{var v={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};f===null?u=f=v:f=f.next=v,a=a.next}while(a!==null);f===null?u=f=n:f=f.next=n}else u=f=n;a={baseState:s.baseState,firstBaseUpdate:u,lastBaseUpdate:f,shared:s.shared,callbacks:s.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var Wf=!1;function Wo(){if(Wf){var t=Ms;if(t!==null)throw t}}function jo(t,n,a,s){Wf=!1;var u=t.updateQueue;ka=!1;var f=u.firstBaseUpdate,v=u.lastBaseUpdate,E=u.shared.pending;if(E!==null){u.shared.pending=null;var B=E,j=B.next;B.next=null,v===null?f=j:v.next=j,v=B;var at=t.alternate;at!==null&&(at=at.updateQueue,E=at.lastBaseUpdate,E!==v&&(E===null?at.firstBaseUpdate=j:E.next=j,at.lastBaseUpdate=B))}if(f!==null){var vt=u.baseState;v=0,at=j=B=null,E=f;do{var Y=E.lane&-536870913,et=Y!==E.lane;if(et?(be&Y)===Y:(s&Y)===Y){Y!==0&&Y===Lr&&(Wf=!0),at!==null&&(at=at.next={lane:0,tag:E.tag,payload:E.payload,callback:null,next:null});t:{var Ot=t,jt=E;Y=n;var me=a;switch(jt.tag){case 1:if(Ot=jt.payload,typeof Ot=="function"){vt=Ot.call(me,vt,Y);break t}vt=Ot;break t;case 3:Ot.flags=Ot.flags&-65537|128;case 0:if(Ot=jt.payload,Y=typeof Ot=="function"?Ot.call(me,vt,Y):Ot,Y==null)break t;vt=N({},vt,Y);break t;case 2:ka=!0}}Y=E.callback,Y!==null&&(t.flags|=64,et&&(t.flags|=8192),et=u.callbacks,et===null?u.callbacks=[Y]:et.push(Y))}else et={lane:Y,tag:E.tag,payload:E.payload,callback:E.callback,next:null},at===null?(j=at=et,B=vt):at=at.next=et,v|=Y;if(E=E.next,E===null){if(E=u.shared.pending,E===null)break;et=E,E=et.next,et.next=null,u.lastBaseUpdate=et,u.shared.pending=null}}while(!0);at===null&&(B=vt),u.baseState=B,u.firstBaseUpdate=j,u.lastBaseUpdate=at,f===null&&(u.shared.lanes=0),Ja|=v,t.lanes=v,t.memoizedState=vt}}function Ug(t,n){if(typeof t!="function")throw Error(r(191,t));t.call(n)}function Ng(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)Ug(a[t],n)}var Ya=oe(null),Su=oe(0);function Lg(t,n){t=Ea,ae(Su,t),ae(Ya,n),Ea=t|n.baseLanes}function jf(){ae(Su,Ea),ae(Ya,Ya.current)}function Zf(){Ea=Su.current,Ht(Ya),Ht(Su)}var Cn=oe(null),Pn=null;function Wa(t){var n=t.alternate;ae(wn,wn.current&1),ae(Cn,t),Pn===null&&(n===null||Ya.current!==null||n.memoizedState!==null)&&(Pn=t)}function Kf(t){ae(wn,wn.current),ae(Cn,t),Pn===null&&(Pn=t)}function Og(t){t.tag===22?(ae(wn,wn.current),ae(Cn,t),Pn===null&&(Pn=t)):ja()}function ja(){ae(wn,wn.current),ae(Cn,Cn.current)}function ri(t){Ht(Cn),Pn===t&&(Pn=null),Ht(wn)}var wn=oe(0);function Zo(t,n){ae(Cn,Cn.current),ae(wn,n)}function Qf(t){Ht(wn),Ht(Cn),Pn===t&&(Pn=null)}function yu(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||xd(a)||Sd(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var xa=0,pe=null,qe=null,hn=null,Mu=!1,bs=!1,Br=!1,Eu=0,Ko=0,As=null,zy=0;function sn(){throw Error(r(321))}function Jf(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!ai(t[a],n[a]))return!1;return!0}function $f(t,n,a,s,u,f){return xa=f,pe=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,ht.H=t===null||t.memoizedState===null?_0:v0,Br=!1,f=a(s,u),Br=!1,bs&&(f=Pg(n,a,s,u)),zg(t),f}function zg(t){ht.H=Du;var n=qe!==null&&qe.next!==null;if(xa=0,hn=qe=pe=null,Mu=!1,Ko=0,As=null,n)throw Error(r(300));t===null||dn||(t=t.dependencies,t!==null&&du(t)&&(dn=!0))}function Pg(t,n,a,s){pe=t;var u=0;do{if(bs&&(As=null),Ko=0,bs=!1,25<=u)throw Error(r(301));if(u+=1,hn=qe=null,t.updateQueue!=null){var f=t.updateQueue;f.lastEffect=null,f.events=null,f.stores=null,f.memoCache!=null&&(f.memoCache.index=0)}ht.H=ky,f=n(a,s)}while(bs);return f}function Py(){var t=ht.H,n=t.useState()[0];return n=typeof n.then=="function"?Qo(n):n,t=t.useState()[0],(qe!==null?qe.memoizedState:null)!==t&&(pe.flags|=1024),n}function th(){var t=Eu!==0;return Eu=0,t}function eh(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function nh(t){if(Mu){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}Mu=!1}xa=0,hn=qe=pe=null,bs=!1,Ko=Eu=0,As=null}function kn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return hn===null?pe.memoizedState=hn=t:hn=hn.next=t,hn}function un(){if(qe===null){var t=pe.alternate;t=t!==null?t.memoizedState:null}else t=qe.next;var n=hn===null?pe.memoizedState:hn.next;if(n!==null)hn=n,qe=t;else{if(t===null)throw pe.alternate===null?Error(r(467)):Error(r(310));qe=t,t={memoizedState:qe.memoizedState,baseState:qe.baseState,baseQueue:qe.baseQueue,queue:qe.queue,next:null},hn===null?pe.memoizedState=hn=t:hn=hn.next=t}return hn}function Tu(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Qo(t){var n=Ko;return Ko+=1,As===null&&(As=[]),t=Ag(As,t,n),n=pe,(hn===null?n.memoizedState:hn.next)===null&&(n=n.alternate,ht.H=n===null||n.memoizedState===null?_0:v0),t}function bu(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return Qo(t);if(t.$$typeof===V)return;if(t.$$typeof===pt)return Rn(t)}throw Error(r(438,String(t)))}function ih(t){var n=null,a=pe.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var s=pe.alternate;s!==null&&(s=s.updateQueue,s!==null&&(s=s.memoCache,s!=null&&(n={data:s.data.map(function(u){return u.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=Tu(),pe.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),s=0;s<t;s++)a[s]=ie;return n.index++,a}function Sa(t,n){return typeof n=="function"?n(t):n}function Au(t){var n=un();return ah(n,qe,t)}function ah(t,n,a){var s=t.queue;if(s===null)throw Error(r(311));s.lastRenderedReducer=a;var u=t.baseQueue,f=s.pending;if(f!==null){if(u!==null){var v=u.next;u.next=f.next,f.next=v}n.baseQueue=u=f,s.pending=null}if(f=t.baseState,u===null)t.memoizedState=f;else{n=u.next;var E=v=null,B=null,j=n,at=!1;do{var vt=j.lane&-536870913;if(vt!==j.lane?(be&vt)===vt:(xa&vt)===vt){var Y=j.revertLane;if(Y===0)B!==null&&(B=B.next={lane:0,revertLane:0,gesture:null,action:j.action,hasEagerState:j.hasEagerState,eagerState:j.eagerState,next:null}),vt===Lr&&(at=!0);else if((xa&Y)===Y){j=j.next,Y===Lr&&(at=!0);continue}else vt={lane:0,revertLane:j.revertLane,gesture:null,action:j.action,hasEagerState:j.hasEagerState,eagerState:j.eagerState,next:null},B===null?(E=B=vt,v=f):B=B.next=vt,pe.lanes|=Y,Ja|=Y;vt=j.action,Br&&a(f,vt),f=j.hasEagerState?j.eagerState:a(f,vt)}else Y={lane:vt,revertLane:j.revertLane,gesture:j.gesture,action:j.action,hasEagerState:j.hasEagerState,eagerState:j.eagerState,next:null},B===null?(E=B=Y,v=f):B=B.next=Y,pe.lanes|=vt,Ja|=vt;j=j.next}while(j!==null&&j!==n);if(B===null?v=f:B.next=E,!ai(f,t.memoizedState)&&(dn=!0,at&&(a=Ms,a!==null)))throw a;t.memoizedState=f,t.baseState=v,t.baseQueue=B,s.lastRenderedState=f}return u===null&&(s.lanes=0),[t.memoizedState,s.dispatch]}function rh(t){var n=un(),a=n.queue;if(a===null)throw Error(r(311));a.lastRenderedReducer=t;var s=a.dispatch,u=a.pending,f=n.memoizedState;if(u!==null){a.pending=null;var v=u=u.next;do f=t(f,v.action),v=v.next;while(v!==u);ai(f,n.memoizedState)||(dn=!0),n.memoizedState=f,n.baseQueue===null&&(n.baseState=f),a.lastRenderedState=f}return[f,s]}function Ig(t,n,a){var s=pe,u=un(),f=Se;if(f){if(a===void 0)throw Error(r(407));a=a()}else a=n();var v=!ai((qe||u).memoizedState,a);if(v&&(u.memoizedState=a,dn=!0),u=u.queue,lh(Hg.bind(null,s,u,t),[t]),t=u.getSnapshot!==n||v||hn!==null&&(hn.memoizedState.tag&1)!==0,Rs(t?9:8,{destroy:void 0},Fg.bind(null,s,u,a,n),null),t){if(s.flags|=2048,je===null)throw Error(r(349));f||(xa&127)!==0||Bg(s,n,a)}return a}function Bg(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=pe.updateQueue,n===null?(n=Tu(),pe.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function Fg(t,n,a,s){n.value=a,n.getSnapshot=s,Gg(n)&&Vg(t)}function Hg(t,n,a){return a(function(){Gg(n)&&Vg(t)})}function Gg(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!ai(t,a)}catch{return!0}}function Vg(t){var n=Rr(t,2);n!==null&&Jn(n,t,2)}function sh(t){var n=kn();if(typeof t=="function"){var a=t;if(t=a(),Br){_n(!0);try{a()}finally{_n(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Sa,lastRenderedState:t},n}function kg(t,n,a,s){return t.baseState=a,ah(t,qe,typeof s=="function"?s:Sa)}function Iy(t,n,a,s,u){if(wu(t))throw Error(r(485));if(t=n.action,t!==null){var f={payload:u,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(v){f.listeners.push(v)}};ht.T!==null?a(!0):f.isTransition=!1,s(f),a=n.pending,a===null?(f.next=n.pending=f,Xg(n,f)):(f.next=a.next,n.pending=a.next=f)}}function Xg(t,n){var a=n.action,s=n.payload,u=t.state;if(n.isTransition){var f=ht.T,v={};v.types=f!==null?f.types:null,ht.T=v;try{var E=a(u,s),B=ht.S;B!==null&&B(v,E),qg(t,n,E)}catch(j){oh(t,n,j)}finally{f!==null&&v.types!==null&&(f.types=v.types),ht.T=f}}else try{f=a(u,s),qg(t,n,f)}catch(j){oh(t,n,j)}}function qg(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(s){Yg(t,n,s)},function(s){return oh(t,n,s)}):Yg(t,n,a)}function Yg(t,n,a){n.status="fulfilled",n.value=a,Wg(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,Xg(t,a)))}function oh(t,n,a){var s=t.pending;if(t.pending=null,s!==null){s=s.next;do n.status="rejected",n.reason=a,Wg(n),n=n.next;while(n!==s)}t.action=null}function Wg(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function jg(t,n){return n}function Zg(t,n){if(Se){var a=je.formState;if(a!==null){t:{var s=pe;if(Se){if(Qe){e:{for(var u=Qe,f=yi;u.nodeType!==8;){if(!f){u=null;break e}if(u=Ei(u.nextSibling),u===null){u=null;break e}}f=u.data,u=f==="F!"||f==="F"?u:null}if(u){Qe=Ei(u.nextSibling),s=u.data==="F!";break t}}Ha(s)}s=!1}s&&(n=a[0])}}return a=kn(),a.memoizedState=a.baseState=n,s={pending:null,lanes:0,dispatch:null,lastRenderedReducer:jg,lastRenderedState:n},a.queue=s,a=p0.bind(null,pe,s),s.dispatch=a,s=sh(!1),f=dh.bind(null,pe,!1,s.queue),s=kn(),u={state:n,dispatch:null,action:t,pending:null},s.queue=u,a=Iy.bind(null,pe,u,f,a),u.dispatch=a,s.memoizedState=t,[n,a,!1]}function Kg(t){var n=un();return Qg(n,qe,t)}function Qg(t,n,a){if(n=ah(t,n,jg)[0],t=Au(Sa)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var s=Qo(n)}catch(v){throw v===Es?gu:v}else s=n;n=un();var u=n.queue,f=u.dispatch;return a!==n.memoizedState&&(pe.flags|=2048,Rs(9,{destroy:void 0},By.bind(null,u,a),null)),[s,f,t]}function By(t,n){t.action=n}function Jg(t){var n=un(),a=qe;if(a!==null)return Qg(n,a,t);un(),n=n.memoizedState,a=un();var s=a.queue.dispatch;return a.memoizedState=t,[n,s,!1]}function Rs(t,n,a,s){return t={tag:t,create:a,deps:s,inst:n,next:null},n=pe.updateQueue,n===null&&(n=Tu(),pe.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(s=a.next,a.next=t,t.next=s,n.lastEffect=t),t}function $g(){return un().memoizedState}function Ru(t,n,a,s){var u=kn();pe.flags|=t,u.memoizedState=Rs(1|n,{destroy:void 0},a,s===void 0?null:s)}function Cu(t,n,a,s){var u=un();s=s===void 0?null:s;var f=u.memoizedState.inst;qe!==null&&s!==null&&Jf(s,qe.memoizedState.deps)?u.memoizedState=Rs(n,f,a,s):(pe.flags|=t,u.memoizedState=Rs(1|n,f,a,s))}function t0(t,n){Ru(8390656,8,t,n)}function lh(t,n){Cu(2048,8,t,n)}function Fy(t){pe.flags|=4;var n=pe.updateQueue;if(n===null)n=Tu(),pe.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function e0(t){var n=un().memoizedState;return Fy({ref:n,nextImpl:t}),function(){if((Ie&2)!==0)throw Error(r(440));return n.impl.apply(void 0,arguments)}}function n0(t,n){return Cu(4,2,t,n)}function i0(t,n){return Cu(4,4,t,n)}function a0(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function r0(t,n,a){a=a!=null?a.concat([t]):null,Cu(4,4,a0.bind(null,n,t),a)}function uh(){}function s0(t,n){var a=un();n=n===void 0?null:n;var s=a.memoizedState;return n!==null&&Jf(n,s[1])?s[0]:(a.memoizedState=[t,n],t)}function o0(t,n){var a=un();n=n===void 0?null:n;var s=a.memoizedState;if(n!==null&&Jf(n,s[1]))return s[0];if(s=t(),Br){_n(!0);try{t()}finally{_n(!1)}}return a.memoizedState=[s,n],s}function ch(t,n,a){return a===void 0||(xa&1073741824)!==0&&(be&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=__(),pe.lanes|=t,Ja|=t,a)}function l0(t,n,a,s){return ai(a,n)?a:Ya.current!==null?(t=ch(t,a,s),ai(t,n)||(dn=!0),t):(xa&106)===0||(xa&1073741824)!==0&&(be&261930)===0?(dn=!0,t.memoizedState=a):(t=__(),pe.lanes|=t,Ja|=t,n)}function u0(t,n,a,s,u){var f=Tt.p;Tt.p=f!==0&&8>f?f:8;var v=ht.T,E={};E.types=v!==null?v.types:null,ht.T=E,dh(t,!1,n,a);try{var B=u(),j=ht.S;if(j!==null&&j(E,B),B!==null&&typeof B=="object"&&typeof B.then=="function"){var at=Oy(B,s);Jo(t,n,at,ui(t))}else Jo(t,n,s,ui(t))}catch(vt){Jo(t,n,{then:function(){},status:"rejected",reason:vt},ui())}finally{Tt.p=f,v!==null&&E.types!==null&&(v.types=E.types),ht.T=v}}function Hy(){}function fh(t,n,a,s){if(t.tag!==5)throw Error(r(476));var u=c0(t).queue;u0(t,u,n,G,a===null?Hy:function(){return f0(t),a(s)})}function c0(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:G,baseState:G,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Sa,lastRenderedState:G},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Sa,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function f0(t){var n=c0(t);n.next===null&&(n=t.alternate.memoizedState),Jo(t,n.next.queue,{},ui())}function hh(){return Rn(Ys)}function h0(){return un().memoizedState}function d0(){return un().memoizedState}function Gy(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=ui();t=Xa(a);var s=qa(n,t,a);s!==null&&(Jn(s,n,a),Yo(s,n,a)),n={cache:Hf()},t.payload=n;return}n=n.return}}function Vy(t,n,a){var s=ui();a={lane:s,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},wu(t)?m0(n,a):(a=Uf(t,n,a,s),a!==null&&(Jn(a,t,s),g0(a,n,s)))}function p0(t,n,a){var s=ui();Jo(t,n,a,s)}function Jo(t,n,a,s){var u={lane:s,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(wu(t))m0(n,u);else{var f=t.alternate;if(t.lanes===0&&(f===null||f.lanes===0)&&(f=n.lastRenderedReducer,f!==null))try{var v=n.lastRenderedState,E=f(v,a);if(u.hasEagerState=!0,u.eagerState=E,ai(E,v))return su(t,n,u,0),je===null&&ru(),!1}catch{}finally{}if(a=Uf(t,n,u,s),a!==null)return Jn(a,t,s),g0(a,n,s),!0}return!1}function dh(t,n,a,s){if(s={lane:2,revertLane:id(),gesture:null,action:s,hasEagerState:!1,eagerState:null,next:null},wu(t)){if(n)throw Error(r(479))}else n=Uf(t,a,s,2),n!==null&&Jn(n,t,2)}function wu(t){var n=t.alternate;return t===pe||n!==null&&n===pe}function m0(t,n){bs=Mu=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function g0(t,n,a){if((a&4194048)!==0){var s=n.lanes;s&=t.pendingLanes,a|=s,n.lanes=a,K(t,a)}}var Du={readContext:Rn,use:bu,useCallback:sn,useContext:sn,useEffect:sn,useImperativeHandle:sn,useLayoutEffect:sn,useInsertionEffect:sn,useMemo:sn,useReducer:sn,useRef:sn,useState:sn,useDebugValue:sn,useDeferredValue:sn,useTransition:sn,useSyncExternalStore:sn,useId:sn,useHostTransitionStatus:sn,useFormState:sn,useActionState:sn,useOptimistic:sn,useMemoCache:sn,useCacheRefresh:sn,useEffectEvent:sn},_0={readContext:Rn,use:bu,useCallback:function(t,n){return kn().memoizedState=[t,n===void 0?null:n],t},useContext:Rn,useEffect:t0,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,Ru(4194308,4,a0.bind(null,n,t),a)},useLayoutEffect:function(t,n){return Ru(4194308,4,t,n)},useInsertionEffect:function(t,n){Ru(4,2,t,n)},useMemo:function(t,n){var a=kn();n=n===void 0?null:n;var s=t();if(Br){_n(!0);try{t()}finally{_n(!1)}}return a.memoizedState=[s,n],s},useReducer:function(t,n,a){var s=kn();if(a!==void 0){var u=a(n);if(Br){_n(!0);try{a(n)}finally{_n(!1)}}}else u=n;return s.memoizedState=s.baseState=u,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:u},s.queue=t,t=t.dispatch=Vy.bind(null,pe,t),[s.memoizedState,t]},useRef:function(t){var n=kn();return t={current:t},n.memoizedState=t},useState:function(t){t=sh(t);var n=t.queue,a=p0.bind(null,pe,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:uh,useDeferredValue:function(t,n){var a=kn();return ch(a,t,n)},useTransition:function(){var t=sh(!1);return t=u0.bind(null,pe,t.queue,!0,!1),kn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var s=pe,u=kn();if(Se){if(a===void 0)throw Error(r(407));a=a()}else{if(a=n(),je===null)throw Error(r(349));(be&127)!==0||Bg(s,n,a)}u.memoizedState=a;var f={value:a,getSnapshot:n};return u.queue=f,t0(Hg.bind(null,s,f,t),[t]),s.flags|=2048,Rs(9,{destroy:void 0},Fg.bind(null,s,f,a,n),null),a},useId:function(){var t=kn(),n=je.identifierPrefix;if(Se){var a=Wi,s=Yi;a=(s&~(1<<32-On(s)-1)).toString(32)+a,n="_"+n+"R_"+a,a=Eu++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=zy++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:hh,useFormState:Zg,useActionState:Zg,useOptimistic:function(t){var n=kn();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=dh.bind(null,pe,!0,a),a.dispatch=n,[t,n]},useMemoCache:ih,useCacheRefresh:function(){return kn().memoizedState=Gy.bind(null,pe)},useEffectEvent:function(t){var n=kn(),a={impl:t};return n.memoizedState=a,function(){if((Ie&2)!==0)throw Error(r(440));return a.impl.apply(void 0,arguments)}}},v0={readContext:Rn,use:bu,useCallback:s0,useContext:Rn,useEffect:lh,useImperativeHandle:r0,useInsertionEffect:n0,useLayoutEffect:i0,useMemo:o0,useReducer:Au,useRef:$g,useState:function(){return Au(Sa)},useDebugValue:uh,useDeferredValue:function(t,n){var a=un();return l0(a,qe.memoizedState,t,n)},useTransition:function(){var t=Au(Sa)[0],n=un().memoizedState;return[typeof t=="boolean"?t:Qo(t),n]},useSyncExternalStore:Ig,useId:h0,useHostTransitionStatus:hh,useFormState:Kg,useActionState:Kg,useOptimistic:function(t,n){var a=un();return kg(a,qe,t,n)},useMemoCache:ih,useCacheRefresh:d0,useEffectEvent:e0},ky={readContext:Rn,use:bu,useCallback:s0,useContext:Rn,useEffect:lh,useImperativeHandle:r0,useInsertionEffect:n0,useLayoutEffect:i0,useMemo:o0,useReducer:rh,useRef:$g,useState:function(){return rh(Sa)},useDebugValue:uh,useDeferredValue:function(t,n){var a=un();return qe===null?ch(a,t,n):l0(a,qe.memoizedState,t,n)},useTransition:function(){var t=rh(Sa)[0],n=un().memoizedState;return[typeof t=="boolean"?t:Qo(t),n]},useSyncExternalStore:Ig,useId:h0,useHostTransitionStatus:hh,useFormState:Jg,useActionState:Jg,useOptimistic:function(t,n){var a=un();return qe!==null?kg(a,qe,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:ih,useCacheRefresh:d0,useEffectEvent:e0};function ph(t,n,a,s){n=t.memoizedState,a=a(s,n),a=a==null?n:N({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var mh={enqueueSetState:function(t,n,a){t=t._reactInternals;var s=ui(),u=Xa(s);u.payload=n,a!=null&&(u.callback=a),n=qa(t,u,s),n!==null&&(Jn(n,t,s),Yo(n,t,s))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var s=ui(),u=Xa(s);u.tag=1,u.payload=n,a!=null&&(u.callback=a),n=qa(t,u,s),n!==null&&(Jn(n,t,s),Yo(n,t,s))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=ui(),s=Xa(a);s.tag=2,n!=null&&(s.callback=n),n=qa(t,s,a),n!==null&&(Jn(n,t,a),Yo(n,t,a))}};function x0(t,n,a,s,u,f,v){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(s,f,v):n.prototype&&n.prototype.isPureReactComponent?!Bo(a,s)||!Bo(u,f):!0}function S0(t,n,a,s){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,s),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,s),n.state!==t&&mh.enqueueReplaceState(n,n.state,null)}function Fr(t,n){var a=n;if("ref"in n){a={};for(var s in n)s!=="ref"&&(a[s]=n[s])}if(t=t.defaultProps){a===n&&(a=N({},a));for(var u in t)a[u]===void 0&&(a[u]=t[u])}return a}function y0(t){au(t)}function M0(t){console.error(t)}function E0(t){au(t)}function Uu(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(s){setTimeout(function(){throw s})}}function T0(t,n,a){try{var s=t.onCaughtError;s(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(u){setTimeout(function(){throw u})}}function gh(t,n,a){return a=Xa(a),a.tag=3,a.payload={element:null},a.callback=function(){Uu(t,n)},a}function b0(t){return t=Xa(t),t.tag=3,t}function A0(t,n,a,s){var u=a.type.getDerivedStateFromError;if(typeof u=="function"){var f=s.value;t.payload=function(){return u(f)},t.callback=function(){T0(n,a,s)}}var v=a.stateNode;v!==null&&typeof v.componentDidCatch=="function"&&(t.callback=function(){T0(n,a,s),typeof u!="function"&&($a===null?$a=new Set([this]):$a.add(this));var E=s.stack;this.componentDidCatch(s.value,{componentStack:E!==null?E:""})})}function Xy(t,n,a,s,u){if(a.flags|=32768,s!==null&&typeof s=="object"&&typeof s.then=="function"){if(n=a.alternate,n!==null&&Ur(n,a,u,!0),a=Cn.current,a!==null){switch(a.tag){case 31:case 13:case 19:return Pn===null?Ju():a.alternate===null&&on===0&&(on=3),a.flags&=-257,a.flags|=65536,a.lanes=u,s===_u?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([s]):n.add(s),td(t,s,u)),!1;case 22:return a.flags|=65536,s===_u?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([s])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([s]):a.add(s)),td(t,s,u)),!1}throw Error(r(435,a.tag))}return td(t,s,u),Ju(),!1}if(Se)return n=Cn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=u,s!==Pf&&(t=Error(r(422),{cause:s}),Go(vi(t,a)))):(s!==Pf&&(n=Error(r(423),{cause:s}),Go(vi(n,a))),t=t.current.alternate,t.flags|=65536,u&=-u,t.lanes|=u,s=vi(s,a),u=gh(t.stateNode,s,u),Yf(t,u),on!==4&&(on=2)),!1;var f=Error(r(520),{cause:s});if(f=vi(f,a),sl===null?sl=[f]:sl.push(f),on!==4&&(on=2),n===null)return!0;s=vi(s,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=u&-u,a.lanes|=t,t=gh(a.stateNode,s,t),Yf(a,t),!1;case 1:if(n=a.type,f=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||f!==null&&typeof f.componentDidCatch=="function"&&($a===null||!$a.has(f))))return a.flags|=65536,u&=-u,a.lanes|=u,u=b0(u),A0(u,t,a,s),Yf(a,u),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var _h=Error(r(461)),dn=!1;function xn(t,n,a,s){n.child=t===null?Dg(n,null,a,s):Ir(n,t.child,a,s)}function R0(t,n,a,s,u){a=a.render;var f=n.ref;if("ref"in s){var v={};for(var E in s)E!=="ref"&&(v[E]=s[E])}else v=s;return Nr(n),s=$f(t,n,a,v,f,u),E=th(),t!==null&&!dn?(eh(t,n,u),ya(t,n,u)):(Se&&E&&cu(n),n.flags|=1,xn(t,n,s,u),n.child)}function C0(t,n,a,s,u){if(t===null){var f=a.type;return typeof f=="function"&&!Nf(f)&&f.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=f,w0(t,n,f,s,u)):(t=lu(a.type,null,s,n,n.mode,u),t.ref=n.ref,t.return=n,n.child=t)}if(f=t.child,!bh(t,u)){var v=f.memoizedProps;if(a=a.compare,a=a!==null?a:Bo,a(v,s)&&t.ref===n.ref)return ya(t,n,u)}return n.flags|=1,t=ma(f,s),t.ref=n.ref,t.return=n,n.child=t}function w0(t,n,a,s,u){if(t!==null){var f=t.memoizedProps;if(Bo(f,s)&&t.ref===n.ref)if(dn=!1,n.pendingProps=s=f,bh(t,u))(t.flags&131072)!==0&&(dn=!0);else return n.lanes=t.lanes,ya(t,n,u)}return vh(t,n,a,s,u)}function D0(t,n,a,s){var u=s.children,f=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),s.mode==="hidden"){if((n.flags&128)!==0){if(f=f!==null?f.baseLanes|a:a,t!==null){for(s=n.child=t.child,u=0;s!==null;)u=u|s.lanes|s.childLanes,s=s.sibling;s=u&~f}else s=0,n.child=null;return U0(t,n,f,a,s)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&mu(n,f!==null?f.cachePool:null),f!==null?Lg(n,f):jf(),Og(n);else return s=n.lanes=536870912,U0(t,n,f!==null?f.baseLanes|a:a,a,s)}else f!==null?(mu(n,f.cachePool),Lg(n,f),ja(),n.memoizedState=null):(t!==null&&mu(n,null),jf(),ja());return xn(t,n,u,a),n.child}function $o(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function U0(t,n,a,s,u){var f=Vf();return f=f===null?null:{parent:fn._currentValue,pool:f},n.memoizedState={baseLanes:a,cachePool:f},t!==null&&mu(n,null),jf(),Og(n),t!==null&&Ur(t,n,s,!0),n.childLanes=u,null}function Nu(t,n){return n=Lu({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function N0(t,n,a){return Ir(n,t.child,null,a),t=Nu(n,n.pendingProps),t.flags|=2,ri(n),n.memoizedState=null,t}function qy(t,n,a){var s=n.pendingProps,u=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(Se){if(s.mode==="hidden")return t=Nu(n,s),n.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},$o(null,t);if(Kf(n),(t=Qe)?(t=av(t,yi),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Ba!==null?{id:Yi,overflow:Wi}:null,retryLane:536870912,hydrationErrors:null},a=mg(t),a.return=n,n.child=a,En=n,Qe=null)):t=null,t===null)throw Ha(n);return n.lanes=536870912,null}return Nu(n,s)}var f=t.memoizedState;if(f!==null){var v=f.dehydrated;if(Kf(n),u)if(n.flags&256)n.flags&=-257,n=N0(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(r(558));else if(dn||Ur(t,n,a,!1),u=(a&t.childLanes)!==0,dn||u){if(Ya.current===null){if(s=je,s!==null&&(v=lt(s,a),v!==0&&v!==f.retryLane))throw f.retryLane=v,Rr(t,v),Jn(s,t,v),_h;Ju()}n=N0(t,n,a)}else t=f.treeContext,Qe=Ei(v.nextSibling),En=n,Se=!0,Fa=null,yi=!1,t!==null&&vg(n,t),n=Nu(n,s),n.flags|=134221824;return n}return t=ma(t.child,{mode:s.mode,children:s.children}),t.ref=n.ref,n.child=t,t.return=n,t}function Cs(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(r(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function vh(t,n,a,s,u){return Nr(n),a=$f(t,n,a,s,void 0,u),s=th(),t!==null&&!dn?(eh(t,n,u),ya(t,n,u)):(Se&&s&&cu(n),n.flags|=1,xn(t,n,a,u),n.child)}function L0(t,n,a,s,u,f){return Nr(n),n.updateQueue=null,a=Pg(n,s,a,u),zg(t),s=th(),t!==null&&!dn?(eh(t,n,f),ya(t,n,f)):(Se&&s&&cu(n),n.flags|=1,xn(t,n,a,f),n.child)}function O0(t,n,a,s,u){if(Nr(n),n.stateNode===null){var f=vs,v=a.contextType;typeof v=="object"&&v!==null&&(f=Rn(v)),f=new a(s,f),n.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,f.updater=mh,n.stateNode=f,f._reactInternals=n,f=n.stateNode,f.props=s,f.state=n.memoizedState,f.refs={},Xf(n),v=a.contextType,f.context=typeof v=="object"&&v!==null?Rn(v):vs,f.state=n.memoizedState,v=a.getDerivedStateFromProps,typeof v=="function"&&(ph(n,a,v,s),f.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(v=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),v!==f.state&&mh.enqueueReplaceState(f,f.state,null),jo(n,s,f,u),Wo(),f.state=n.memoizedState),typeof f.componentDidMount=="function"&&(n.flags|=4194308),s=!0}else if(t===null){f=n.stateNode;var E=n.memoizedProps,B=Fr(a,E);f.props=B;var j=f.context,at=a.contextType;v=vs,typeof at=="object"&&at!==null&&(v=Rn(at));var vt=a.getDerivedStateFromProps;at=typeof vt=="function"||typeof f.getSnapshotBeforeUpdate=="function",E=n.pendingProps!==E,at||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(E||j!==v)&&S0(n,f,s,v),ka=!1;var Y=n.memoizedState;f.state=Y,jo(n,s,f,u),Wo(),j=n.memoizedState,E||Y!==j||ka?(typeof vt=="function"&&(ph(n,a,vt,s),j=n.memoizedState),(B=ka||x0(n,a,B,s,Y,j,v))?(at||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount()),typeof f.componentDidMount=="function"&&(n.flags|=4194308)):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=s,n.memoizedState=j),f.props=s,f.state=j,f.context=v,s=B):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),s=!1)}else{f=n.stateNode,qf(t,n),v=n.memoizedProps,at=Fr(a,v),f.props=at,vt=n.pendingProps,Y=f.context,j=a.contextType,B=vs,typeof j=="object"&&j!==null&&(B=Rn(j)),E=a.getDerivedStateFromProps,(j=typeof E=="function"||typeof f.getSnapshotBeforeUpdate=="function")||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(v!==vt||Y!==B)&&S0(n,f,s,B),ka=!1,Y=n.memoizedState,f.state=Y,jo(n,s,f,u),Wo();var et=n.memoizedState;v!==vt||Y!==et||ka||t!==null&&t.dependencies!==null&&du(t.dependencies)?(typeof E=="function"&&(ph(n,a,E,s),et=n.memoizedState),(at=ka||x0(n,a,at,s,Y,et,B)||t!==null&&t.dependencies!==null&&du(t.dependencies))?(j||typeof f.UNSAFE_componentWillUpdate!="function"&&typeof f.componentWillUpdate!="function"||(typeof f.componentWillUpdate=="function"&&f.componentWillUpdate(s,et,B),typeof f.UNSAFE_componentWillUpdate=="function"&&f.UNSAFE_componentWillUpdate(s,et,B)),typeof f.componentDidUpdate=="function"&&(n.flags|=4),typeof f.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof f.componentDidUpdate!="function"||v===t.memoizedProps&&Y===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||v===t.memoizedProps&&Y===t.memoizedState||(n.flags|=1024),n.memoizedProps=s,n.memoizedState=et),f.props=s,f.state=et,f.context=B,s=at):(typeof f.componentDidUpdate!="function"||v===t.memoizedProps&&Y===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||v===t.memoizedProps&&Y===t.memoizedState||(n.flags|=1024),s=!1)}return f=s,Cs(t,n),s=(n.flags&128)!==0,f||s?(f=n.stateNode,a=s&&typeof a.getDerivedStateFromError!="function"?null:f.render(),n.flags|=1,t!==null&&s?(n.child=Ir(n,t.child,null,u),n.child=Ir(n,null,a,u)):xn(t,n,a,u),n.memoizedState=f.state,t=n.child):t=ya(t,n,u),t}function z0(t,n,a,s){return wr(),n.flags|=256,xn(t,n,a,s),n.child}var xh={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Sh(t){return{baseLanes:t,cachePool:Tg()}}function yh(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=li),t}function P0(t,n,a){var s=n.pendingProps,u=!1,f=(n.flags&128)!==0,v;if((v=f)||(v=t!==null&&t.memoizedState===null?!1:(wn.current&2)!==0),v&&(u=!0,n.flags&=-129),v=(n.flags&32)!==0,n.flags&=-33,t===null){if(Se){if(u?Wa(n):ja(),(t=Qe)?(t=av(t,yi),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Ba!==null?{id:Yi,overflow:Wi}:null,retryLane:536870912,hydrationErrors:null},a=mg(t),a.return=n,n.child=a,En=n,Qe=null)):t=null,t===null)throw Ha(n);return Sd(t)?n.lanes=32:n.lanes=536870912,null}return f=s.children,s=s.fallback,u?(ja(),u=n.mode,f=Lu({mode:"hidden",children:f},u),s=Cr(s,u,a,null),f.return=n,s.return=n,f.sibling=s,n.child=f,s=n.child,s.memoizedState=Sh(a),s.childLanes=yh(t,v,a),n.memoizedState=xh,$o(null,s)):(Wa(n),Mh(n,f))}var E=t.memoizedState;if(E!==null){var B=E.dehydrated;if(B!==null)return Yy(t,n,f,v,s,B,E,a)}return u?(ja(),u=s.fallback,f=n.mode,E=t.child,B=E.sibling,s=ma(E,{mode:"hidden",children:s.children}),s.subtreeFlags=E.subtreeFlags&1206910976,B!==null?u=ma(B,u):(u=Cr(u,f,a,null),u.flags|=2),u.return=n,s.return=n,s.sibling=u,n.child=s,$o(null,s),s=n.child,u=t.child.memoizedState,u===null?u=Sh(a):(f=u.cachePool,f!==null?(E=fn._currentValue,f=f.parent!==E?{parent:E,pool:E}:f):f=Tg(),u={baseLanes:u.baseLanes|a,cachePool:f}),s.memoizedState=u,s.childLanes=yh(t,v,a),n.memoizedState=xh,$o(t.child,s)):(Wa(n),a=t.child,t=a.sibling,a=ma(a,{mode:"visible",children:s.children}),a.return=n,a.sibling=null,t!==null&&(v=n.deletions,v===null?(n.deletions=[t],n.flags|=16):v.push(t)),n.child=a,n.memoizedState=null,a)}function Mh(t,n){return n=Lu({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function Lu(t,n){return t=jn(22,t,null,n),t.lanes=0,t}function Ou(t,n,a){return Ir(n,t.child,null,a),t=Mh(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function Yy(t,n,a,s,u,f,v,E){if(a)return n.flags&256?(Wa(n),n.flags&=-257,Ou(t,n,E)):n.memoizedState!==null?(ja(),n.child=t.child,n.flags|=128,null):(ja(),f=u.fallback,v=n.mode,u=Lu({mode:"visible",children:u.children},v),f=Cr(f,v,E,null),f.flags|=2,u.return=n,f.return=n,u.sibling=f,n.child=u,Ir(n,t.child,null,E),u=n.child,u.memoizedState=Sh(E),u.childLanes=yh(t,s,E),n.memoizedState=xh,$o(null,u));if(Wa(n),Sd(f)){if(s=f.nextSibling&&f.nextSibling.dataset,s)var B=s.dgst;return s=B,s!==""&&(u=Error(r(419)),u.stack="",u.digest=s,Go({value:u,source:null,stack:null})),Ou(t,n,E)}if(dn||Ur(t,n,E,!1),s=(E&t.childLanes)!==0,dn||s){if(Ya.current!==null)return Ou(t,n,E);if(s=je,s!==null&&(u=lt(s,E),u!==0&&u!==v.retryLane))throw v.retryLane=u,Rr(t,u),Jn(s,t,u),_h;return xd(f)||Ju(),Ou(t,n,E)}return xd(f)?(n.flags|=192,n.child=t.child,null):(t=v.treeContext,Qe=Ei(f.nextSibling),En=n,Se=!0,Fa=null,yi=!1,t!==null&&vg(n,t),n=Mh(n,u.children),n.flags|=134221824,n)}function I0(t,n,a){t.lanes|=n;var s=t.alternate;s!==null&&(s.lanes|=n),hu(t.return,n,a)}function B0(t){for(var n=null;t!==null;){var a=t.alternate;a!==null&&yu(a)===null&&(n=t),t=t.sibling}return n}function zu(t,n,a,s,u,f){var v=t.memoizedState;v===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:s,tail:a,tailMode:u,treeForkCount:f}:(v.isBackwards=n,v.rendering=null,v.renderingStartTime=0,v.last=s,v.tail=a,v.tailMode=u,v.treeForkCount=f)}function Eh(t){var n=t.child;for(t.child=null;n!==null;){var a=n.sibling;n.sibling=t.child,t.child=n,n=a}}function Th(t,n,a){var s=n.pendingProps,u=s.revealOrder,f=s.tail;s=s.children;var v=wn.current;if(n.flags&128)return Zo(n,v),null;var E=(v&2)!==0;if(E?(v=v&1|2,n.flags|=128):v&=1,Zo(n,v),u==="backwards"&&t!==null?(Eh(t),xn(t,n,s,a),Eh(t)):xn(t,n,s,a),s=Se?Ho:0,!E&&t!==null&&(t.flags&128)!==0)t:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&I0(t,a,n);else if(t.tag===19)I0(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break t;for(;t.sibling===null;){if(t.return===null||t.return===n)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(u){case"backwards":a=B0(n.child),a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null,Eh(n)),zu(n,!0,u,null,f,s);break;case"unstable_legacy-backwards":for(a=null,u=n.child,n.child=null;u!==null;){if(t=u.alternate,t!==null&&yu(t)===null){n.child=u;break}t=u.sibling,u.sibling=a,a=u,u=t}zu(n,!0,a,null,f,s);break;case"together":zu(n,!1,null,null,void 0,s);break;case"independent":n.memoizedState=null;break;default:a=B0(n.child),a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null),zu(n,!1,u,a,f,s)}return n.child}function F0(t,n,a){var s=n.pendingProps;return Ga(n,n.type,s.value),xn(t,n,s.children,a),n.child}function ya(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),Ja|=n.lanes,(a&n.childLanes)===0)if(t!==null){if(Ur(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(r(153));if(n.child!==null){for(t=n.child,a=ma(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=ma(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function bh(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&du(t)))}function Wy(t,n,a){switch(n.tag){case 3:O(n,n.stateNode.containerInfo),Ga(n,fn,t.memoizedState.cache),wr();break;case 27:case 5:it(n);break;case 4:O(n,n.stateNode.containerInfo);break;case 10:Ga(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Kf(n),null;break;case 13:var s=n.memoizedState;if(s!==null){if(s.dehydrated!==null)return Wa(n),n.flags|=128,null;s=Ur(t,n,a,!1);var u=n.child.childLanes;return s||(a&u)!==0?P0(t,n,a):(Wa(n),t=ya(t,n,a),t!==null?t.sibling:null)}Wa(n);break;case 19:if(n.flags&128)return Th(t,n,a);if(u=(t.flags&128)!==0,s=(a&n.childLanes)!==0,s||(Ur(t,n,a,!1),s=(a&n.childLanes)!==0),u){if(s)return Th(t,n,a);n.flags|=128}if(u=n.memoizedState,u!==null&&(u.rendering=null,u.tail=null,u.lastEffect=null),Zo(n,wn.current),s)break;return null;case 22:return n.lanes=0,D0(t,n,a,n.pendingProps);case 24:Ga(n,fn,t.memoizedState.cache)}return ya(t,n,a)}function H0(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)dn=!0;else{if(!bh(t,a)&&(n.flags&128)===0)return dn=!1,Wy(t,n,a);dn=(t.flags&131072)!==0}else dn=!1,Se&&(n.flags&1048576)!==0&&_g(n,Ho,n.index);switch(n.lanes=0,n.tag){case 16:t:{var s=n.pendingProps;if(t=zr(n.elementType),n.type=t,typeof t=="function")Nf(t)?(s=Fr(t,s),n.tag=1,n=O0(null,n,t,s,a)):(n.tag=0,n=vh(null,n,t,s,a));else{if(t!=null){var u=t.$$typeof;if(u===q){n.tag=11,n=R0(null,n,t,s,a);break t}else if(u===tt){n.tag=14,n=C0(null,n,t,s,a);break t}else if(u===pt){n.tag=10,n.type=t,n=F0(null,n,a);break t}}throw n=Ut(t)||t,Error(r(306,n,""))}}return n;case 0:return vh(t,n,n.type,n.pendingProps,a);case 1:return s=n.type,u=Fr(s,n.pendingProps),O0(t,n,s,u,a);case 3:t:{if(O(n,n.stateNode.containerInfo),t===null)throw Error(r(387));s=n.pendingProps;var f=n.memoizedState;u=f.element,qf(t,n),jo(n,s,null,a);var v=n.memoizedState;if(s=v.cache,Ga(n,fn,s),s!==f.cache&&Ff(n,[fn],a,!0),Wo(),s=v.element,f.isDehydrated)if(f={element:s,isDehydrated:!1,cache:v.cache},n.updateQueue.baseState=f,n.memoizedState=f,n.flags&256){n=z0(t,n,s,a);break t}else if(s!==u){u=vi(Error(r(424)),n),Go(u),n=z0(t,n,s,a);break t}else{switch(t=n.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(Qe=Ei(t.firstChild),En=n,Se=!0,Fa=null,yi=!0,a=Dg(n,null,s,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling}else{if(wr(),s===u){n=ya(t,n,a);break t}xn(t,n,s,a)}n=n.child}return n;case 26:return Cs(t,n),t===null?(a=fv(n.type,null,n.pendingProps,null))?n.memoizedState=a:Se||(n.stateNode=X_(n.type,n.pendingProps,We.current,n)):n.memoizedState=fv(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return it(n),t===null&&Se&&(s=n.stateNode=ov(n.type,n.pendingProps,We.current),En=n,yi=!0,u=Qe,nr(n.type)?(yd=u,Qe=Ei(s.firstChild)):Qe=u),xn(t,n,n.pendingProps.children,a),Cs(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&Se&&((u=s=Qe)&&(s=GM(s,n.type,n.pendingProps,yi),s!==null?(n.stateNode=s,En=n,Qe=Ei(s.firstChild),yi=!1,u=!0):u=!1),u||Ha(n)),it(n),u=n.type,f=n.pendingProps,v=t!==null?t.memoizedProps:null,s=f.children,hd(u,f)?s=null:v!==null&&hd(u,v)&&(n.flags|=32),n.memoizedState!==null&&(u=$f(t,n,Py,null,null,a),Ys._currentValue=u),Cs(t,n),xn(t,n,s,a),n.child;case 6:return t===null&&Se&&((t=a=Qe)&&(a=VM(a,n.pendingProps,yi),a!==null?(n.stateNode=a,En=n,Qe=null,t=!0):t=!1),t||Ha(n)),null;case 13:return P0(t,n,a);case 4:return O(n,n.stateNode.containerInfo),s=n.pendingProps,t===null?n.child=Ir(n,null,s,a):xn(t,n,s,a),n.child;case 11:return R0(t,n,n.type,n.pendingProps,a);case 7:return s=n.pendingProps,Cs(t,n),xn(t,n,s,a),n.child;case 8:return xn(t,n,n.pendingProps.children,a),n.child;case 12:return xn(t,n,n.pendingProps.children,a),n.child;case 10:return F0(t,n,a);case 9:return u=n.type._context,s=n.pendingProps.children,Nr(n),u=Rn(u),s=s(u),n.flags|=1,xn(t,n,s,a),n.child;case 14:return C0(t,n,n.type,n.pendingProps,a);case 15:return w0(t,n,n.type,n.pendingProps,a);case 19:return Th(t,n,a);case 31:return qy(t,n,a);case 22:return D0(t,n,a,n.pendingProps);case 24:return Nr(n),s=Rn(fn),t===null?(u=Vf(),u===null&&(u=je,f=Hf(),u.pooledCache=f,f.refCount++,f!==null&&(u.pooledCacheLanes|=a),u=f),n.memoizedState={parent:s,cache:u},Xf(n),Ga(n,fn,u)):((t.lanes&a)!==0&&(qf(t,n),jo(n,null,null,a),Wo()),u=t.memoizedState,f=n.memoizedState,u.parent!==s?(u={parent:s,cache:s},n.memoizedState=u,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=u),Ga(n,fn,s)):(s=f.cache,Ga(n,fn,s),s!==u.cache&&Ff(n,[fn],a,!0))),xn(t,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),s=n.pendingProps,s.name!=null&&s.name!=="auto"?n.flags|=t===null?18882560:18874368:Se&&cu(n),t!==null&&t.memoizedProps.name!==s.name?n.flags|=4194816:Cs(t,n),xn(t,n,s.children,a),n.child;case 29:throw n.pendingProps}throw Error(r(156,n.tag))}function Ma(t){t.flags|=4}function Ah(t,n,a,s,u){var f;if((f=(t.mode&32)!==0)&&(f=a===null?mv(n,s):mv(n,s)&&(s.src!==a.src||s.srcSet!==a.srcSet)),f){if(t.flags|=16777216,(u&335544128)===u)if(t.stateNode.complete)t.flags|=8192;else if(y_())t.flags|=8192;else throw Pr=_u,kf}else t.flags&=-16777217}function G0(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!gv(n))if(y_())t.flags|=8192;else throw Pr=_u,kf}function Pu(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?jl():536870912,t.lanes|=n,Ls|=n)}function tl(t,n){if(!Se)switch(t.tailMode){case"visible":break;case"collapsed":for(var a=t.tail,s=null;a!==null;)a.alternate!==null&&(s=a),a=a.sibling;s===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:s.sibling=null;break;default:for(n=t.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null}}function Je(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,s=0;if(n)for(var u=t.child;u!==null;)a|=u.lanes|u.childLanes,s|=u.subtreeFlags&1206910976,s|=u.flags&1206910976,u.return=t,u=u.sibling;else for(u=t.child;u!==null;)a|=u.lanes|u.childLanes,s|=u.subtreeFlags,s|=u.flags,u.return=t,u=u.sibling;return t.subtreeFlags|=s,t.childLanes=a,n}function jy(t,n,a){var s=n.pendingProps;switch(zf(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Je(n),null;case 1:return Je(n),null;case 3:return a=n.stateNode,s=null,t!==null&&(s=t.memoizedState.cache),n.memoizedState.cache!==s&&(n.flags|=2048),va(fn),A(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(ys(n)?Ma(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,If())),Je(n),null;case 26:var u=n.type,f=n.memoizedState;return t===null?(Ma(n),f!==null?(Je(n),G0(n,f)):(Je(n),Ah(n,u,null,s,a))):f?f!==t.memoizedState?(Ma(n),Je(n),G0(n,f)):(Je(n),n.flags&=-16777217):(t=t.memoizedProps,t!==s&&Ma(n),Je(n),Ah(n,u,t,s,a)),null;case 27:if(_t(n),a=We.current,u=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==s&&Ma(n);else{if(!s){if(n.stateNode===null)throw Error(r(166));return Je(n),n.subtreeFlags&=-33554433,null}t=Gt.current,ys(n)?xg(n):(t=ov(u,s,a),n.stateNode=t,Ma(n))}return Je(n),n.subtreeFlags&=-33554433,null;case 5:if(_t(n),u=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==s&&Ma(n);else{if(!s){if(n.stateNode===null)throw Error(r(166));return Je(n),n.subtreeFlags&=-33554433,null}if(f=Gt.current,ys(n))xg(n);else{var v=fl(We.current);switch(f){case 1:f=v.createElementNS("http://www.w3.org/2000/svg",u);break;case 2:f=v.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;default:switch(u){case"svg":f=v.createElementNS("http://www.w3.org/2000/svg",u);break;case"math":f=v.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;case"script":f=v.createElement("div"),f.innerHTML="<script><\/script>",f=f.removeChild(f.firstChild);break;case"select":f=typeof s.is=="string"?v.createElement("select",{is:s.is}):v.createElement("select"),s.multiple?f.multiple=!0:s.size&&(f.size=s.size);break;default:f=typeof s.is=="string"?v.createElement(u,{is:s.is}):v.createElement(u)}}f[Nt]=n,f[Wt]=s;t:for(v=n.child;v!==null;){if(v.tag===5||v.tag===6)f.appendChild(v.stateNode);else if(v.tag!==4&&v.tag!==27&&v.child!==null){v.child.return=v,v=v.child;continue}if(v===n)break t;for(;v.sibling===null;){if(v.return===null||v.return===n)break t;v=v.return}v.sibling.return=v.return,v=v.sibling}n.stateNode=f;t:switch(Un(f,u,s),u){case"button":case"input":case"select":case"textarea":s=!!s.autoFocus;break t;case"img":s=!0;break t;default:s=!1}s&&Ma(n)}}return Je(n),n.subtreeFlags&=-33554433,Ah(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==s&&Ma(n);else{if(typeof s!="string"&&n.stateNode===null)throw Error(r(166));if(t=We.current,ys(n)){if(t=n.stateNode,a=n.memoizedProps,s=null,u=En,u!==null)switch(u.tag){case 27:case 5:s=u.memoizedProps}t[Nt]=n,t=!!(t.nodeValue===a||s!==null&&s.suppressHydrationWarning===!0||H_(t.nodeValue,a)),t||Ha(n,!0)}else t=fl(t).createTextNode(s),t[Nt]=n,n.stateNode=t}return Je(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(s=ys(n),a!==null){if(t===null){if(!s)throw Error(r(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(557));t[Nt]=n}else wr(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Je(n),t=!1}else a=If(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(ri(n),n):(ri(n),null);if((n.flags&128)!==0)throw Error(r(558))}return Je(n),null;case 13:if(s=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(u=ys(n),s!==null&&s.dehydrated!==null){if(t===null){if(!u)throw Error(r(318));if(u=n.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(r(317));u[Nt]=n}else wr(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Je(n),u=!1}else u=If(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=u),u=!0;if(!u)return n.flags&256?(ri(n),n):(ri(n),null)}return ri(n),(n.flags&128)!==0?(n.lanes=a,n):(a=s!==null,t=t!==null&&t.memoizedState!==null,a&&(s=n.child,u=null,s.alternate!==null&&s.alternate.memoizedState!==null&&s.alternate.memoizedState.cachePool!==null&&(u=s.alternate.memoizedState.cachePool.pool),f=null,s.memoizedState!==null&&s.memoizedState.cachePool!==null&&(f=s.memoizedState.cachePool.pool),f!==u&&(s.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),Pu(n,n.updateQueue),Je(n),null);case 4:return A(),t===null&&od(n.stateNode.containerInfo),n.flags|=67108864,Je(n),null;case 10:return va(n.type),Je(n),null;case 19:if(Qf(n),s=n.memoizedState,s===null)return Je(n),null;if(u=(n.flags&128)!==0,f=s.rendering,f===null)if(u)tl(s,!1);else{if(on!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(f=yu(t),f!==null){for(n.flags|=128,tl(s,!1),t=f.updateQueue,n.updateQueue=t,Pu(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)pg(a,t),a=a.sibling;return Zo(n,wn.current&1|2),Se&&ga(n,s.treeForkCount),n.child}t=t.sibling}s.tail!==null&&X()>ju&&(n.flags|=128,u=!0,tl(s,!1),n.lanes=4194304)}else{if(!u)if(t=yu(f),t!==null){if(n.flags|=128,u=!0,t=t.updateQueue,n.updateQueue=t,Pu(n,t),tl(s,!0),s.tail===null&&s.tailMode!=="collapsed"&&s.tailMode!=="visible"&&!f.alternate&&!Se)return Je(n),null}else 2*X()-s.renderingStartTime>ju&&a!==536870912&&(n.flags|=128,u=!0,tl(s,!1),n.lanes=4194304);s.isBackwards?(f.sibling=n.child,n.child=f):(t=s.last,t!==null?t.sibling=f:n.child=f,s.last=f)}if(s.tail!==null){t=s.tail;t:{for(a=t;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return s.rendering=t,s.tail=t.sibling,s.renderingStartTime=X(),t.sibling=null,f=wn.current,f=u?f&1|2:f&1,s.tailMode==="visible"||s.tailMode==="collapsed"||!a||Se?Zo(n,f):(a=f,ae(Cn,n),ae(wn,a),Pn===null&&(Pn=n)),Se&&ga(n,s.treeForkCount),t}return Je(n),null;case 22:case 23:return ri(n),Zf(),s=n.memoizedState!==null,t!==null?t.memoizedState!==null!==s&&(n.flags|=8192):s&&(n.flags|=8192),s?(a&536870912)!==0&&(n.flags&128)===0&&(Je(n),n.subtreeFlags&6&&(n.flags|=8192)):Je(n),a=n.updateQueue,a!==null&&Pu(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),s=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(s=n.memoizedState.cachePool.pool),s!==a&&(n.flags|=2048),t!==null&&Ht(Or),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),va(fn),Je(n),null;case 25:return null;case 30:return n.flags|=33554432,Je(n),null}throw Error(r(156,n.tag))}function Zy(t,n){switch(zf(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return va(fn),A(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return _t(n),null;case 31:if(n.memoizedState!==null){if(ri(n),n.alternate===null)throw Error(r(340));wr()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(ri(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(r(340));wr()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return Qf(n),t=n.flags,t&65536?(n.flags=t&-65537|128,t=n.memoizedState,t!==null&&(t.rendering=null,t.tail=null),n.flags|=4,n):null;case 4:return A(),null;case 10:return va(n.type),null;case 22:case 23:return ri(n),Zf(),t!==null&&Ht(Or),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return va(fn),null;case 25:return null;default:return null}}function V0(t,n){switch(zf(n),n.tag){case 3:va(fn),A();break;case 26:case 27:case 5:_t(n);break;case 4:A();break;case 31:n.memoizedState!==null&&ri(n);break;case 13:ri(n);break;case 19:Qf(n);break;case 10:va(n.type);break;case 22:case 23:ri(n),Zf(),t!==null&&Ht(Or);break;case 24:va(fn)}}function el(t,n){try{var a=n.updateQueue,s=a!==null?a.lastEffect:null;if(s!==null){var u=s.next;a=u;do{if((a.tag&t)===t){s=void 0;var f=a.create,v=a.inst;s=f(),v.destroy=s}a=a.next}while(a!==u)}}catch(E){Ge(n,n.return,E)}}function Za(t,n,a){try{var s=n.updateQueue,u=s!==null?s.lastEffect:null;if(u!==null){var f=u.next;s=f;do{if((s.tag&t)===t){var v=s.inst,E=v.destroy;if(E!==void 0){v.destroy=void 0,u=n;var B=a,j=E;try{j()}catch(at){Ge(u,B,at)}}}s=s.next}while(s!==f)}}catch(at){Ge(n,n.return,at)}}function k0(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{Ng(n,a)}catch(s){Ge(t,t.return,s)}}}function X0(t,n,a){a.props=Fr(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(s){Ge(t,n,s)}}function ji(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var s=t.stateNode;break;case 30:var u=t.stateNode,f=da(t.memoizedProps,u);(u.ref===null||u.ref.name!==f)&&(u.ref=Q_(f)),s=u.ref;break;case 7:if(t.stateNode===null){var v=new ci(t);g(t.child,!1,FM,v,void 0,void 0),t.stateNode=v}s=t.stateNode;break;default:s=t.stateNode}typeof a=="function"?t.refCleanup=a(s):a.current=s}}catch(E){Ge(t,n,E)}}function Dn(t,n){var a=t.ref,s=t.refCleanup;if(a!==null)if(typeof s=="function")try{s()}catch(u){Ge(t,n,u)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(u){Ge(t,n,u)}else a.current=null}function Iu(t,n){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&n!==null)for(var a=0;a<n.length;a++)iv(t.stateNode,n[a])}function q0(t){for(var n=t.return;n!==null&&(Ch(n)&&iv(t.stateNode,n.stateNode),!Rh(n));)n=n.return}function nl(t){for(var n=t.return;n!==null&&(Ch(n)&&HM(t.stateNode,n.stateNode),!Rh(n));)n=n.return}function Rh(t){return t.tag===5||t.tag===3||t.tag===27}function Ch(t){return t&&t.tag===7&&t.stateNode!==null}function wh(t){var n=t.type,a=t.memoizedProps,s=t.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&s.focus();break t;case"img":a.src?s.src=a.src:a.srcSet&&(s.srcset=a.srcSet)}}catch(u){Ge(t,t.return,u)}}function Dh(t,n,a){try{var s=t.stateNode;yM(s,t.type,a,n),s[Wt]=n}catch(u){Ge(t,t.return,u)}}function Y0(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&nr(t.type)||t.tag===4}function Uh(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||Y0(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&nr(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Nh(t,n,a,s){var u=t.tag;if(u===5||u===6)u=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(u,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(u),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=qi)),Iu(t,s),Le=!0;else if(u!==4&&(u===27&&(Iu(t,s),s=null,nr(t.type)&&(a=t.stateNode,n=null)),t=t.child,t!==null))for(Nh(t,n,a,s),t=t.sibling;t!==null;)Nh(t,n,a,s),t=t.sibling}function Bu(t,n,a,s){var u=t.tag;if(u===5||u===6)u=t.stateNode,n?a.insertBefore(u,n):a.appendChild(u),Iu(t,s),Le=!0;else if(u!==4&&(u===27&&(Iu(t,s),s=null,nr(t.type)&&(a=t.stateNode)),t=t.child,t!==null))for(Bu(t,n,a,s),t=t.sibling;t!==null;)Bu(t,n,a,s),t=t.sibling}function W0(t){var n=t.stateNode,a=t.memoizedProps;try{for(var s=t.type,u=n.attributes;u.length;)n.removeAttributeNode(u[0]);Un(n,s,a),n[Nt]=t,n[Wt]=a}catch(f){Ge(t,t.return,f)}}var Fu=!1,si=null;function j0(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(Fu=!0)}var Zi=null;function Z0(){var t=Zi;return Zi=null,t}var Zn=0;function ws(t,n,a,s,u){return Zn=0,K0(t.child,n,a,s,u)}function K0(t,n,a,s,u){for(var f=!1;t!==null;){if(t.tag===5){var v=t.stateNode;if(s!==null){var E=md(v);s.push(E),E.view&&(f=!0)}else f||md(v).view&&(f=!0);Fu=!0,Z_(v,Zn===0?n:n+"_"+Zn,a),Zn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&u||K0(t.child,n,a,s,u)&&(f=!0));t=t.sibling}return f}function Ki(t,n){for(;t!==null;)t.tag===5?K_(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n||Ki(t.child,n)),t=t.sibling}function Hu(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(Hu(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var n=t.memoizedProps;if(n.name==null||n.name==="auto")throw Error(r(544));var a=n.name;n=pa(n.default,n.share),n!=="none"&&(ws(t,a,n,null,!1)||Ki(t.child,!1))}t=t.sibling}}function Lh(t,n){if(t.tag===30){var a=t.stateNode,s=t.memoizedProps,u=da(s,a),f=pa(s.default,a.paired?s.share:s.enter);f!=="none"?ws(t,u,f,null,!1)?(Hu(t),a.paired||n||Is(t,s.onEnter)):Ki(t.child,!1):Hu(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Lh(t,n),t=t.sibling;else Hu(t)}function Oh(t){if(si!==null&&si.size!==0){var n=si;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var a=t.memoizedProps,s=a.name;if(s!=null&&s!=="auto"){var u=n.get(s);if(u!==void 0){var f=pa(a.default,a.share);if(f!=="none"&&(ws(t,s,f,null,!1)?(f=t.stateNode,u.paired=f,f.paired=u,Is(t,a.onShare)):Ki(t.child,!1)),n.delete(s),n.size===0)break}}}Oh(t)}t=t.sibling}}}function zh(t){if(t.tag===30){var n=t.memoizedProps,a=da(n,t.stateNode),s=si!==null?si.get(a):void 0,u=pa(n.default,s!==void 0?n.share:n.exit);u!=="none"&&(ws(t,a,u,null,!1)?s!==void 0?(u=t.stateNode,s.paired=u,u.paired=s,si.delete(a),Is(t,n.onShare)):Is(t,n.onExit):Ki(t.child,!1)),si!==null&&Oh(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)zh(t),t=t.sibling;else si!==null&&Oh(t)}function Q0(t){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,a=da(n,t.stateNode);n=pa(n.default,n.update),t.flags&=-5,n!=="none"&&ws(t,a,n,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&Q0(t);t=t.sibling}}function Ph(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.stateNode;n.paired!==null&&(n.paired=null,Ki(t.child,!1))}Ph(t)}t=t.sibling}}function Gu(t){if(t.tag===30)t.stateNode.paired=null,Ki(t.child,!1),Ph(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Gu(t),t=t.sibling;else Ph(t)}function J0(t){for(t=t.child;t!==null;)t.tag===30?Ki(t.child,!1):(t.subtreeFlags&33554432)!==0&&J0(t),t=t.sibling}function Ih(t,n,a,s,u,f,v){for(var E=!1;n!==null;){if(n.tag===5){var B=n.stateNode;if(f!==null&&Zn<f.length){var j=f[Zn],at=md(B);(j.view||at.view)&&(E=!0);var vt;if(vt=(t.flags&4)===0)if(at.clip)vt=!0;else{vt=j.rect;var Y=at.rect;vt=vt.y!==Y.y||vt.x!==Y.x||vt.height!==Y.height||vt.width!==Y.width}vt&&(t.flags|=4),at.abs?at=!j.abs:(j=j.rect,at=at.rect,at=j.height!==at.height||j.width!==at.width),at&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&Z_(B,Zn===0?a:a+"_"+Zn,u),E&&(t.flags&4)!==0||(Zi===null&&(Zi=[]),Zi.push(B,Zn===0?s:s+"_"+Zn,n.memoizedProps)),Zn++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&v?t.flags|=n.flags&32:Ih(t,n.child,a,s,u,f,v)&&(E=!0));n=n.sibling}return E}function $0(t,n){for(t=t.child;t!==null;){if(t.tag===30){var a=t.memoizedProps,s=t.stateNode,u=da(a,s),f=pa(a.default,a.update),v;v=t.memoizedState,t.memoizedState=null,s=t;var E=t.child;Zn=0,u=Ih(s,E,u,u,f,v,!1),(t.flags&4)!==0&&u&&Is(t,a.onUpdate)}else(t.subtreeFlags&33554432)!==0&&$0(t);t=t.sibling}}var Tn=!1,Fe=!1,Qi=!1,Bh=!1,t_=typeof WeakSet=="function"?WeakSet:Set,bn=null,Ji=!1,il=!1,Vu=!1,Fh=!1;function Ky(t,n,a){if(t=t.containerInfo,cd=Ws,t=ag(t),bf(t)){if("selectionStart"in t)var s={start:t.selectionStart,end:t.selectionEnd};else t:{s=(s=t.ownerDocument)&&s.defaultView||window;var u=s.getSelection&&s.getSelection();if(u&&u.rangeCount!==0){s=u.anchorNode;var f=u.anchorOffset,v=u.focusNode;u=u.focusOffset;try{s.nodeType,v.nodeType}catch{s=null;break t}var E=0,B=-1,j=-1,at=0,vt=0,Y=t,et=null;e:for(;;){for(var Ot;Y!==s||f!==0&&Y.nodeType!==3||(B=E+f),Y!==v||u!==0&&Y.nodeType!==3||(j=E+u),Y.nodeType===3&&(E+=Y.nodeValue.length),(Ot=Y.firstChild)!==null;)et=Y,Y=Ot;for(;;){if(Y===t)break e;if(et===s&&++at===f&&(B=E),et===v&&++vt===u&&(j=E),(Ot=Y.nextSibling)!==null)break;Y=et,et=Y.parentNode}Y=Ot}s=B===-1||j===-1?null:{start:B,end:j}}else s=null}s=s||{start:0,end:0}}else s=null;for(fd={focusedElem:t,selectionRange:s},Ws=!1,a=(a&335544064)===a,bn=n,n=a?9270:1024;bn!==null;){if(t=bn,a&&(s=t.deletions,s!==null))for(f=0;f<s.length;f++)a&&zh(s[f]);if(t.alternate===null&&(t.flags&2)!==0)a&&j0(t),ku(a);else{if(t.tag===22){if(s=t.alternate,t.memoizedState!==null){s!==null&&s.memoizedState===null&&a&&zh(s),ku(a);continue}else if(s!==null&&s.memoizedState!==null){a&&j0(t),ku(a);continue}}s=t.child,(t.subtreeFlags&n)!==0&&s!==null?(s.return=t,bn=s):(a&&Q0(t),ku(a))}}si=null}function ku(t){for(;bn!==null;){var n=bn,a=t,s=n.alternate,u=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((u&1024)!==0&&s!==null){a=void 0,u=s.memoizedProps,s=s.memoizedState;var f=n.stateNode;try{var v=Fr(n.type,u);a=f.getSnapshotBeforeUpdate(v,s),f.__reactInternalSnapshotBeforeUpdate=a}catch(E){Ge(n,n.return,E)}}break;case 3:if((u&1024)!==0){if(s=n.stateNode.containerInfo,a=s.nodeType,a===9)vd(s);else if(a===1)switch(s.nodeName){case"HEAD":case"HTML":case"BODY":vd(s);break;default:s.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&s!==null&&(a=da(s.memoizedProps,s.stateNode),u=n.memoizedProps,u=pa(u.default,u.update),u!=="none"&&ws(s,a,u,s.memoizedState=[],!0));break;default:if((u&1024)!==0)throw Error(r(163))}if(s=n.sibling,s!==null){s.return=n.return,bn=s;break}bn=n.return}}function e_(t,n,a){var s=a.flags;switch(a.tag){case 0:case 11:case 15:$i(t,a),s&4&&el(5,a);break;case 1:if($i(t,a),s&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(v){Ge(a,a.return,v)}else{var u=Fr(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(u,n,t.__reactInternalSnapshotBeforeUpdate)}catch(v){Ge(a,a.return,v)}}s&64&&k0(a),s&512&&ji(a,a.return);break;case 3:if($i(t,a),s&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{Ng(t,n)}catch(v){Ge(a,a.return,v)}}break;case 27:n===null&&s&4&&W0(a);case 26:case 5:$i(t,a),n===null&&s&4&&wh(a),s&512&&ji(a,a.return);break;case 12:$i(t,a);break;case 31:$i(t,a),s&4&&r_(t,a);break;case 13:$i(t,a),s&4&&s_(t,a),s&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=lM.bind(null,a),kM(t,a))));break;case 22:if(s=a.memoizedState!==null||Tn,!s){var f=n!==null&&n.memoizedState!==null||Fe;n=Tn,u=Fe,Tn=s,(Fe=f)&&!u?(s=2,(a.subtreeFlags&8772)!==0&&(s|=1),Oi(t,a,s)):$i(t,a),Tn=n,Fe=u}break;case 30:$i(t,a),s&512&&ji(a,a.return);break;case 7:s&512&&ji(a,a.return);default:$i(t,a)}}function Hh(t,n){for(t=t.child;t!==null;)n_(t,n),t=t.sibling}function n_(t,n){switch(t.tag){case 5:case 26:try{var a=t.stateNode;if(n){var s=a.style;typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"}else{var u=t.stateNode,f=t.memoizedProps.style,v=f!=null&&f.hasOwnProperty("display")?f.display:null;u.style.display=v==null||typeof v=="boolean"?"":(""+v).trim()}}catch(B){Ge(t,t.return,B)}Gh(t,n);break;case 6:try{t.stateNode.nodeValue=n?"":t.memoizedProps,Le=!0}catch(B){Ge(t,t.return,B)}break;case 18:try{var E=t.stateNode;n?j_(E,!0):j_(t.stateNode,!1)}catch(B){Ge(t,t.return,B)}break;case 22:case 23:t.memoizedState===null&&Hh(t,n);break;default:Hh(t,n)}}function Gh(t,n){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var a=t,s=n;switch(a.tag){case 4:n_(a,s);break t;case 22:a.memoizedState===null&&Gh(a,s);break t;default:Gh(a,s)}}t=t.sibling}}function i_(t){var n=t.alternate;n!==null&&(t.alternate=null,i_(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&ee(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var en=null,Kn=!1;function Ni(t,n,a){for(a=a.child;a!==null;)a_(t,n,a),a=a.sibling}function a_(t,n,a){if(nn&&typeof nn.onCommitFiberUnmount=="function")try{nn.onCommitFiberUnmount(Te,a)}catch{}switch(a.tag){case 26:Fe||Dn(a,n),Ni(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!Fe&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Fe||Dn(a,n),nl(a);var s=en,u=Kn;nr(a.type)&&(en=a.stateNode,Kn=!1),Ni(t,n,a),lv(a.stateNode,a.type,a.memoizedProps),en=s,Kn=u;break;case 5:Fe||Dn(a,n),nl(a);case 6:if(a.tag===6&&nl(a),s=en,u=Kn,en=null,Ni(t,n,a),en=s,Kn=u,en!==null)if(Kn)try{(en.nodeType===9?en.body:en.nodeName==="HTML"?en.ownerDocument.body:en).removeChild(a.stateNode),Le=!0}catch(f){Ge(a,n,f)}else try{en.removeChild(a.stateNode),Le=!0}catch(f){Ge(a,n,f)}break;case 18:en!==null&&(Kn?(t=en,W_(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),js(t)):W_(en,a.stateNode));break;case 4:s=en,u=Kn,en=a.stateNode.containerInfo,Kn=!0,Ni(t,n,a),en=s,Kn=u;break;case 0:case 11:case 14:case 15:Za(2,a,n),Fe||Za(4,a,n),Ni(t,n,a);break;case 1:Fe||(Dn(a,n),s=a.stateNode,typeof s.componentWillUnmount=="function"&&X0(a,n,s)),Ni(t,n,a);break;case 21:Ni(t,n,a);break;case 22:Fe=(s=Fe)||a.memoizedState!==null,Ni(t,n,a),Fe=s;break;case 30:Dn(a,n),Ni(t,n,a);break;case 7:Fe||Dn(a,n),Ni(t,n,a);break;default:Ni(t,n,a)}}function r_(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{js(t)}catch(a){Ge(n,n.return,a)}}}function s_(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{js(t)}catch(a){Ge(n,n.return,a)}}function Qy(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new t_),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new t_),n;default:throw Error(r(435,t.tag))}}function Xu(t,n){var a=Qy(t);n.forEach(function(s){if(!a.has(s)){a.add(s);var u=uM.bind(null,t,s);s.then(u,u)}})}function Xn(t,n,a){var s=n.deletions;if(s!==null)for(var u=0;u<s.length;u++){var f=s[u],v=t,E=n,B=E;t:for(;B!==null;){switch(B.tag){case 27:if(nr(B.type)){en=B.stateNode,Kn=!1;break t}break;case 5:en=B.stateNode,Kn=!1;break t;case 3:case 4:en=B.stateNode.containerInfo,Kn=!0;break t}B=B.return}if(en===null)throw Error(r(160));a_(v,E,f),en=null,Kn=!1,v=f.alternate,v!==null&&(v.return=null),f.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)o_(n,t,a),n=n.sibling}var Li=null;function o_(t,n,a){var s=t.alternate,u=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(u&4&&(s=t.updateQueue,s=s!==null?s.events:null,s!==null))for(var f=0;f<s.length;f++){var v=s[f];v.ref.impl=v.nextImpl}Xn(n,t,a),qn(t),u&4&&(Za(3,t,t.return),el(3,t),Za(5,t,t.return));break;case 1:Xn(n,t,a),qn(t),u&512&&(Fe||s===null||Dn(s,s.return)),u&64&&Tn&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(f=Li,Xn(n,t,a),qn(t),u&512&&(Fe||s===null||Dn(s,s.return)),u&4)if(u=s!==null?s.memoizedState:null,a=t.memoizedState,s===null)if(a===null)if(t.stateNode===null)if(Tn)t.stateNode=X_(t.type,t.memoizedProps,n.containerInfo,t);else{t:{n=t.type,a=t.memoizedProps,u=f.ownerDocument||f;e:switch(n){case"title":s=u.getElementsByTagName("title")[0],(!s||s[ze]||s[Nt]||s.namespaceURI==="http://www.w3.org/2000/svg"||s.hasAttribute("itemprop"))&&(s=u.createElement(n),u.head.insertBefore(s,u.querySelector("head > title"))),Un(s,n,a),s[Nt]=t,Ne(s),n=s;break t;case"link":if(f=pv("link","href",u).get(n+(a.href||""))){for(v=0;v<f.length;v++)if(s=f[v],s.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&s.getAttribute("rel")===(a.rel==null?null:a.rel)&&s.getAttribute("title")===(a.title==null?null:a.title)&&s.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){f.splice(v,1);break e}}s=u.createElement(n),Un(s,n,a),u.head.appendChild(s);break;case"meta":if(f=pv("meta","content",u).get(n+(a.content||""))){for(v=0;v<f.length;v++)if(s=f[v],s.getAttribute("content")===(a.content==null?null:""+a.content)&&s.getAttribute("name")===(a.name==null?null:a.name)&&s.getAttribute("property")===(a.property==null?null:a.property)&&s.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&s.getAttribute("charset")===(a.charSet==null?null:a.charSet)){f.splice(v,1);break e}}s=u.createElement(n),Un(s,n,a),u.head.appendChild(s);break;default:throw Error(r(468,n))}s[Nt]=t,Ne(s),n=s}t.stateNode=n}else Tn||bd(f,t.type,t.stateNode);else t.stateNode=dv(f,a,t.memoizedProps);else u!==a?(u===null?(n=s.stateNode,n===null||Fe||n.parentNode.removeChild(n)):u.count--,a===null?Tn||bd(f,t.type,t.stateNode):dv(f,a,t.memoizedProps)):a===null&&t.stateNode!==null&&Dh(t,t.memoizedProps,s.memoizedProps);break;case 27:Xn(n,t,a),qn(t),u&512&&(Fe||s===null||Dn(s,s.return)),s!==null&&u&4&&Dh(t,t.memoizedProps,s.memoizedProps);break;case 5:if(f=Qi,Qi=!1,Xn(n,t,a),Qi=f,qn(t),u&512&&(Fe||s===null||Dn(s,s.return)),t.flags&32){n=t.stateNode;try{fs(n,""),Le=!0}catch(at){Ge(t,t.return,at)}}u&4&&t.stateNode!=null&&(n=t.memoizedProps,Dh(t,n,s!==null?s.memoizedProps:n)),u&1024&&(Bh=!0);break;case 6:if(Xn(n,t,a),qn(t),u&4){if(t.stateNode===null)throw Error(r(162));n=t.memoizedProps,a=t.stateNode;try{a.nodeValue=n,Le=!0}catch(at){Ge(t,t.return,at)}}break;case 3:if(Le=!1,rc=null,f=Li,Li=hl(n.containerInfo),Xn(n,t,a),Li=f,qn(t),u&4&&s!==null&&s.memoizedState.isDehydrated)try{js(n.containerInfo)}catch(at){Ge(t,t.return,at)}Bh&&(Bh=!1,l_(t)),Le=!1;break;case 4:u=Qi,Qi=Tn,s=Cm(),f=Li,Li=hl(t.stateNode.containerInfo),Xn(n,t,a),qn(t),Li=f,Le&&il&&(Vu=!0),Le=s,Qi=u;break;case 12:Xn(n,t,a),qn(t);break;case 31:Xn(n,t,a),qn(t),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Xu(t,n)));break;case 13:Xn(n,t,a),qn(t),t.child.flags&8192&&t.memoizedState!==null!=(s!==null&&s.memoizedState!==null)&&(Wu=X()),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Xu(t,n)));break;case 22:f=t.memoizedState!==null,v=s!==null&&s.memoizedState!==null;var E=Tn,B=Fe,j=Qi;Tn=E||f,Qi=j||f,Fe=B||v,Xn(n,t,a),Fe=B,Qi=j,Tn=E,qn(t),u&8192&&(n=t.stateNode,n._visibility=f?n._visibility&-2:n._visibility|1,!f||s===null||v||Tn||Fe||(n=v||Fe,a=Tn,s=Fe,Tn=f||Tn,Fe=n,Ka(t,2),Tn=a,Fe=s),!f&&Qi||Hh(t,f)),u&4&&(n=t.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,Xu(t,a))));break;case 19:Xn(n,t,a),qn(t),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Xu(t,n)));break;case 30:u&512&&(Fe||s===null||Dn(s,s.return)),u=Cm(),f=il,v=(a&335544064)===a,E=t.memoizedProps,il=v&&pa(E.default,E.update)!=="none",Xn(n,t,a),qn(t),v&&s!==null&&Le&&(t.flags|=4),il=f,Le=u;break;case 21:break;case 7:u&512&&(Fe||s===null||Dn(s,s.return)),s&&s.stateNode!==null&&(s.stateNode._fragmentFiber=t);default:Xn(n,t,a),qn(t)}}function qn(t){var n=t.flags;if(n&2){try{for(var a,s=t.return;s!==null;){if(Y0(s)){a=s;break}s=s.return}s=null;for(var u=t.return;u!==null;){if(Ch(u)){var f=u.stateNode;s===null?s=[f]:s.push(f)}if(Rh(u))break;u=u.return}var v=s;if(a==null)throw Error(r(160));switch(a.tag){case 27:var E=a.stateNode,B=Uh(t);Bu(t,B,E,v);break;case 5:var j=a.stateNode;a.flags&32&&(fs(j,""),a.flags&=-33);var at=Uh(t);Bu(t,at,j,v);break;case 3:case 4:var vt=a.stateNode.containerInfo,Y=Uh(t);Nh(t,Y,vt,v);break;default:throw Error(r(161))}}catch(et){Ge(t,t.return,et)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function l_(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;l_(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,Ws=!0,n.reset(),Ws=!1),t=t.sibling}}function Ds(t,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)u_(n,t),n=n.sibling;else $0(n)}function u_(t,n){var a=t.alternate;if(a===null)Lh(t,!1);else switch(t.tag){case 3:if(Fh=Ji=!1,Z0(),Ds(n,t),!Ji&&!Vu){if(t=Zi,t!==null)for(var s=0;s<t.length;s+=3){a=t[s];var u=t[s+1];K_(a,t[s+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+u+")"})}t=n.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Fh=!0}Zi=null;break;case 5:Ds(n,t);break;case 4:s=Ji,Ji=!1,Ds(n,t),Ji&&(Vu=!0),Ji=s;break;case 22:t.memoizedState===null&&(a.memoizedState!==null?Lh(t,!1):Ds(n,t));break;case 30:s=Ji,u=Z0(),Ji=!1,Ds(n,t),Ji&&(t.flags|=4);var f=t.memoizedProps,v=t.stateNode;n=da(f,v),v=da(a.memoizedProps,v);var E=pa(f.default,f.update);E==="none"?n=!1:(f=a.memoizedState,a.memoizedState=null,a=t.child,Zn=0,n=Ih(t,a,n,v,E,f,!0),Zn!==(f===null?0:f.length)&&(t.flags|=32)),(t.flags&4)!==0&&n?(Is(t,t.memoizedProps.onUpdate),Zi=u):u!==null&&(u.push.apply(u,Zi),Zi=u),Ji=(t.flags&32)!==0?!0:s;break;default:Ds(n,t)}}function $i(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)e_(t,n.alternate,n),n=n.sibling}function Ka(t,n){for(t=t.child;t!==null;){var a=t,s=n;switch(a.tag){case 0:case 11:case 14:case 15:Za(4,a,a.return),Ka(a,s);break;case 1:Dn(a,a.return);var u=a.stateNode;typeof u.componentWillUnmount=="function"&&X0(a,a.return,u),Ka(a,s);break;case 27:(s&2)!==0&&lv(a.stateNode,a.type,a.memoizedProps);case 5:Dn(a,a.return),a.tag!==5&&a.tag!==27||nl(a),Ka(a,s);break;case 6:nl(a);break;case 26:Dn(a,a.return),u=a.stateNode,a.memoizedState!==null||u===null||Fe||u.parentNode.removeChild(u),Ka(a,s);break;case 22:a.memoizedState===null&&Ka(a,s);break;case 30:Dn(a,a.return),Ka(a,s);break;case 7:Dn(a,a.return);default:Ka(a,s)}t=t.sibling}}function Oi(t,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var s=n.alternate,u=t,f=n,v=f.flags,E=(a&1)!==0;switch(f.tag){case 0:case 11:case 15:Oi(u,f,a),el(4,f);break;case 1:if(Oi(u,f,a),s=f,u=s.stateNode,typeof u.componentDidMount=="function")try{u.componentDidMount()}catch(at){Ge(s,s.return,at)}if(s=f,u=s.updateQueue,u!==null){var B=s.stateNode;try{var j=u.shared.hiddenCallbacks;if(j!==null)for(u.shared.hiddenCallbacks=null,u=0;u<j.length;u++)Ug(j[u],B)}catch(at){Ge(s,s.return,at)}}E&&v&64&&k0(f),ji(f,f.return);break;case 27:(a&2)!==0&&W0(f);case 5:f.tag!==5&&f.tag!==27||q0(f),Oi(u,f,a),E&&s===null&&v&4&&wh(f),ji(f,f.return);break;case 6:q0(f);break;case 26:B=f.stateNode,f.memoizedState!==null||B===null||Tn||bd(hl(B.ownerDocument),f.type,B),Oi(u,f,a),E&&s===null&&v&4&&wh(f),ji(f,f.return);break;case 12:Oi(u,f,a);break;case 31:Oi(u,f,a),E&&v&4&&r_(u,f);break;case 13:Oi(u,f,a),E&&v&4&&s_(u,f);break;case 22:f.memoizedState===null&&Oi(u,f,a),ji(f,f.return);break;case 30:Oi(u,f,a),ji(f,f.return);break;case 7:ji(f,f.return);default:Oi(u,f,a)}n=n.sibling}}function Vh(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&Vo(a))}function kh(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&Vo(t))}function Mi(t,n,a,s){var u=(a&335544064)===a;if(n.subtreeFlags&(u?10262:10256))for(n=n.child;n!==null;)c_(t,n,a,s),n=n.sibling;else u&&J0(n)}function c_(t,n,a,s){var u=(a&335544064)===a;u&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&Gu(n);var f=n.flags;switch(n.tag){case 0:case 11:case 15:Mi(t,n,a,s),f&2048&&el(9,n);break;case 1:Mi(t,n,a,s);break;case 3:Mi(t,n,a,s),u&&Fh&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),f&2048&&(f=null,n.alternate!==null&&(f=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==f&&(n.refCount++,f!=null&&Vo(f)));break;case 12:if(f&2048){Mi(t,n,a,s),f=n.stateNode;try{var v=n.memoizedProps,E=v.id,B=v.onPostCommit;typeof B=="function"&&B(E,n.alternate===null?"mount":"update",f.passiveEffectDuration,-0)}catch(j){Ge(n,n.return,j)}}else Mi(t,n,a,s);break;case 31:Mi(t,n,a,s);break;case 13:Mi(t,n,a,s);break;case 23:break;case 22:v=n.stateNode,E=n.alternate,n.memoizedState!==null?(u&&E!==null&&E.memoizedState===null&&Gu(E),v._visibility&2?Mi(t,n,a,s):al(t,n)):(u&&E!==null&&E.memoizedState!==null&&Gu(n),v._visibility&2?Mi(t,n,a,s):(v._visibility|=2,Us(t,n,a,s,(n.subtreeFlags&10256)!==0||!1))),f&2048&&Vh(E,n);break;case 24:Mi(t,n,a,s),f&2048&&kh(n.alternate,n);break;case 30:u&&(f=n.alternate,f!==null&&(Ki(f.child,!0),Ki(n.child,!0))),Mi(t,n,a,s);break;default:Mi(t,n,a,s)}}function Us(t,n,a,s,u){for(u=u&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var f=t,v=n,E=a,B=s,j=v.flags;switch(v.tag){case 0:case 11:case 15:Us(f,v,E,B,u),el(8,v);break;case 23:break;case 22:var at=v.stateNode;v.memoizedState!==null?at._visibility&2?Us(f,v,E,B,u):al(f,v):(at._visibility|=2,Us(f,v,E,B,u)),u&&j&2048&&Vh(v.alternate,v);break;case 24:Us(f,v,E,B,u),u&&j&2048&&kh(v.alternate,v);break;default:Us(f,v,E,B,u)}n=n.sibling}}function al(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,s=n,u=s.flags;switch(s.tag){case 22:al(a,s),u&2048&&Vh(s.alternate,s);break;case 24:al(a,s),u&2048&&kh(s.alternate,s);break;default:al(a,s)}n=n.sibling}}var Hr=8192;function Gr(t,n,a){if(t.subtreeFlags&Hr)for(t=t.child;t!==null;)f_(t,n,a),t=t.sibling}function f_(t,n,a){switch(t.tag){case 26:Gr(t,n,a),t.flags&Hr&&(t.memoizedState!==null?iE(a,Li,t.memoizedState,t.memoizedProps):(t=t.stateNode,(n&335544128)===n&&vv(a,t)));break;case 5:Gr(t,n,a),t.flags&Hr&&(t=t.stateNode,(n&335544128)===n&&vv(a,t));break;case 3:case 4:var s=Li;Li=hl(t.stateNode.containerInfo),Gr(t,n,a),Li=s;break;case 22:t.memoizedState===null&&(s=t.alternate,s!==null&&s.memoizedState!==null?(s=Hr,Hr=16777216,Gr(t,n,a),Hr=s):Gr(t,n,a));break;case 30:if((t.flags&Hr)!==0&&(s=t.memoizedProps.name,s!=null&&s!=="auto")){var u=t.stateNode;u.paired=null,si===null&&(si=new Map),si.set(s,u)}Gr(t,n,a);break;default:Gr(t,n,a)}}function h_(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function rl(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var s=n[a];bn=s,p_(s,t)}h_(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)d_(t),t=t.sibling}function d_(t){switch(t.tag){case 0:case 11:case 15:rl(t),t.flags&2048&&Za(9,t,t.return);break;case 3:rl(t);break;case 12:rl(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,qu(t)):rl(t);break;default:rl(t)}}function qu(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var s=n[a];bn=s,p_(s,t)}h_(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:Za(8,n,n.return),qu(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,qu(n));break;default:qu(n)}t=t.sibling}}function p_(t,n){for(;bn!==null;){var a=bn;switch(a.tag){case 0:case 11:case 15:Za(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var s=a.memoizedState.cachePool.pool;s!=null&&s.refCount++}break;case 24:Vo(a.memoizedState.cache)}if(s=a.child,s!==null)s.return=a,bn=s;else t:for(a=t;bn!==null;){s=bn;var u=s.sibling,f=s.return;if(i_(s),s===a){bn=null;break t}if(u!==null){u.return=f,bn=u;break t}bn=f}}}var Jy={getCacheForType:function(t){var n=Rn(fn),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return Rn(fn).controller.signal}},$y=typeof WeakMap=="function"?WeakMap:Map,Ie=0,je=null,Me=null,be=0,He=0,oi=null,Qa=!1,Ns=!1,Xh=!1,Ea=0,on=0,Ja=0,Vr=0,Yu=0,li=0,Ls=0,sl=null,Qn=null,qh=!1,Wu=0,m_=0,ju=1/0,Zu=null,$a=null,an=0,zi=null,kr=null,ta=0,Yh=0,Wh=null,g_=null,Os=null,zs=null,Ps=null,ol=0,Ku=null;function ui(){return(Ie&2)!==0&&be!==0?be&-be:ht.T!==null?id():bt()}function __(){if(li===0)if((be&536870912)===0||Se){var t=ca;ca<<=1,(ca&3932160)===0&&(ca=262144),li=t}else li=536870912;return t=Cn.current,t!==null&&(t.flags|=32),li}function Is(t,n){if(n!=null){var a=t.stateNode,s=a.ref;s===null&&(s=a.ref=Q_(da(t.memoizedProps,a))),zs===null&&(zs=[]),zs.push(n.bind(null,s))}}function Jn(t,n,a){(t===je&&(He===2||He===9)||t.cancelPendingCommit!==null)&&(Bs(t,0),tr(t,be,li,!1)),Tr(t,a),((Ie&2)===0||t!==je)&&(t===je&&((Ie&2)===0&&(Vr|=a),on===4&&tr(t,be,li,!1)),ea(t))}function v_(t,n,a){if((Ie&6)!==0)throw Error(r(327));var s=!a&&(n&127)===0&&(n&t.expiredLanes)===0||Oa(t,n),u=s?nM(t,n):Zh(t,n,!0),f=s;do{if(u===0){Ns&&!s&&tr(t,n,0,!1);break}else{if(a=t.current.alternate,f&&!tM(a)){u=Zh(t,n,!1),f=!1;continue}if(u===2){if(f=n,t.errorRecoveryDisabledLanes&f)var v=0;else v=t.pendingLanes&-536870913,v=v!==0?v:v&536870912?536870912:0;if(v!==0){n=v;t:{var E=t;u=sl;var B=E.current.memoizedState.isDehydrated;if(B&&(Bs(E,v).flags|=256),v=Zh(E,v,!1),v!==2&&v!==6){if(Xh&&!B){E.errorRecoveryDisabledLanes|=f,Vr|=f,u=4;break t}f=Qn,Qn=u,f!==null&&(Qn===null?Qn=f:Qn.push.apply(Qn,f))}u=v}if(f=!1,u!==2)continue}}if(u===1){Bs(t,0),tr(t,n,0,!0);break}t:{switch(s=t,f=u,f){case 0:case 1:throw Error(r(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:tr(s,n,li,!Qa);break t;case 2:Qn=null;break;case 3:case 5:break;default:throw Error(r(329))}if((n&62914560)===n&&(u=Wu+300-X(),10<u)){if(tr(s,n,li,!Qa),Er(s,0,!0)!==0)break t;ta=n,s.timeoutHandle=pd(x_.bind(null,s,a,Qn,Zu,qh,n,li,Vr,Ls,Qa,f,"Throttled",-0,0),u);break t}x_(s,a,Qn,Zu,qh,n,li,Vr,Ls,Qa,f,null,-0,0)}}break}while(!0);ea(t)}function x_(t,n,a,s,u,f,v,E,B,j,at,vt,Y,et){t.timeoutHandle=-1;var Ot=n.subtreeFlags,jt=(f&335544064)===f;if(vt=null,(jt||Ot&8192||(Ot&16785408)===16785408)&&(vt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:qi},si=null,f_(n,f,vt),jt&&(Ot=vt,jt=t.containerInfo,jt=(jt.nodeType===9?jt:jt.ownerDocument).__reactViewTransition,jt!=null&&(Ot.count++,Ot.waitingForViewTransition=!0,Ot=ml.bind(Ot),jt.finished.then(Ot,Ot))),Ot=(f&62914560)===f?Wu-X():(f&4194048)===f?m_-X():0,Ot=aE(vt,Ot),Ot!==null)){ta=f,t.cancelPendingCommit=Ot(R_.bind(null,t,n,f,a,s,u,v,E,B,j,at,vt,null,Y,et)),tr(t,f,v,!j);return}R_(t,n,f,a,s,u,v,E,B,j,at,vt)}function tM(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var s=0;s<a.length;s++){var u=a[s],f=u.getSnapshot;u=u.value;try{if(!ai(f(),u))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function tr(t,n,a,s){n=Wl(t,n),n&=~Yu,n&=~Vr,t.suspendedLanes|=n,t.pingedLanes&=~n,s&&(t.warmLanes|=n),s=t.expirationTimes;for(var u=n;0<u;){var f=31-On(u),v=1<<f;s[f]=-1,u&=~v}a!==0&&w(t,a,n)}function Qu(){return(Ie&6)===0?(ll(0),!1):!0}function jh(){if(Me!==null){if(He===0)var t=Me.return;else t=Me,_a=Dr=null,nh(t),Ts=null,qo=0,t=Me;for(;t!==null;)V0(t.alternate,t),t=t.return;Me=null}}function Bs(t,n){var a=t.timeoutHandle;return a!==-1&&(t.timeoutHandle=-1,TM(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),ta=0,jh(),je=t,Me=a=ma(t.current,null),be=n,He=0,oi=null,Qa=!1,Ns=Oa(t,n),Xh=!1,Ls=li=Yu=Vr=Ja=on=0,Qn=sl=null,qh=!1,Ea=Wl(t,n),ru(),a}function S_(t,n){pe=null,ht.H=Du,n===Es||n===gu?(n=Rg(),He=3):n===kf?(n=Rg(),He=4):He=n===_h?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,oi=n,Me===null&&(on=1,Uu(t,vi(n,t.current)))}function y_(){var t=Cn.current;return t===null?!0:(be&4194048)===be?Pn===null:(be&62914560)===be||(be&536870912)!==0?t===Pn:!1}function M_(){var t=ht.H;return ht.H=Du,t===null?Du:t}function E_(){var t=ht.A;return ht.A=Jy,t}function Ju(){on=4,Qa||(be&4194048)!==be&&Cn.current!==null||(Ns=!0),(Ja&134217727)===0&&(Vr&134217727)===0||je===null||tr(je,be,li,!1)}function Zh(t,n,a){var s=Ie;Ie|=2;var u=M_(),f=E_();(je!==t||be!==n)&&(Zu=null,Bs(t,n)),n=!1;var v=on;t:do try{if(He!==0&&Me!==null){var E=Me,B=oi;switch(He){case 8:jh(),v=6;break t;case 3:case 2:case 9:case 6:Cn.current===null&&(n=!0);var j=He;if(He=0,oi=null,Fs(t,E,B,j),a&&Ns){v=0;break t}break;default:j=He,He=0,oi=null,Fs(t,E,B,j)}}eM(),v=on;break}catch(at){S_(t,at)}while(!0);return n&&t.shellSuspendCounter++,_a=Dr=null,Ie=s,ht.H=u,ht.A=f,Me===null&&(je=null,be=0,ru()),v}function eM(){for(;Me!==null;)T_(Me)}function nM(t,n){var a=Ie;Ie|=2;var s=M_(),u=E_();je!==t||be!==n?(Zu=null,ju=X()+500,Bs(t,n)):Ns=Oa(t,n);t:do try{if(He!==0&&Me!==null){n=Me;var f=oi;e:switch(He){case 1:He=0,oi=null,Fs(t,n,f,1);break;case 2:case 9:if(bg(f)){He=0,oi=null,b_(n);break}n=function(){He!==2&&He!==9||je!==t||(He=7),ea(t)},f.then(n,n);break t;case 3:He=7;break t;case 4:He=5;break t;case 7:bg(f)?(He=0,oi=null,b_(n)):(He=0,oi=null,Fs(t,n,f,7));break;case 5:var v=null;switch(Me.tag){case 26:v=Me.memoizedState;case 5:case 27:var E=Me;if(v?gv(v):E.stateNode.complete){He=0,oi=null;var B=E.sibling;if(B!==null)Me=B;else{var j=E.return;j!==null?(Me=j,$u(j)):Me=null}break e}}He=0,oi=null,Fs(t,n,f,5);break;case 6:He=0,oi=null,Fs(t,n,f,6);break;case 8:jh(),on=6;break t;default:throw Error(r(462))}}iM();break}catch(at){S_(t,at)}while(!0);return _a=Dr=null,ht.H=s,ht.A=u,Ie=a,Me!==null?0:(je=null,be=0,ru(),on)}function iM(){for(;Me!==null&&!Pt();)T_(Me)}function T_(t){var n=H0(t.alternate,t,Ea);t.memoizedProps=t.pendingProps,n===null?$u(t):Me=n}function b_(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=L0(a,n,n.pendingProps,n.type,void 0,be);break;case 11:n=L0(a,n,n.pendingProps,n.type.render,n.ref,be);break;case 5:nh(n);var s=n;s===En&&(Se?(fu(s),s.tag===5&&s.stateNode!=null&&(Qe=s.stateNode)):(fu(s),Se=!0));default:V0(a,n),n=Me=pg(n,Ea),n=H0(a,n,Ea)}t.memoizedProps=t.pendingProps,n===null?$u(t):Me=n}function Fs(t,n,a,s){_a=Dr=null,nh(n),Ts=null,qo=0;var u=n.return;try{if(Xy(t,u,n,a,be)){on=1,Uu(t,vi(a,t.current)),Me=null;return}}catch(f){if(u!==null)throw Me=u,f;on=1,Uu(t,vi(a,t.current)),Me=null;return}n.flags&32768?(Se||s===1?t=!0:Ns||(be&536870912)!==0?t=!1:(Qa=t=!0,(s===2||s===9||s===3||s===6)&&(s=Cn.current,s!==null&&s.tag===13&&(s.flags|=16384))),A_(n,t)):$u(n)}function $u(t){var n=t;do{if((n.flags&32768)!==0){A_(n,Qa);return}t=n.return;var a=jy(n.alternate,n,Ea);if(a!==null){Me=a;return}if(n=n.sibling,n!==null){Me=n;return}Me=n=t}while(n!==null);on===0&&(on=5)}function A_(t,n){do{var a=Zy(t.alternate,t);if(a!==null){a.flags&=32767,Me=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){Me=t;return}Me=t=a}while(t!==null);on=6,Me=null}function R_(t,n,a,s,u,f,v,E,B,j,at,vt){t.cancelPendingCommit=null;do tc();while(an!==0);if((Ie&6)!==0)throw Error(r(327));if(n!==null){if(n===t.current)throw Error(r(177));t===je&&(Me=je=null,be=0),kr=n,zi=t,ta=a,Wh=u,g_=s,aM(t,n,a,v,E,B,vt)}}function aM(t,n,a,s,u,f,v){var E=n.lanes|n.childLanes;if(Yh=E,E|=Df,of(t,a,E,s,u,f),zs=null,(a&335544064)===a?(Ps=Ny(t),s=10262):(Ps=null,s=10256),(n.subtreeFlags&s)!==0||(n.flags&s)!==0?(t.callbackNode=null,t.callbackPriority=0,cM(Et,function(){return $h(),null})):(t.callbackNode=null,t.callbackPriority=0),Fu=!1,s=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||s){s=ht.T,ht.T=null,u=Tt.p,Tt.p=2,f=Ie,Ie|=4;try{Ky(t,n,a)}finally{Ie=f,Tt.p=u,ht.T=s}}an=1,Fu?Os=DM(v,t.containerInfo,Ps,Kh,Qh,sM,Jh,$h,rM):(Kh(),Qh(),Jh())}function rM(t){if(an!==0){var n=zi.onRecoverableError;n(t,{componentStack:null})}}function sM(){an===3&&(an=0,u_(kr,zi),an=4)}function Kh(){if(an===1){an=0;var t=zi,n=kr,a=ta,s=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||s){s=ht.T,ht.T=null;var u=Tt.p;Tt.p=2;var f=Ie;Ie|=4;try{il=Vu=!1,o_(n,t,a),a=fd;var v=ag(t.containerInfo),E=a.focusedElem,B=a.selectionRange;if(v!==E&&E&&E.ownerDocument&&ig(E.ownerDocument.documentElement,E)){if(B!==null&&bf(E)){var j=B.start,at=B.end;if(at===void 0&&(at=j),"selectionStart"in E)E.selectionStart=j,E.selectionEnd=Math.min(at,E.value.length);else{var vt=E.ownerDocument||document,Y=vt&&vt.defaultView||window;if(Y.getSelection){var et=Y.getSelection(),Ot=E.textContent.length,jt=Math.min(B.start,Ot),me=B.end===void 0?jt:Math.min(B.end,Ot);!et.extend&&jt>me&&(v=me,me=jt,jt=v);var W=ng(E,jt),k=ng(E,me);if(W&&k&&(et.rangeCount!==1||et.anchorNode!==W.node||et.anchorOffset!==W.offset||et.focusNode!==k.node||et.focusOffset!==k.offset)){var J=vt.createRange();J.setStart(W.node,W.offset),et.removeAllRanges(),jt>me?(et.addRange(J),et.extend(k.node,k.offset)):(J.setEnd(k.node,k.offset),et.addRange(J))}}}}for(vt=[],et=E;et=et.parentNode;)et.nodeType===1&&vt.push({element:et,left:et.scrollLeft,top:et.scrollTop});for(typeof E.focus=="function"&&E.focus(),E=0;E<vt.length;E++){var gt=vt[E];gt.element.scrollLeft=gt.left,gt.element.scrollTop=gt.top}}Ws=!!cd,fd=cd=null}finally{Ie=f,Tt.p=u,ht.T=s}}t.current=n,an=2}}function Qh(){if(an===2){an=0;var t=zi,n=kr,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=ht.T,ht.T=null;var s=Tt.p;Tt.p=2;var u=Ie;Ie|=4;try{e_(t,n.alternate,n)}finally{Ie=u,Tt.p=s,ht.T=a}}an=3}}function Jh(){if(an===4||an===3){an=0;var t=Os;Os=null,fe();var n=zi,a=kr,s=ta,u=g_,f=(s&335544064)===s?10262:10256;if((a.subtreeFlags&f)!==0||(a.flags&f)!==0?an=5:(an=0,kr=zi=null,C_(n,n.pendingLanes)),f=n.pendingLanes,f===0&&($a=null),Q(s),a=a.stateNode,nn&&typeof nn.onCommitFiberRoot=="function")try{nn.onCommitFiberRoot(Te,a,void 0,(a.current.flags&128)===128)}catch{}if(u!==null){a=ht.T,f=Tt.p,Tt.p=2,ht.T=null;try{for(var v=n.onRecoverableError,E=0;E<u.length;E++){var B=u[E];v(B.value,{componentStack:B.stack})}}finally{ht.T=a,Tt.p=f}}if(u=zs,v=Ps,Ps=null,u!==null&&(zs=null,v===null&&(v=[]),t!==null))for(B=0;B<u.length;B++)a=(0,u[B])(v),a!==void 0&&t.finished.finally(a);(ta&3)!==0&&tc(),ea(n),f=n.pendingLanes,(s&261930)!==0&&(f&42)!==0?n===Ku?ol++:(ol=0,Ku=n):(ol=0,Ku=null),ll(0)}}function C_(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,Vo(n)))}function tc(){return Os!==null&&(Os.skipTransition(),Os=null),Kh(),Qh(),Jh(),$h()}function $h(){if(an!==5)return!1;var t=zi,n=Yh;Yh=0;var a=Q(ta),s=ht.T,u=Tt.p;try{Tt.p=32>a?32:a,ht.T=null,a=Wh,Wh=null;var f=zi,v=ta;if(an=0,kr=zi=null,ta=0,(Ie&6)!==0)throw Error(r(331));var E=Ie;if(Ie|=4,d_(f.current),c_(f,f.current,v,a),Ie=E,ll(0,!1),nn&&typeof nn.onPostCommitFiberRoot=="function")try{nn.onPostCommitFiberRoot(Te,f)}catch{}return!0}finally{Tt.p=u,ht.T=s,C_(t,n)}}function w_(t,n,a){n=vi(a,n),n=gh(t.stateNode,n,2),t=qa(t,n,2),t!==null&&(Tr(t,2),ea(t))}function Ge(t,n,a){if(t.tag===3)w_(t,t,a);else for(;n!==null;){if(n.tag===3){w_(n,t,a);break}else if(n.tag===1){var s=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof s.componentDidCatch=="function"&&($a===null||!$a.has(s))){t=vi(a,t),a=b0(2),s=qa(n,a,2),s!==null&&(A0(a,s,n,t),Tr(s,2),ea(s));break}}n=n.return}}function td(t,n,a){var s=t.pingCache;if(s===null){s=t.pingCache=new $y;var u=new Set;s.set(n,u)}else u=s.get(n),u===void 0&&(u=new Set,s.set(n,u));u.has(a)||(Xh=!0,u.add(a),t=oM.bind(null,t,n,a),n.then(t,t))}function oM(t,n,a){var s=t.pingCache;s!==null&&s.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,je===t&&(be&a)===a&&((on===4||on===3&&(be&62914560)===be&&300>X()-Wu)&&(Ie&2)===0?Bs(t,0):Yu|=a,Ls===be&&(Ls=0)),ea(t)}function D_(t,n){n===0&&(n=jl()),t=Rr(t,n),t!==null&&(Tr(t,n),ea(t))}function lM(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),D_(t,a)}function uM(t,n){var a=0;switch(t.tag){case 31:case 13:var s=t.stateNode,u=t.memoizedState;u!==null&&(a=u.retryLane);break;case 19:s=t.stateNode;break;case 22:s=t.stateNode._retryCache;break;default:throw Error(r(314))}s!==null&&s.delete(n),D_(t,a)}function cM(t,n){return re(t,n)}var Hs=null,Gs=null,ed=!1,ec=!1,nd=!1,er=0;function ea(t){t!==Gs&&t.next===null&&(Gs===null?Hs=Gs=t:Gs=Gs.next=t),ec=!0,ed||(ed=!0,hM())}function ll(t,n){if(!nd&&ec){nd=!0;do for(var a=!1,s=Hs;s!==null;){if(t!==0){var u=s.pendingLanes;if(u===0)var f=0;else{var v=s.suspendedLanes,E=s.pingedLanes;f=(1<<31-On(42|t)+1)-1,f&=u&~(v&~E),f=f&201326741?f&201326741|1:f?f|2:0}f!==0&&(a=!0,O_(s,f))}else f=be,f=Er(s,s===je?f:0,s.cancelPendingCommit!==null||s.timeoutHandle!==-1),(f&3)===0||Oa(s,f)||(a=!0,O_(s,f));s=s.next}while(a);nd=!1}}function fM(){U_()}function U_(){ec=ed=!1;var t=0;er!==0&&EM()&&(t=er);for(var n=X(),a=null,s=Hs;s!==null;){var u=s.next,f=N_(s,n);f===0?(s.next=null,a===null?Hs=u:a.next=u,u===null&&(Gs=a)):(a=s,(t!==0||(f&3)!==0)&&(ec=!0)),s=u}an!==0&&an!==5||ll(t),er!==0&&(er=0)}function N_(t,n){for(var a=t.suspendedLanes,s=t.pingedLanes,u=t.expirationTimes,f=t.pendingLanes&-62914561;0<f;){var v=31-On(f),E=1<<v,B=u[v];B===-1?((E&a)===0||(E&s)!==0)&&(u[v]=sf(E,n)):B<=n&&(t.expiredLanes|=E),f&=~E}if(n=je,a=be,a=Er(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),s=t.callbackNode,a===0||t===n&&(He===2||He===9)||t.cancelPendingCommit!==null)return s!==null&&s!==null&&Qt(s),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||Oa(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(s!==null&&Qt(s),Q(a)){case 2:case 8:a=qt;break;case 32:a=Et;break;case 268435456:a=Zt;break;default:a=Et}return s=L_.bind(null,t),a=re(a,s),t.callbackPriority=n,t.callbackNode=a,n}return s!==null&&s!==null&&Qt(s),t.callbackPriority=2,t.callbackNode=null,2}function L_(t,n){if(an!==0&&an!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(tc()&&t.callbackNode!==a)return null;var s=be;return s=Er(t,t===je?s:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),s===0?null:(v_(t,s,n),N_(t,X()),t.callbackNode!=null&&t.callbackNode===a?L_.bind(null,t):null)}function O_(t,n){if(tc())return null;v_(t,n,!0)}function hM(){bM(function(){(Ie&6)!==0?re(Lt,fM):U_()})}function id(){if(er===0){var t=Lr;t===0&&(t=yr,yr<<=1,(yr&261888)===0&&(yr=256)),er=t}return er}function z_(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Ql(t)}function dM(t,n,a,s,u){if(n==="submit"&&a&&a.stateNode===u){var f=z_((u[Wt]||null).action),v=s.submitter;v&&(n=(n=v[Wt]||null)?z_(n.formAction):v.getAttribute("formAction"),n!==null&&(f=n,v=null));var E=new eu("action","action",null,s,u);t.push({event:E,listeners:[{instance:null,listener:function(){if(s.defaultPrevented){if(er!==0){var B=new FormData(u,v);fh(a,{pending:!0,data:B,method:u.method,action:f},null,B)}}else typeof f=="function"&&(E.preventDefault(),B=new FormData(u,v),fh(a,{pending:!0,data:B,method:u.method,action:f},f,B))},currentTarget:u}]})}}for(var ad=0;ad<wf.length;ad++){var rd=wf[ad],pM=rd.toLowerCase(),mM=rd[0].toUpperCase()+rd.slice(1);Ui(pM,"on"+mM)}Ui(og,"onAnimationEnd"),Ui(lg,"onAnimationIteration"),Ui(ug,"onAnimationStart"),Ui("dblclick","onDoubleClick"),Ui("focusin","onFocus"),Ui("focusout","onBlur"),Ui(Ty,"onTransitionRun"),Ui(by,"onTransitionStart"),Ui(Ay,"onTransitionCancel"),Ui(cg,"onTransitionEnd"),rn("onMouseEnter",["mouseout","mouseover"]),rn("onMouseLeave",["mouseout","mouseover"]),rn("onPointerEnter",["pointerout","pointerover"]),rn("onPointerLeave",["pointerout","pointerover"]),cn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),cn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),cn("onBeforeInput",["compositionend","keypress","textInput","paste"]),cn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),cn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),cn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ul="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),gM=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(ul));function P_(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var s=t[a],u=s.event;s=s.listeners;t:{var f=void 0;if(n)for(var v=s.length-1;0<=v;v--){var E=s[v],B=E.instance,j=E.currentTarget;if(E=E.listener,B!==f&&u.isPropagationStopped())break t;f=E,u.currentTarget=j;try{f(u)}catch(at){au(at)}u.currentTarget=null,f=B}else for(v=0;v<s.length;v++){if(E=s[v],B=E.instance,j=E.currentTarget,E=E.listener,B!==f&&u.isPropagationStopped())break t;f=E,u.currentTarget=j;try{f(u)}catch(at){au(at)}u.currentTarget=null,f=B}}}}function Ee(t,n){var a=n[te];a===void 0&&(a=n[te]=new Set);var s=t+"__bubble";a.has(s)||(I_(n,t,2,!1),a.add(s))}function sd(t,n,a){var s=0;n&&(s|=4),I_(a,t,s,n)}var nc="_reactListening"+Math.random().toString(36).slice(2);function od(t){if(!t[nc]){t[nc]=!0,Ke.forEach(function(a){a!=="selectionchange"&&(gM.has(a)||sd(a,!1,t),sd(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[nc]||(n[nc]=!0,sd("selectionchange",!1,n))}}function I_(t,n,a,s){switch(Av(n)){case 2:var u=lE;break;case 8:u=uE;break;default:u=Rd}a=u.bind(null,n,a,t),u=void 0,!mf||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(u=!0),s?u!==void 0?t.addEventListener(n,a,{capture:!0,passive:u}):t.addEventListener(n,a,!0):u!==void 0?t.addEventListener(n,a,{passive:u}):t.addEventListener(n,a,!1)}function ld(t,n,a,s,u){var f=s;if((n&1)===0&&(n&2)===0&&s!==null)t:for(;;){if(s===null)return;var v=s.tag;if(v===3||v===4){var E=s.stateNode.containerInfo;if(E===u)break;if(v===4)for(v=s.return;v!==null;){var B=v.tag;if((B===3||B===4)&&v.stateNode.containerInfo===u)return;v=v.return}for(;E!==null;){if(v=Pe(E),v===null)return;if(B=v.tag,B===5||B===6||B===26||B===27){s=f=v;continue t}E=E.parentNode}}s=s.return}Im(function(){var j=f,at=df(a),vt=[];t:{var Y=fg.get(t);if(Y!==void 0){var et=eu,Ot=t;switch(t){case"keypress":if($l(a)===0)break t;case"keydown":case"keyup":et=ty;break;case"focusin":Ot="focus",et=xf;break;case"focusout":Ot="blur",et=xf;break;case"beforeblur":case"afterblur":et=xf;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":et=Hm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":et=VS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":et=ry;break;case og:case lg:case ug:et=qS;break;case cg:et=oy;break;case"scroll":case"scrollend":et=HS;break;case"wheel":et=uy;break;case"copy":case"cut":case"paste":et=WS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":et=Vm;break;case"submit":et=iy;break;case"toggle":case"beforetoggle":et=fy}var jt=(n&4)!==0,me=!jt&&(t==="scroll"||t==="scrollend"),W=jt?Y!==null?Y+"Capture":null:Y;jt=[];for(var k=j,J;k!==null;){var gt=k;if(J=gt.stateNode,gt=gt.tag,gt!==5&&gt!==26&&gt!==27||J===null||W===null||(gt=Uo(k,W),gt!=null&&jt.push(cl(k,gt,J))),me)break;k=k.return}0<jt.length&&(Y=new et(Y,Ot,null,a,at),vt.push({event:Y,listeners:jt}))}}if((n&7)===0){t:{if(et=t==="mouseover"||t==="pointerover",Y=t==="mouseout"||t==="pointerout",et&&a!==hf&&(Ot=a.relatedTarget||a.fromElement)&&(Pe(Ot)||Ot[ne]))break t;(Y||et)&&(Ot=at.window===at?at:(et=at.ownerDocument)?et.defaultView||et.parentWindow:window,Y?(et=a.relatedTarget||a.toElement,Y=j,et=et?Pe(et):null,et!==null&&(me=c(et),jt=et.tag,et!==me||jt!==5&&jt!==27&&jt!==6)&&(et=null)):(Y=null,et=j),Y!==et&&(jt=Hm,gt="onMouseLeave",W="onMouseEnter",k="mouse",(t==="pointerout"||t==="pointerover")&&(jt=Vm,gt="onPointerLeave",W="onPointerEnter",k="pointer"),me=Y==null?Ot:vn(Y),J=et==null?Ot:vn(et),Ot=new jt(gt,k+"leave",Y,a,at),Ot.target=me,Ot.relatedTarget=J,gt=null,Pe(at)===j&&(jt=new jt(W,k+"enter",et,a,at),jt.target=J,jt.relatedTarget=me,gt=jt),me=gt,jt=Y&&et?z(Y,et,_M):null,Y!==null&&B_(vt,Ot,Y,jt,!1),et!==null&&me!==null&&B_(vt,me,et,jt,!0)))}t:{if(Y=j?vn(j):window,et=Y.nodeName&&Y.nodeName.toLowerCase(),et==="select"||et==="input"&&Y.type==="file")var Xt=Km;else if(jm(Y))if(Qm)Xt=yy;else{Xt=xy;var Ae=vy}else et=Y.nodeName,!et||et.toLowerCase()!=="input"||Y.type!=="checkbox"&&Y.type!=="radio"?j&&ff(j.elementType)&&(Xt=Km):Xt=Sy;if(Xt&&(Xt=Xt(t,j))){Zm(vt,Xt,a,at);break t}Ae&&Ae(t,Y,j)}switch(Ae=j?vn(j):window,t){case"focusin":(jm(Ae)||Ae.contentEditable==="true")&&(ms=Ae,Af=j,Fo=null);break;case"focusout":Fo=Af=ms=null;break;case"mousedown":Rf=!0;break;case"contextmenu":case"mouseup":case"dragend":Rf=!1,rg(vt,a,at);break;case"selectionchange":if(Ey)break;case"keydown":case"keyup":rg(vt,a,at)}var $t;if(yf)t:{switch(t){case"compositionstart":var se="onCompositionStart";break t;case"compositionend":se="onCompositionEnd";break t;case"compositionupdate":se="onCompositionUpdate";break t}se=void 0}else ps?Ym(t,a)&&(se="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(se="onCompositionStart");se&&(km&&a.locale!=="ko"&&(ps||se!=="onCompositionStart"?se==="onCompositionEnd"&&ps&&($t=Bm()):(Pa=at,gf="value"in Pa?Pa.value:Pa.textContent,ps=!0)),Ae=ic(j,se),0<Ae.length&&(se=new Gm(se,t,null,a,at),vt.push({event:se,listeners:Ae}),$t?se.data=$t:($t=Wm(a),$t!==null&&(se.data=$t)))),($t=dy?py(t,a):my(t,a))&&(se=ic(j,"onBeforeInput"),0<se.length&&(Ae=new Gm("onBeforeInput","beforeinput",null,a,at),vt.push({event:Ae,listeners:se}),Ae.data=$t)),dM(vt,t,j,a,at)}P_(vt,n)})}function cl(t,n,a){return{instance:t,listener:n,currentTarget:a}}function ic(t,n){for(var a=n+"Capture",s=[];t!==null;){var u=t,f=u.stateNode;if(u=u.tag,u!==5&&u!==26&&u!==27||f===null||(u=Uo(t,a),u!=null&&s.unshift(cl(t,u,f)),u=Uo(t,n),u!=null&&s.push(cl(t,u,f))),t.tag===3)return s;t=t.return}return[]}function _M(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function B_(t,n,a,s,u){for(var f=n._reactName,v=[];a!==null&&a!==s;){var E=a,B=E.alternate,j=E.stateNode;if(E=E.tag,B!==null&&B===s)break;E!==5&&E!==26&&E!==27||j===null||(B=j,u?(j=Uo(a,f),j!=null&&v.unshift(cl(a,j,B))):u||(j=Uo(a,f),j!=null&&v.push(cl(a,j,B)))),a=a.return}v.length!==0&&t.push({event:n,listeners:v})}var vM=/\r\n?/g,xM=/\u0000|\uFFFD/g;function F_(t){return(typeof t=="string"?t:""+t).replace(vM,`
`).replace(xM,"")}function H_(t,n){return n=F_(n),F_(t)===n}function Ve(t,n,a,s,u,f){switch(a){case"children":if(typeof s=="string")n==="body"||n==="textarea"&&s===""||fs(t,s);else if(typeof s=="number"||typeof s=="bigint")n!=="body"&&fs(t,""+s);else return;break;case"className":Kl(t,"class",s);break;case"tabIndex":Kl(t,"tabindex",s);break;case"dir":case"role":case"viewBox":case"width":case"height":Kl(t,a,s);break;case"style":zm(t,s,f);return;case"data":if(n!=="object"){Kl(t,"data",s);break}case"src":case"href":if(s===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(s==null||typeof s=="function"||typeof s=="symbol"||typeof s=="boolean"){t.removeAttribute(a);break}s=Ql(s),t.setAttribute(a,s);break;case"action":case"formAction":if(typeof s=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof f=="function"&&(a==="formAction"?(n!=="input"&&Ve(t,n,"name",u.name,u,null),Ve(t,n,"formEncType",u.formEncType,u,null),Ve(t,n,"formMethod",u.formMethod,u,null),Ve(t,n,"formTarget",u.formTarget,u,null)):(Ve(t,n,"encType",u.encType,u,null),Ve(t,n,"method",u.method,u,null),Ve(t,n,"target",u.target,u,null)));if(s==null||typeof s=="symbol"||typeof s=="boolean"){t.removeAttribute(a);break}s=Ql(s),t.setAttribute(a,s);break;case"onClick":s!=null&&(t.onclick=qi);return;case"onScroll":s!=null&&Ee("scroll",t);return;case"onScrollEnd":s!=null&&Ee("scrollend",t);return;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(r(61));if(a=s.__html,a!=null){if(u.children!=null)throw Error(r(60));(f!=null?f.__html:void 0)!==a&&(t.innerHTML=a)}}break;case"multiple":t.multiple=s&&typeof s!="function"&&typeof s!="symbol";break;case"muted":t.muted=s&&typeof s!="function"&&typeof s!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(s==null||typeof s=="function"||typeof s=="boolean"||typeof s=="symbol"){t.removeAttribute("xlink:href");break}a=Ql(s),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":s!=null&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,s):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":s&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":s===!0?t.setAttribute(a,""):s!==!1&&s!=null&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,s):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":s!=null&&typeof s!="function"&&typeof s!="symbol"&&!isNaN(s)&&1<=s?t.setAttribute(a,s):t.removeAttribute(a);break;case"rowSpan":case"start":s==null||typeof s=="function"||typeof s=="symbol"||isNaN(s)?t.removeAttribute(a):t.setAttribute(a,s);break;case"popover":Ee("beforetoggle",t),Ee("toggle",t),Zl(t,"popover",s);break;case"xlinkActuate":fa(t,"http://www.w3.org/1999/xlink","xlink:actuate",s);break;case"xlinkArcrole":fa(t,"http://www.w3.org/1999/xlink","xlink:arcrole",s);break;case"xlinkRole":fa(t,"http://www.w3.org/1999/xlink","xlink:role",s);break;case"xlinkShow":fa(t,"http://www.w3.org/1999/xlink","xlink:show",s);break;case"xlinkTitle":fa(t,"http://www.w3.org/1999/xlink","xlink:title",s);break;case"xlinkType":fa(t,"http://www.w3.org/1999/xlink","xlink:type",s);break;case"xmlBase":fa(t,"http://www.w3.org/XML/1998/namespace","xml:base",s);break;case"xmlLang":fa(t,"http://www.w3.org/XML/1998/namespace","xml:lang",s);break;case"xmlSpace":fa(t,"http://www.w3.org/XML/1998/namespace","xml:space",s);break;case"is":Zl(t,"is",s);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=BS.get(a)||a,Zl(t,a,s);else return}Le=!0}function ud(t,n,a,s,u,f){switch(a){case"style":zm(t,s,f);return;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(r(61));if(a=s.__html,a!=null){if(u.children!=null)throw Error(r(60));(f!=null?f.__html:void 0)!==a&&(t.innerHTML=a)}}break;case"children":if(typeof s=="string")fs(t,s);else if(typeof s=="number"||typeof s=="bigint")fs(t,""+s);else return;break;case"onScroll":s!=null&&Ee("scroll",t);return;case"onScrollEnd":s!=null&&Ee("scrollend",t);return;case"onClick":s!=null&&(t.onclick=qi);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Gn.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(u=a.endsWith("Capture"),f=a.slice(2,u?a.length-7:void 0),n=t[Wt]||null,n=n!=null?n[a]:null,typeof n=="function"&&t.removeEventListener(f,n,u),typeof s=="function")){typeof n!="function"&&n!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(f,s,u);break t}Le=!0,a in t?t[a]=s:s===!0?t.setAttribute(a,""):Zl(t,a,s)}return}Le=!0}function Un(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Ee("error",t),Ee("load",t);var s=!1,u=!1,f;for(f in a)if(a.hasOwnProperty(f)){var v=a[f];if(v!=null)switch(f){case"src":s=!0;break;case"srcSet":u=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:Ve(t,n,f,v,a,null)}}u&&Ve(t,n,"srcSet",a.srcSet,a,null),s&&Ve(t,n,"src",a.src,a,null);return;case"input":Ee("invalid",t);var E=f=v=u=null,B=null,j=null;for(s in a)if(a.hasOwnProperty(s)){var at=a[s];if(at!=null)switch(s){case"name":u=at;break;case"type":v=at;break;case"checked":B=at;break;case"defaultChecked":j=at;break;case"value":f=at;break;case"defaultValue":E=at;break;case"children":case"dangerouslySetInnerHTML":if(at!=null)throw Error(r(137,n));break;default:Ve(t,n,s,at,a,null)}}Um(t,f,E,B,j,v,u,!1);return;case"select":Ee("invalid",t),s=v=f=null;for(u in a)if(a.hasOwnProperty(u)&&(E=a[u],E!=null))switch(u){case"value":f=E;break;case"defaultValue":v=E;break;case"multiple":s=E;default:Ve(t,n,u,E,a,null)}n=f,a=v,t.multiple=!!s,n!=null?cs(t,!!s,n,!1):a!=null&&cs(t,!!s,a,!0);return;case"textarea":Ee("invalid",t),f=u=s=null;for(v in a)if(a.hasOwnProperty(v)&&(E=a[v],E!=null))switch(v){case"value":s=E;break;case"defaultValue":u=E;break;case"children":f=E;break;case"dangerouslySetInnerHTML":if(E!=null)throw Error(r(91));break;default:Ve(t,n,v,E,a,null)}Lm(t,s,u,f);return;case"option":for(B in a)if(a.hasOwnProperty(B)&&(s=a[B],s!=null))switch(B){case"selected":t.selected=s&&typeof s!="function"&&typeof s!="symbol";break;default:Ve(t,n,B,s,a,null)}return;case"dialog":Ee("beforetoggle",t),Ee("toggle",t),Ee("cancel",t),Ee("close",t);break;case"iframe":case"object":Ee("load",t);break;case"video":case"audio":for(s=0;s<ul.length;s++)Ee(ul[s],t);break;case"image":Ee("error",t),Ee("load",t);break;case"details":Ee("toggle",t);break;case"embed":case"source":case"link":Ee("error",t),Ee("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(j in a)if(a.hasOwnProperty(j)&&(s=a[j],s!=null))switch(j){case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:Ve(t,n,j,s,a,null)}return;default:if(ff(n)){for(at in a)a.hasOwnProperty(at)&&(s=a[at],s!==void 0&&ud(t,n,at,s,a,void 0));return}}for(E in a)a.hasOwnProperty(E)&&(s=a[E],s!=null&&Ve(t,n,E,s,a,null))}var SM={};function yM(t,n,a,s){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var u=null,f=null,v=null,E=null,B=null,j=null,at=null;for(et in a){var vt=a[et];if(a.hasOwnProperty(et)&&vt!=null)switch(et){case"checked":break;case"value":break;case"defaultValue":B=vt;default:s.hasOwnProperty(et)||Ve(t,n,et,null,s,vt)}}for(var Y in s){var et=s[Y];if(vt=a[Y],s.hasOwnProperty(Y)&&(et!=null||vt!=null))switch(Y){case"type":et!==vt&&(Le=!0),f=et;break;case"name":et!==vt&&(Le=!0),u=et;break;case"checked":et!==vt&&(Le=!0),j=et;break;case"defaultChecked":et!==vt&&(Le=!0),at=et;break;case"value":et!==vt&&(Le=!0),v=et;break;case"defaultValue":et!==vt&&(Le=!0),E=et;break;case"children":case"dangerouslySetInnerHTML":if(et!=null)throw Error(r(137,n));break;default:et!==vt&&Ve(t,n,Y,et,s,vt)}}uf(t,v,E,B,j,at,f,u);return;case"select":et=v=E=Y=null;for(f in a)if(B=a[f],a.hasOwnProperty(f)&&B!=null)switch(f){case"value":break;case"multiple":et=B;default:s.hasOwnProperty(f)||Ve(t,n,f,null,s,B)}for(u in s)if(f=s[u],B=a[u],s.hasOwnProperty(u)&&(f!=null||B!=null))switch(u){case"value":f!==B&&(Le=!0),Y=f;break;case"defaultValue":f!==B&&(Le=!0),E=f;break;case"multiple":f!==B&&(Le=!0),v=f;default:f!==B&&Ve(t,n,u,f,s,B)}n=E,a=v,s=et,Y!=null?cs(t,!!a,Y,!1):!!s!=!!a&&(n!=null?cs(t,!!a,n,!0):cs(t,!!a,a?[]:"",!1));return;case"textarea":et=Y=null;for(E in a)if(u=a[E],a.hasOwnProperty(E)&&u!=null&&!s.hasOwnProperty(E))switch(E){case"value":break;case"children":break;default:Ve(t,n,E,null,s,u)}for(v in s)if(u=s[v],f=a[v],s.hasOwnProperty(v)&&(u!=null||f!=null))switch(v){case"value":u!==f&&(Le=!0),Y=u;break;case"defaultValue":u!==f&&(Le=!0),et=u;break;case"children":break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(r(91));break;default:u!==f&&Ve(t,n,v,u,s,f)}Nm(t,Y,et);return;case"option":for(var Ot in a)if(Y=a[Ot],a.hasOwnProperty(Ot)&&Y!=null&&!s.hasOwnProperty(Ot))switch(Ot){case"selected":t.selected=!1;break;default:Ve(t,n,Ot,null,s,Y)}for(B in s)if(Y=s[B],et=a[B],s.hasOwnProperty(B)&&Y!==et&&(Y!=null||et!=null))switch(B){case"selected":Y!==et&&(Le=!0),t.selected=Y&&typeof Y!="function"&&typeof Y!="symbol";break;default:Ve(t,n,B,Y,s,et)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var jt in a)Y=a[jt],a.hasOwnProperty(jt)&&Y!=null&&!s.hasOwnProperty(jt)&&Ve(t,n,jt,null,s,Y);for(j in s)if(Y=s[j],et=a[j],s.hasOwnProperty(j)&&Y!==et&&(Y!=null||et!=null))switch(j){case"children":case"dangerouslySetInnerHTML":if(Y!=null)throw Error(r(137,n));break;default:Ve(t,n,j,Y,s,et)}return;default:if(ff(n)){for(var me in a)Y=a[me],a.hasOwnProperty(me)&&Y!==void 0&&!s.hasOwnProperty(me)&&ud(t,n,me,void 0,s,Y);for(at in s)Y=s[at],et=a[at],!s.hasOwnProperty(at)||Y===et||Y===void 0&&et===void 0||ud(t,n,at,Y,s,et);return}}for(var W in a)Y=a[W],a.hasOwnProperty(W)&&Y!=null&&!s.hasOwnProperty(W)&&Ve(t,n,W,null,s,Y);for(vt in s)Y=s[vt],et=a[vt],!s.hasOwnProperty(vt)||Y===et||Y==null&&et==null||Ve(t,n,vt,Y,s,et)}function G_(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function MM(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),s=0;s<a.length;s++){var u=a[s],f=u.transferSize,v=u.initiatorType,E=u.duration;if(f&&E&&G_(v)){for(v=0,E=u.responseEnd,s+=1;s<a.length;s++){var B=a[s],j=B.startTime;if(j>E)break;var at=B.transferSize,vt=B.initiatorType;at&&G_(vt)&&(B=B.responseEnd,v+=at*(B<E?1:(E-j)/(B-j)))}if(--s,n+=8*(f+v)/(u.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var cd=null,fd=null;function fl(t){return t.nodeType===9?t:t.ownerDocument}function V_(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function k_(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function X_(t,n,a,s){return a=fl(a).createElement(t),a[Nt]=s,a[Wt]=n,Un(a,t,n),Ne(a),a}function hd(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var dd=null;function EM(){var t=window.event;return t&&t.type==="popstate"?t===dd?!1:(dd=t,!0):(dd=null,!1)}var pd=typeof setTimeout=="function"?setTimeout:void 0,TM=typeof clearTimeout=="function"?clearTimeout:void 0,q_=typeof Promise=="function"?Promise:void 0,Y_=typeof requestAnimationFrame=="function"?requestAnimationFrame:pd,bM=typeof queueMicrotask=="function"?queueMicrotask:typeof q_<"u"?function(t){return q_.resolve(null).then(t).catch(AM)}:pd;function AM(t){setTimeout(function(){throw t})}function nr(t){return t==="head"}function W_(t,n){var a=n,s=0;do{var u=a.nextSibling;if(t.removeChild(a),u&&u.nodeType===8)if(a=u.data,a==="/$"||a==="/&"){if(s===0){t.removeChild(u),js(n);return}s--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")s++;else if(a==="html")Md(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,Md(a);for(var f=a.firstChild;f;){var v=f.nextSibling,E=f.nodeName;f[ze]||E==="SCRIPT"||E==="STYLE"||E==="LINK"&&f.rel.toLowerCase()==="stylesheet"||a.removeChild(f),f=v}}else a==="body"&&Md(t.ownerDocument.body);a=u}while(a);js(n)}function j_(t,n){var a=t;t=0;do{var s=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),s&&s.nodeType===8)if(a=s.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=s}while(a)}function Z_(t,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,t.style.viewTransitionName=n,a!=null&&(t.style.viewTransitionClass=a),a=getComputedStyle(t),a.display==="inline"){if(n=t.getClientRects(),n.length===1)var s=1;else for(var u=s=0;u<n.length;u++){var f=n[u];0<f.width&&0<f.height&&s++}s===1&&(t=t.style,t.display=n.length===1?"inline-block":"block",t.marginTop="-"+a.paddingTop,t.marginBottom="-"+a.paddingBottom)}}function K_(t,n){t=t.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;t.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,t.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),t.display==="inline-block"&&(n==null?t.display=t.margin="":(a=n.display,t.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?t.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],t.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],t.marginBottom=n==null||typeof n=="boolean"?"":n)))}function RM(t,n,a){return a=a.ownerDocument.defaultView,{rect:t,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=a.innerHeight&&t.left<=a.innerWidth}}function md(t){var n=t.getBoundingClientRect(),a=getComputedStyle(t);return RM(n,a,t)}function CM(t){return t.documentElement.clientHeight}function wM(t){this.addEventListener("load",t),this.addEventListener("error",t)}function DM(t,n,a,s,u,f,v,E,B){var j=n.nodeType===9?n:n.ownerDocument;try{var at=j.startViewTransition({update:function(){var Y=j.defaultView,et=Y.navigation&&Y.navigation.transition,Ot=j.fonts.status;s();var jt=[];if(Ot==="loaded"&&(CM(j),j.fonts.status==="loading"&&jt.push(j.fonts.ready)),Ot=jt.length,t!==null)for(var me=t.suspenseyImages,W=0,k=0;k<me.length;k++){var J=me[k];if(!J.complete){var gt=J.getBoundingClientRect();if(0<gt.bottom&&0<gt.right&&gt.top<Y.innerHeight&&gt.left<Y.innerWidth){if(W+=_v(J),W>sc){jt.length=Ot;break}J=new Promise(wM.bind(J)),jt.push(J)}}}if(0<jt.length)return Y=Promise.race([Promise.all(jt),new Promise(function(Xt){return setTimeout(Xt,500)})]).then(u,u),(et?Promise.allSettled([et.finished,Y]):Y).then(f,f);if(u(),et)return et.finished.then(f,f);f()},types:a});j.__reactViewTransition=at;var vt=[];return at.ready.then(function(){for(var Y=j.documentElement.getAnimations({subtree:!0}),et=0;et<Y.length;et++){var Ot=Y[et],jt=Ot.effect,me=jt.pseudoElement;if(me!=null&&me.startsWith("::view-transition")){vt.push(Ot),Ot=jt.getKeyframes();for(var W=me=void 0,k=!0,J=0;J<Ot.length;J++){var gt=Ot[J],Xt=gt.width;if(me===void 0)me=Xt;else if(me!==Xt){k=!1;break}if(Xt=gt.height,W===void 0)W=Xt;else if(W!==Xt){k=!1;break}delete gt.width,delete gt.height,gt.transform==="none"&&delete gt.transform}k&&me!==void 0&&W!==void 0&&(jt.setKeyframes(Ot),k=getComputedStyle(jt.target,jt.pseudoElement),k.width!==me||k.height!==W)&&(k=Ot[0],k.width=me,k.height=W,k=Ot[Ot.length-1],k.width=me,k.height=W,jt.setKeyframes(Ot))}}v()},function(Y){j.__reactViewTransition===at&&(j.__reactViewTransition=null);try{if(typeof Y=="object"&&Y!==null)switch(Y.name){case"InvalidStateError":(Y.message==="View transition was skipped because document visibility state is hidden."||Y.message==="Skipping view transition because document visibility state has become hidden."||Y.message==="Skipping view transition because viewport size changed."||Y.message==="Transition was aborted because of invalid state")&&(Y=null)}Y!==null&&B(Y)}finally{s(),u(),v()}}),at.finished.finally(function(){for(var Y=0;Y<vt.length;Y++)vt[Y].cancel();j.__reactViewTransition===at&&(j.__reactViewTransition=null),E()}),at}catch{return s(),u(),v(),null}}function Xr(t,n){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+n+")"}Xr.prototype.animate=function(t,n){return n=typeof n=="number"?{duration:n}:N({},n),n.pseudoElement=this._selector,this._scope.animate(t,n)},Xr.prototype.getAnimations=function(){for(var t=this._scope,n=this._selector,a=t.getAnimations({subtree:!0}),s=[],u=0;u<a.length;u++){var f=a[u].effect;f!==null&&f.target===t&&f.pseudoElement===n&&s.push(a[u])}return s},Xr.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Q_(t){return{name:t,group:new Xr("group",t),imagePair:new Xr("image-pair",t),old:new Xr("old",t),new:new Xr("new",t)}}function ci(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}ci.prototype.addEventListener=function(t,n,a){var s=null,u=null;if(!(a!=null&&typeof a!="boolean"&&(s=a.signal||null,s!==null&&s.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var f=this._eventListeners;if($_(f,t,n,a)===-1){var v=this,E=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(E=function(B){v.removeEventListener(t,n,a),typeof n=="function"?n.call(this,B):n.handleEvent(B)}),s!==null&&(u=v.removeEventListener.bind(v,t,n,a),s.addEventListener("abort",u,{once:!0}),u=s.removeEventListener.bind(s,"abort",u)),s=Vs(a),f.push({type:t,listener:n,optionsOrUseCapture:a,attachedListener:E,cleanup:u}),g(this._fragmentFiber.child,!1,UM,t,E,s)}this._eventListeners=f}};function UM(t,n,a,s){return M(t).addEventListener(n,a,s),!1}ci.prototype.removeEventListener=function(t,n,a){var s=this._eventListeners;if(s!==null&&(n=$_(s,t,n,a),n!==-1)){var u=s[n];a=u.attachedListener;var f=u.cleanup;u=Vs(u.optionsOrUseCapture),g(this._fragmentFiber.child,!1,NM,t,a,u),s.splice(n,1),f!==null&&f()}};function NM(t,n,a,s){return M(t).removeEventListener(n,a,s),!1}function Vs(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function J_(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function $_(t,n,a,s){if(t.length===0)return-1;s=J_(s);for(var u=0;u<t.length;u++){var f=t[u];if(f.type===n&&f.listener===a&&J_(f.optionsOrUseCapture)===s)return u}return-1}ci.prototype.dispatchEvent=function(t){var n=x(this._fragmentFiber);if(n===null)return!0;n=M(n);var a=this._eventListeners;if(a!==null&&0<a.length||!t.bubbles){var s=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var u=0;u<a.length;u++){var f=a[u];s.addEventListener(f.type,f.attachedListener,Vs(f.optionsOrUseCapture))}if(n.appendChild(s),t=s.dispatchEvent(t),a)for(u=0;u<a.length;u++)f=a[u],s.removeEventListener(f.type,f.attachedListener,Vs(f.optionsOrUseCapture));return n.removeChild(s),t}return n.dispatchEvent(t)},ci.prototype.focus=function(t){g(this._fragmentFiber.child,!0,tv,t,void 0,void 0)};function tv(t,n){return t.tag===6?!1:(t=M(t),XM(t,n))}ci.prototype.focusLast=function(t){var n=[];g(this._fragmentFiber.child,!0,gd,n,void 0,void 0);for(var a=n.length-1;0<=a&&!tv(n[a],t);a--);};function gd(t,n){return n.push(t),!1}ci.prototype.blur=function(){var t=x(this._fragmentFiber);t!==null&&(t=M(t),t=fl(t).activeElement,t!==null&&g(this._fragmentFiber.child,!1,LM,t,void 0,void 0))};function LM(t,n){return t.tag===6?!1:(t=M(t),t===n||t.contains(n)?(n.blur(),!0):!1)}ci.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),g(this._fragmentFiber.child,!1,OM,t,void 0,void 0)};function OM(t,n){return t.tag===6||(t=M(t),n.observe(t)),!1}ci.prototype.unobserveUsing=function(t){var n=this._observers;if(n!==null&&n.has(t)){n.delete(t),g(this._fragmentFiber.child,!1,zM,t,void 0,void 0);for(var a=n=0;a<Pi.length;a++){var s=Pi[a];s.fragmentInstance===this&&s.observer===t?t.unobserve(s.instance):Pi[n++]=s}Pi.length=n}};function zM(t,n){return t.tag===6||(t=M(t),n.unobserve(t)),!1}var Pi=[],_d=!1;function PM(t,n,a){Pi.push({fragmentInstance:t,observer:n,instance:a}),_d||(_d=!0,qM(function(){_d=!1;var s=Pi;Pi=[];for(var u=0;u<s.length;u++){var f=s[u];f.observer.unobserve(f.instance)}}))}ci.prototype.getClientRects=function(){var t=[];return g(this._fragmentFiber.child,!1,IM,t,void 0,void 0),t};function IM(t,n){if(t.tag===6){t=t.stateNode;var a=t.ownerDocument.createRange();a.selectNodeContents(t),n.push.apply(n,a.getClientRects())}else t=M(t),n.push.apply(n,t.getClientRects());return!1}ci.prototype.getRootNode=function(t){var n=x(this._fragmentFiber);return n===null?this:M(n).getRootNode(t)},ci.prototype.compareDocumentPosition=function(t){var n=x(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];g(this._fragmentFiber.child,!1,gd,a,void 0,void 0);var s=M(n);if(a.length===0){if(a=s,y(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var u=s=a.compareDocumentPosition(t);return a===t?u=Node.DOCUMENT_POSITION_CONTAINS:s&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=T(n)[1],a===null?u=Node.DOCUMENT_POSITION_PRECEDING:(t=M(a).compareDocumentPosition(t),u=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),u|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=M(a[0]),u=M(a[a.length-1]);var f=y(this._fragmentFiber)?n.parentElement:s;if(f==null)return Node.DOCUMENT_POSITION_DISCONNECTED;s=f.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,f=f.compareDocumentPosition(u)&Node.DOCUMENT_POSITION_CONTAINED_BY;var v=n.compareDocumentPosition(t),E=u.compareDocumentPosition(t),B=v&Node.DOCUMENT_POSITION_CONTAINED_BY||E&Node.DOCUMENT_POSITION_CONTAINED_BY;return E=s&&f&&v&Node.DOCUMENT_POSITION_FOLLOWING&&E&Node.DOCUMENT_POSITION_PRECEDING,n=s&&n===t||f&&u===t||B||E?Node.DOCUMENT_POSITION_CONTAINED_BY:!s&&n===t||!f&&u===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:v,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||BM(n,this._fragmentFiber,a[0],a[a.length-1],t)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function BM(t,n,a,s,u){var f=Pe(u);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!f)t:{for(;f!==null;){if(f.tag===7&&(f===n||f.alternate===n)){a=!0;break t}f=f.return}a=!1}return a}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(f===null)return f=u.ownerDocument,u===f||u===f.documentElement||u===f.body;t:{for(f=n,n=x(n);f!==null;){if(!(f.tag!==5&&f.tag!==3&&f.tag!==27||f!==n&&f.alternate!==n)){f=!0;break t}f=f.return}f=!1}return f}return t&Node.DOCUMENT_POSITION_PRECEDING?((n=!!f)&&!(n=f===a)&&(n=z(a,f,F),n===null?n=!1:(g(n,!0,U,f,a),f=S,S=null,n=f!==null)),n):t&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!f)&&!(n=f===s)&&(n=z(s,f,F),n===null?n=!1:(g(n,!0,b,f,s),f=S,L=S=null,n=f!==null)),n):!1}function ev(t,n){var a=t.ownerDocument.createRange();a.selectNodeContents(t),t=a.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,n?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}ci.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(r(566));var n=[];g(this._fragmentFiber.child,!1,gd,n,void 0,void 0);var a=t!==!1;if(n.length===0){var s=T(this._fragmentFiber);if(s=a?s[1]||s[0]||x(this._fragmentFiber):s[0]||s[1],s===null)return;if(s.tag===6){t=M(s),ev(t,a);return}if(s=M(s),s.nodeType!==9){if(s.nodeType===11){a="host"in s?s.host:null,a!==null&&a.scrollIntoView(t);return}s.scrollIntoView(t)}}for(s=a?n.length-1:0;s!==(a?-1:n.length);){var u=n[s];u.tag===6?(u=M(u),ev(u,a)):M(u).scrollIntoView(t),s+=a?-1:1}};function FM(t,n){return t=M(t),nv(t,n),!1}function nv(t,n){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(n)}function iv(t,n){var a=n._eventListeners;if(a!==null)for(var s=0;s<a.length;s++){var u=a[s];t.addEventListener(u.type,u.attachedListener,Vs(u.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){for(var v=0,E=0;E<Pi.length;E++){var B=Pi[E];(B.fragmentInstance!==n||B.observer!==f||B.instance!==t)&&(Pi[v++]=B)}Pi.length=v,f.observe(t)}),nv(t,n))}function HM(t,n){var a=n._eventListeners;if(a!==null)for(var s=0;s<a.length;s++){var u=a[s];t.removeEventListener(u.type,u.attachedListener,Vs(u.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){typeof f.rootMargin=="string"?PM(n,f,t):f.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(n))}function vd(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":vd(a),ee(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function GM(t,n,a,s){for(;t.nodeType===1;){var u=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!s&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(s){if(!t[ze])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(f=t.getAttribute("rel"),f==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(f!==u.rel||t.getAttribute("href")!==(u.href==null||u.href===""?null:u.href)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin)||t.getAttribute("title")!==(u.title==null?null:u.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(f=t.getAttribute("src"),(f!==(u.src==null?null:u.src)||t.getAttribute("type")!==(u.type==null?null:u.type)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin))&&f&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var f=u.name==null?null:""+u.name;if(u.type==="hidden"&&t.getAttribute("name")===f)return t}else return t;if(t=Ei(t.nextSibling),t===null)break}return null}function VM(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=Ei(t.nextSibling),t===null))return null;return t}function av(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=Ei(t.nextSibling),t===null))return null;return t}function xd(t){return t.data==="$?"||t.data==="$~"}function Sd(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function kM(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var s=function(){n(),a.removeEventListener("DOMContentLoaded",s)};a.addEventListener("DOMContentLoaded",s),t._reactRetry=s}}function Ei(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var yd=null;function rv(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return Ei(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function sv(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function XM(t,n){function a(){s=!0}if(t.ownerDocument.activeElement===t)return!0;var s=!1;try{t.ownerDocument.addEventListener("focus",a,!0),(t.focus||HTMLElement.prototype.focus).call(t,n)}finally{t.ownerDocument.removeEventListener("focus",a,!0)}return s}function qM(t){Y_(function(){Y_(function(n){return t(n)})})}function ov(t,n,a){switch(n=fl(a),t){case"html":if(t=n.documentElement,!t)throw Error(r(452));return t;case"head":if(t=n.head,!t)throw Error(r(453));return t;case"body":if(t=n.body,!t)throw Error(r(454));return t;default:throw Error(r(451))}}function lv(t,n,a){for(var s in a){var u=a[s];a.hasOwnProperty(s)&&u!=null&&Ve(t,n,s,null,SM,u)}a.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===qi&&(t.onclick=null),ee(t)}function Md(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);ee(t)}var Ti=new Map,uv=new Set;function hl(t){if(typeof t.getRootNode=="function"){var n=t.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return t.nodeType===9?t:t.ownerDocument}var Ta=Tt.d;Tt.d={f:YM,r:WM,D:jM,C:ZM,L:KM,m:QM,X:$M,S:JM,M:tE};function YM(){var t=Ta.f(),n=Qu();return t||n}function WM(t){var n=xe(t);n!==null&&n.tag===5&&n.type==="form"?f0(n):Ta.r(t)}var ks=typeof document>"u"?null:document;function cv(t,n,a){var s=ks;if(s&&typeof n=="string"&&n){var u=gi(n);u='link[rel="'+t+'"][href="'+u+'"]',typeof a=="string"&&(u+='[crossorigin="'+a+'"]'),uv.has(u)||(uv.add(u),t={rel:t,crossOrigin:a,href:n},s.querySelector(u)===null&&(n=s.createElement("link"),Un(n,"link",t),Ne(n),s.head.appendChild(n)))}}function jM(t){Ta.D(t),cv("dns-prefetch",t,null)}function ZM(t,n){Ta.C(t,n),cv("preconnect",t,n)}function KM(t,n,a){Ta.L(t,n,a);var s=ks;if(s&&t&&n){var u='link[rel="preload"][as="'+gi(n)+'"]';n==="image"&&a&&a.imageSrcSet?(u+='[imagesrcset="'+gi(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(u+='[imagesizes="'+gi(a.imageSizes)+'"]')):u+='[href="'+gi(t)+'"]';var f=u;switch(n){case"style":f=Xs(t);break;case"script":f=qs(t)}if(!(Ti.has(f)||(t=N({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),Ti.set(f,t),s.querySelector(u)!==null||n==="style"&&s.querySelector(dl(f))||n==="script"&&s.querySelector(pl(f))))){var v=s.createElement("link");Un(v,"link",t),n==="style"&&(v[Ue]=!0,v.onload=v.onerror=function(){za(v)}),Ne(v),s.head.appendChild(v)}}}function QM(t,n){Ta.m(t,n);var a=ks;if(a&&t){var s=n&&typeof n.as=="string"?n.as:"script",u='link[rel="modulepreload"][as="'+gi(s)+'"][href="'+gi(t)+'"]',f=u;switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":f=qs(t)}if(!Ti.has(f)&&(t=N({rel:"modulepreload",href:t},n),Ti.set(f,t),a.querySelector(u)===null)){switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(pl(f)))return}s=a.createElement("link"),Un(s,"link",t),Ne(s),a.head.appendChild(s)}}}function JM(t,n,a){Ta.S(t,n,a);var s=ks;if(s&&t){var u=ni(s).hoistableStyles,f=Xs(t);n=n||"default";var v=u.get(f);if(!v){var E={loading:0,preload:null};if(v=s.querySelector(dl(f)))E.loading=5;else{t=N({rel:"stylesheet",href:t,"data-precedence":n},a),(a=Ti.get(f))&&Ed(t,a);var B=v=s.createElement("link");Ne(B),Un(B,"link",t),B._p=new Promise(function(j,at){B.onload=j,B.onerror=at}),B.addEventListener("load",function(){E.loading|=1}),B.addEventListener("error",function(){E.loading|=2}),E.loading|=4,ac(v,n,s)}v={type:"stylesheet",instance:v,count:1,state:E},u.set(f,v)}}}function $M(t,n){Ta.X(t,n);var a=ks;if(a&&t){var s=ni(a).hoistableScripts,u=qs(t),f=s.get(u);f||(f=a.querySelector(pl(u)),f||(t=N({src:t,async:!0},n),(n=Ti.get(u))&&Td(t,n),f=a.createElement("script"),Ne(f),Un(f,"link",t),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},s.set(u,f))}}function tE(t,n){Ta.M(t,n);var a=ks;if(a&&t){var s=ni(a).hoistableScripts,u=qs(t),f=s.get(u);f||(f=a.querySelector(pl(u)),f||(t=N({src:t,async:!0,type:"module"},n),(n=Ti.get(u))&&Td(t,n),f=a.createElement("script"),Ne(f),Un(f,"link",t),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},s.set(u,f))}}function fv(t,n,a,s){var u=(u=We.current)?hl(u):null;if(!u)throw Error(r(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=Xs(a.href),n=ni(u).hoistableStyles,s=n.get(a),s||(s={type:"style",instance:null,count:0,state:null},n.set(a,s)),s):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=Xs(a.href);var f=ni(u).hoistableStyles,v=f.get(t);if(v||(u=u.ownerDocument||u,v={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},f.set(t,v),(f=u.querySelector(dl(t)))?f._p||(v.instance=f,v.state.loading=5):(f=Ti.get(t),f||(f={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Ti.set(t,f)),eE(u,t,f,v.state))),n&&s===null)throw Error(r(528,""));return v}if(n&&s!==null)throw Error(r(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=qs(a),n=ni(u).hoistableScripts,s=n.get(a),s||(s={type:"script",instance:null,count:0,state:null},n.set(a,s)),s):{type:"void",instance:null,count:0,state:null};default:throw Error(r(444,t))}}function Xs(t){return'href="'+gi(t)+'"'}function dl(t){return'link[rel="stylesheet"]['+t+"]"}function hv(t){return N({},t,{"data-precedence":t.precedence,precedence:null})}function eE(t,n,a,s){if(n=t.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[Ue]!==!0){s.loading=1;return}}else n=t.createElement("link"),n[Ue]=!0,n.onload=n.onerror=za.bind(null,n),Un(n,"link",a),Ne(n),t.head.appendChild(n);s.preload=n,n.addEventListener("load",function(){return s.loading|=1}),n.addEventListener("error",function(){return s.loading|=2})}function qs(t){return'[src="'+gi(t)+'"]'}function pl(t){return"script[async]"+t}function dv(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var s=t.querySelector('style[data-href~="'+gi(a.href)+'"]');if(s)return n.instance=s,Ne(s),s;var u=N({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return s=(t.ownerDocument||t).createElement("style"),Ne(s),Un(s,"style",u),ac(s,a.precedence,t),n.instance=s;case"stylesheet":u=Xs(a.href);var f=t.querySelector(dl(u));if(f)return n.state.loading|=4,n.instance=f,Ne(f),f;s=hv(a),(u=Ti.get(u))&&Ed(s,u),f=(t.ownerDocument||t).createElement("link"),Ne(f);var v=f;return v._p=new Promise(function(E,B){v.onload=E,v.onerror=B}),Un(f,"link",s),n.state.loading|=4,ac(f,a.precedence,t),n.instance=f;case"script":return f=qs(a.src),(u=t.querySelector(pl(f)))?(n.instance=u,Ne(u),u):(s=a,(u=Ti.get(f))&&(s=N({},a),Td(s,u)),t=t.ownerDocument||t,u=t.createElement("script"),Ne(u),Un(u,"link",s),t.head.appendChild(u),n.instance=u);case"void":return null;default:throw Error(r(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(s=n.instance,n.state.loading|=4,ac(s,a.precedence,t));return n.instance}function ac(t,n,a){for(var s=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),u=s.length?s[s.length-1]:null,f=u,v=0;v<s.length;v++){var E=s[v];if(E.dataset.precedence===n)f=E;else if(f!==u)break}f?f.parentNode.insertBefore(t,f.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function Ed(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function Td(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var rc=null;function pv(t,n,a){if(rc===null){var s=new Map,u=rc=new Map;u.set(a,s)}else u=rc,s=u.get(a),s||(s=new Map,u.set(a,s));if(s.has(t))return s;for(s.set(t,null),a=a.getElementsByTagName(t),u=0;u<a.length;u++){var f=a[u];if(!(f[ze]||f[Nt]||t==="link"&&f.getAttribute("rel")==="stylesheet")&&f.namespaceURI!=="http://www.w3.org/2000/svg"){var v=f.getAttribute(n)||"";v=t+v;var E=s.get(v);E?E.push(f):s.set(v,[f])}}return s}function bd(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function nE(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return t=n.disabled,typeof n.precedence=="string"&&t==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function mv(t,n){return t==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function gv(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function _v(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function vv(t,n){typeof n.decode=="function"&&(t.imgCount++,n.complete||(t.imgBytes+=_v(n),t.suspenseyImages.push(n)),t=rE.bind(t),n.decode().then(t,t))}function iE(t,n,a,s){if(a.type==="stylesheet"&&(typeof s.media!="string"||matchMedia(s.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var u=Xs(s.href),f=n.querySelector(dl(u));if(f){n=f._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=ml.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=f,Ne(f);return}f=n.ownerDocument||n,s=hv(s),(u=Ti.get(u))&&Ed(s,u),f=f.createElement("link"),Ne(f);var v=f;v._p=new Promise(function(E,B){v.onload=E,v.onerror=B}),Un(f,"link",s),a.instance=f}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=ml.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var sc=0;function aE(t,n){return t.stylesheets&&t.count===0&&lc(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var s=setTimeout(function(){if(t.stylesheets&&lc(t,t.stylesheets),t.unsuspend){var f=t.unsuspend;t.unsuspend=null,f()}},6e4+n);0<t.imgBytes&&sc===0&&(sc=62500*MM());var u=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&lc(t,t.stylesheets),t.unsuspend)){var f=t.unsuspend;t.unsuspend=null,f()}},(t.imgBytes>sc?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(s),clearTimeout(u)}}:null}function xv(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)lc(t,t.stylesheets);else if(t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}}}function ml(){this.count--,xv(this)}function rE(){this.imgCount--,xv(this)}var oc=null;function lc(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,oc=new Map,n.forEach(sE,t),oc=null,ml.call(t))}function sE(t,n){if(!(n.state.loading&4)){var a=oc.get(t);if(a)var s=a.get(null);else{a=new Map,oc.set(t,a);for(var u=t.querySelectorAll("link[data-precedence],style[data-precedence]"),f=0;f<u.length;f++){var v=u[f];(v.nodeName==="LINK"||v.getAttribute("media")!=="not all")&&(a.set(v.dataset.precedence,v),s=v)}s&&a.set(null,s)}u=n.instance,v=u.getAttribute("data-precedence"),f=a.get(v)||s,f===s&&a.set(null,u),a.set(v,u),this.count++,s=ml.bind(this),u.addEventListener("load",s),u.addEventListener("error",s),f?f.parentNode.insertBefore(u,f.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(u,t.firstChild)),n.state.loading|=4}}var Ys={$$typeof:pt,Provider:null,Consumer:null,_currentValue:G,_currentValue2:G,_threadCount:0};function oE(t,n,a,s,u,f,v,E,B){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Do(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Do(0),this.hiddenUpdates=Do(null),this.identifierPrefix=s,this.onUncaughtError=u,this.onCaughtError=f,this.onRecoverableError=v,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=B,this.transitionTypes=null,this.incompleteTransitions=new Map}function Sv(t,n,a,s,u,f,v,E,B,j,at,vt){return t=new oE(t,n,a,v,B,j,at,vt,E),n=1,f===!0&&(n|=24),f=jn(3,null,null,n),t.current=f,f.stateNode=t,n=Hf(),n.refCount++,t.pooledCache=n,n.refCount++,f.memoizedState={element:s,isDehydrated:a,cache:n},Xf(f),t}function yv(t){return t?(t=vs,t):vs}function Mv(t,n,a,s,u,f){u=yv(u),s.context===null?s.context=u:s.pendingContext=u,s=Xa(n),s.payload={element:a},f=f===void 0?null:f,f!==null&&(s.callback=f),a=qa(t,s,n),a!==null&&(Jn(a,t,n),Yo(a,t,n))}function Ev(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function Ad(t,n){Ev(t,n),(t=t.alternate)&&Ev(t,n)}function Tv(t){if(t.tag===13||t.tag===31){var n=Rr(t,67108864);n!==null&&Jn(n,t,67108864),Ad(t,67108864)}}function bv(t){if(t.tag===13||t.tag===31){var n=ui();n=ut(n);var a=Rr(t,n);a!==null&&Jn(a,t,n),Ad(t,n)}}var Ws=!0;function lE(t,n,a,s){var u=ht.T;ht.T=null;var f=Tt.p;try{Tt.p=2,Rd(t,n,a,s)}finally{Tt.p=f,ht.T=u}}function uE(t,n,a,s){var u=ht.T;ht.T=null;var f=Tt.p;try{Tt.p=8,Rd(t,n,a,s)}finally{Tt.p=f,ht.T=u}}function Rd(t,n,a,s){if(Ws){var u=Cd(s);if(u===null)ld(t,n,s,uc,a),Rv(t,s);else if(fE(u,t,n,a,s))s.stopPropagation();else if(Rv(t,s),n&4&&-1<cE.indexOf(t)){for(;u!==null;){var f=xe(u);if(f!==null)switch(f.tag){case 3:if(f=f.stateNode,f.current.memoizedState.isDehydrated){var v=mi(f.pendingLanes);if(v!==0){var E=f;for(E.pendingLanes|=2,E.entangledLanes|=2;v;){var B=1<<31-On(v);E.entanglements[1]|=B,v&=~B}ea(f),(Ie&6)===0&&(ju=X()+500,ll(0))}}break;case 31:case 13:E=Rr(f,2),E!==null&&Jn(E,f,2),Qu(),Ad(f,2)}if(f=Cd(s),f===null&&ld(t,n,s,uc,a),f===u)break;u=f}u!==null&&s.stopPropagation()}else ld(t,n,s,null,a)}}function Cd(t){return t=df(t),wd(t)}var uc=null;function wd(t){if(uc=null,t=Pe(t),t!==null){var n=c(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=h(n),t!==null)return t;t=null}else if(a===31){if(t=d(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return uc=t,null}function Av(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Rt()){case Lt:return 2;case qt:return 8;case Et:case St:return 32;case Zt:return 268435456;default:return 32}default:return 32}}var Dd=!1,ir=null,ar=null,rr=null,gl=new Map,_l=new Map,sr=[],cE="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Rv(t,n){switch(t){case"focusin":case"focusout":ir=null;break;case"dragenter":case"dragleave":ar=null;break;case"mouseover":case"mouseout":rr=null;break;case"pointerover":case"pointerout":gl.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":_l.delete(n.pointerId)}}function vl(t,n,a,s,u,f){return t===null||t.nativeEvent!==f?(t={blockedOn:n,domEventName:a,eventSystemFlags:s,nativeEvent:f,targetContainers:[u]},n!==null&&(n=xe(n),n!==null&&Tv(n)),t):(t.eventSystemFlags|=s,n=t.targetContainers,u!==null&&n.indexOf(u)===-1&&n.push(u),t)}function fE(t,n,a,s,u){switch(n){case"focusin":return ir=vl(ir,t,n,a,s,u),!0;case"dragenter":return ar=vl(ar,t,n,a,s,u),!0;case"mouseover":return rr=vl(rr,t,n,a,s,u),!0;case"pointerover":var f=u.pointerId;return gl.set(f,vl(gl.get(f)||null,t,n,a,s,u)),!0;case"gotpointercapture":return f=u.pointerId,_l.set(f,vl(_l.get(f)||null,t,n,a,s,u)),!0}return!1}function Cv(t){var n=Pe(t.target);if(n!==null){var a=c(n);if(a!==null){if(n=a.tag,n===13){if(n=h(a),n!==null){t.blockedOn=n,It(t.priority,function(){bv(a)});return}}else if(n===31){if(n=d(a),n!==null){t.blockedOn=n,It(t.priority,function(){bv(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function cc(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=Cd(t.nativeEvent);if(a===null){a=t.nativeEvent;var s=new a.constructor(a.type,a);hf=s,a.target.dispatchEvent(s),hf=null}else return n=xe(a),n!==null&&Tv(n),t.blockedOn=a,!1;n.shift()}return!0}function wv(t,n,a){cc(t)&&a.delete(n)}function hE(){Dd=!1,ir!==null&&cc(ir)&&(ir=null),ar!==null&&cc(ar)&&(ar=null),rr!==null&&cc(rr)&&(rr=null),gl.forEach(wv),_l.forEach(wv)}function fc(t,n){t.blockedOn===n&&(t.blockedOn=null,Dd||(Dd=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,hE)))}var hc=null;function Dv(t){hc!==t&&(hc=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){hc===t&&(hc=null);for(var n=0;n<t.length;n+=3){var a=t[n],s=t[n+1],u=t[n+2];if(typeof s!="function"){if(wd(s||a)===null)continue;break}var f=xe(a);f!==null&&(t.splice(n,3),n-=3,fh(f,{pending:!0,data:u,method:a.method,action:s},s,u))}}))}function js(t){function n(B){return fc(B,t)}ir!==null&&fc(ir,t),ar!==null&&fc(ar,t),rr!==null&&fc(rr,t),gl.forEach(n),_l.forEach(n);for(var a=0;a<sr.length;a++){var s=sr[a];s.blockedOn===t&&(s.blockedOn=null)}for(;0<sr.length&&(a=sr[0],a.blockedOn===null);)Cv(a),a.blockedOn===null&&sr.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(s=0;s<a.length;s+=3){var u=a[s],f=a[s+1],v=u[Wt]||null;if(typeof f=="function")v||Dv(a);else if(v){var E=null;if(f&&f.hasAttribute("formAction")){if(u=f,v=f[Wt]||null)E=v.formAction;else if(wd(u)!==null)continue}else E=v.action;typeof E=="function"?a[s+1]=E:(a.splice(s,3),s-=3),Dv(a)}}}function Uv(){function t(f){f.canIntercept&&f.info==="react-transition"&&f.intercept({handler:function(){return new Promise(function(v){return u=v})},focusReset:"manual",scroll:"manual"})}function n(){u!==null&&(u(),u=null),s||setTimeout(a,20)}function a(){if(!s&&!navigation.transition){var f=navigation.currentEntry;f&&f.url!=null&&navigation.navigate(f.url,{state:f.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var s=!1,u=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){s=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),u!==null&&(u(),u=null)}}}function Ud(t){this._internalRoot=t}dc.prototype.render=Ud.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(r(409));var a=n.current,s=ui();Mv(a,s,t,n,null,null)},dc.prototype.unmount=Ud.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;Mv(t.current,2,null,t,null,null),Qu(),n[ne]=null}};function dc(t){this._internalRoot=t}dc.prototype.unstable_scheduleHydration=function(t){if(t){var n=bt();t={blockedOn:null,target:t,priority:n};for(var a=0;a<sr.length&&n!==0&&n<sr[a].priority;a++);sr.splice(a,0,t),a===0&&Cv(t)}};var Nv=e.version;if(Nv!=="19.3.1")throw Error(r(527,Nv,"19.3.1"));Tt.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(r(188)):(t=Object.keys(t).join(","),Error(r(268,t)));return t=p(n),t=t!==null?_(t):null,t=t===null?null:t.stateNode,t};var dE={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:ht,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var pc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!pc.isDisabled&&pc.supportsFiber)try{Te=pc.inject(dE),nn=pc}catch{}}return Sl.createRoot=function(t,n){if(!l(t))throw Error(r(299));var a=!1,s="",u=y0,f=M0,v=E0;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onUncaughtError!==void 0&&(u=n.onUncaughtError),n.onCaughtError!==void 0&&(f=n.onCaughtError),n.onRecoverableError!==void 0&&(v=n.onRecoverableError)),n=Sv(t,1,!1,null,null,a,s,null,u,f,v,Uv),t[ne]=n.current,od(t),new Ud(n)},Sl.hydrateRoot=function(t,n,a){if(!l(t))throw Error(r(299));var s=!1,u="",f=y0,v=M0,E=E0,B=null;return a!=null&&(a.unstable_strictMode===!0&&(s=!0),a.identifierPrefix!==void 0&&(u=a.identifierPrefix),a.onUncaughtError!==void 0&&(f=a.onUncaughtError),a.onCaughtError!==void 0&&(v=a.onCaughtError),a.onRecoverableError!==void 0&&(E=a.onRecoverableError),a.formState!==void 0&&(B=a.formState)),n=Sv(t,1,!0,n,a??null,s,u,B,f,v,E,Uv),n.context=yv(null),a=n.current,s=ui(),s=ut(s),u=Xa(s),u.callback=null,qa(a,u,s),a=s,n.current.lanes=a,Tr(n,a),ea(n),t[ne]=n.current,od(t),new dc(n)},Sl.version="19.3.1",Sl}var Vv;function EE(){if(Vv)return Od.exports;Vv=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),Od.exports=ME(),Od.exports}var TE=EE();const Ce=26,bE=5.5,jx=-13,go=5.8,Bd=go*3,AE=10,Nl=["Forest","Freight yard","Snow pass","Neon city"];function Zx(o){const e=Math.floor(Math.max(0,o)/AE);return{level:e,theme:e%Nl.length,name:Nl[e%Nl.length]}}function RE(o,e){const i=go+Math.max(0,o-jx)*.017+e*.045;return i<=Bd?i:Bd+go*Math.log1p((i-Bd)/go)}function CE(o){const e=o/go;return{label:(Math.floor(e*10+1e-9)/10).toFixed(1)+"×",progress:100*(e-Math.floor(e))}}const Kx=(o,e,i)=>Math.max(e,Math.min(i,o)),mc=o=>(o=Kx(o,0,1),o*o*(3-2*o));function Ii(o,e,i=0){let r=(o^Math.imul(e+101,2654435761)^Math.imul(i+1,2246822507))>>>0;return r=Math.imul(r^r>>>16,2146121005),r=Math.imul(r^r>>>15,2221713035),((r^r>>>16)>>>0)/4294967296}function Ln(o,e){if(e<0)return null;const i=Zx(e),r=e%5,l=Ii(o,e,4);if(r<3){const p=["enter","straight","exit"][r],_=e===0||Ii(o,e,1)<.5?-1:1,g=e===0||r===2?0:Math.min(2,Math.floor(Ii(o,e,2)*(i.level===0?2:3)));return{index:e,stage:i,traffic:p,shape:0,mirror:1,fork:r===0?3:0,check:r===0?16:r===1?13:8,peak:r===0?9:0,merge:r===2?18:26,end:r===2?24.6:26,safe:-_,hazard:_,risk:0,cargo:0,cars:g,ratio:.6+Ii(o,e,7)*.65}}const c=e===3||l<.25,h=!c&&l<.4,d=Ii(o,e,1)<.5?-1:1,m=Math.floor(Ii(o,e,5)*4);return{index:e,stage:i,traffic:null,shape:m,mirror:Ii(o,e,6)<.5?-1:1,fork:[4,3.1,5.6,4.7][m],check:[14,13.2,15.6,14.9][m],peak:[10,8.8,11.5,10.4][m],merge:[17,18.4,19.1,18][m],end:24.6,safe:h?0:d,hazard:c||h?0:-d,risk:c?-d:0,cargo:h?Ii(o,e,3)<.5?1:-1:0,cars:0,ratio:.75+Ii(o,e,7)*.3,cycle:4.2-i.theme*.35+Ii(o,e,7)*.7,offset:Ii(o,e,8)}}function ti(o,e,i=null){if(!i||!e)return 0;if(i.traffic){const d=i.traffic==="enter"?mc((o-i.fork)/(i.peak-i.fork)):i.traffic==="exit"?1-mc((o-i.merge)/(i.end-i.merge)):1;return e*3.65*d}if(o<=i.fork||o>=i.end)return 0;const r=o<i.peak?mc((o-i.fork)/(i.peak-i.fork)):o<i.merge?1:1-mc((o-i.merge)/(i.end-i.merge)),l=i.shape===1?e===i.mirror?3.9:6.7:i.shape===2?4.65:i.shape===3?6.1:bE,c=i.shape===2?i.mirror*2.15*Math.sin(Math.PI*(o-i.fork)/(i.end-i.fork))*r:0;return e*l*r+c}function Qc(o,e){const i=((e/o.cycle+o.offset)%1+1)%1,r=3.75*Math.cos(i*Math.PI*2);return{phase:i,position:r,blocked:Math.abs(r)<=1.9}}function Fd(o=1){return{seed:o>>>0,d:jx,time:0,speed:go,score:0,cleared:0,risky:0,cargo:0,nearMiss:0,stage:0,dead:!1,reason:"",switches:0,selection:-1,lane:-1,target:0,locks:{},lastPass:-1,lastLock:-1,lastSwitchD:-1e9,events:[]}}function wE(o){return o.dead?!1:(o.selection*=-1,o.switches++,o.lastSwitchD=o.d,o.events.push({type:"switch",index:o.target,side:o.selection}),!0)}function sa(o,e=o.d){const i=Math.floor(e/Ce);if(i<0)return 0;const r=Ln(o.seed,i),l=r.traffic?o.lane:o.locks[i]??o.selection;return ti(e-i*Ce,l,r)}function Ll(o,e,i){const r=Math.floor(e/Ce);return r<0?0:ti(e-r*Ce,i,Ln(o.seed,r))}function Pl(o,e){if(!(e!=null&&e.hazard))return null;const i=e.index*Ce+e.check,r=i+(i-o.d)*e.ratio,l=r+3.2*e.cars+1.4,c=e.traffic?(e.index-e.index%5)*Ce+8:e.index*Ce+e.fork+1.6,h=e.traffic?(e.index-e.index%5+2)*Ce+19:e.index*Ce+e.merge+2.8;return{id:e.index,side:e.hazard,d:r,tail:l,cars:e.cars,ratio:e.ratio,active:r-1.4>=c&&l<=h,anchor:i}}function kv(o){const e=Math.floor(o.d/Ce),i=Ln(o.seed,e);if(i!=null&&i.traffic){for(let l=e;l<=e+2;l++){const c=Ln(o.seed,l);if(!c.traffic)break;const h=Pl(o,c);if(h&&h.tail>=o.d-4.8&&l>o.lastPass)return{part:c,traffic:!0,side:o.selection,kind:c.hazard===o.selection?"blocked":"clear"}}return{part:Ln(o.seed,e),traffic:!0,side:o.selection,kind:"clear"}}const r=Ln(o.seed,o.target);return{part:r,traffic:!!r.traffic,side:o.selection,kind:r.risk===o.selection?"timed":r.hazard===o.selection?"blocked":"clear"}}function Hd(o,e,i){o.dead=!0,o.reason=i,o.events.push({type:"crash",index:e,reason:i})}function Xv(o,e,i=!1,r=!1){if(o.lastPass>=e.index)return;o.lastPass=e.index,o.cleared++;const l=i?3:r||e.cargo&&o.locks[e.index]===e.cargo?2:0;o.score+=1+l,i?o.risky++:r?o.nearMiss++:l&&o.cargo++,o.events.push({type:"clear",score:o.score,bonus:l,timed:i,near:r,index:e.index})}function DE(o,e){const i=o.d,r=i+o.speed*e,l=o.time,c=Math.max(7,o.speed*.38)*e;o.lane+=Kx(o.selection-o.lane,-c,c);for(let p=Math.max(0,Math.floor(i/Ce));p<=Math.floor(r/Ce);p++){const _=Ln(o.seed,p),g=p*Ce+_.fork;_.traffic?o.target=p:i<=g&&r>=g&&o.lastLock<p&&(o.locks[p]=o.selection,o.lastLock=p,o.target=p+1,o.events.push({type:"lock",index:p,side:o.selection}),delete o.locks[p-3])}o.d=r,o.time=l+e;const h=Math.floor(o.d/Ce),d=Ln(o.seed,h);d&&!d.traffic&&o.lastLock<h&&(o.target=h);for(let p=Math.max(0,h-1);p<=h+1;p++){const _=Ln(o.seed,p),g=Pl(o,_);if(g&&g.active&&o.d+1.45>=g.d-1.45&&o.d-4.65<=g.tail){const x=sa(o),y=sa(o,o.d-3.3),T=Ll(o,g.d,g.side);if(_.traffic?Math.abs(x-T)<1.55||Math.abs(y-T)<1.55:(o.locks[p]??o.selection)===g.side&&o.d>=p*Ce+_.peak-1&&o.d<=p*Ce+_.merge+1){Hd(o,p,"Oncoming train");return}}}for(let p=Math.max(0,h-1);p<=h;p++){const _=Ln(o.seed,p);if(p<=o.lastPass)continue;const g=p*Ce+_.check,x=Pl(o,_);if(_.traffic){if(x&&o.d-4.65>x.tail){const y=o.lastSwitchD>=g-8&&o.lastSwitchD<=g;Xv(o,_,!1,y)}}else if(i<g&&o.d>=g){const y=o.locks[p]??o.selection,T=_.risk===y;if(T&&Qc(_,l+(g-i)/o.speed).blocked){Hd(o,p,"Crossing train");return}if(_.hazard===y){Hd(o,p,"Oncoming train");return}Xv(o,_,T)}}const m=Zx(h);m.level!==o.stage&&(o.stage=m.level,o.events.push({type:"stage",...m}))}function UE(o,e){if(o.dead||!Number.isFinite(e)||e<=0)return o;o.speed=RE(o.d,o.cleared);let i=Math.min(e,.1);const r=Math.min(.012,.45/(o.speed*2.3));for(;i>1e-8&&!o.dead;){const l=Math.min(i,r);DE(o,l),i-=l}return o}function Qx(o){const e=o.getContext("2d");let i=1,r=1,l=1;const c=()=>{i=o.clientWidth,r=o.clientHeight,l=Math.min(devicePixelRatio||1,2),o.width=i*l,o.height=r*l},h=new ResizeObserver(c);h.observe(o),c();const d=["#74916b","#aaa18c","#cedfe2","#53617d"];function m(p,_,g){e.setTransform(l,0,0,l,0,0),e.fillStyle=d[p.stage%4],e.fillRect(0,0,i,r);const x=Math.min(i/22,r/55),y=i/2,T=r*.7,D=(U,b)=>[y+U*x,T-(b-p.d)*x],M=Math.floor(p.d/Ce);function S(U,b,F){e.strokeStyle=b,e.lineWidth=F,e.beginPath(),U.forEach(([z,N],P)=>P?e.lineTo(z,N):e.moveTo(z,N)),e.stroke()}function L(U,b,F,z,N){const[P,R]=D(U,b);e.fillStyle=N,e.fillRect(P-F*x/2,R-z*x/2,F*x,z*x)}for(let U=M-1;U<=M+3;U++){const b=Ln(p.seed,U),F=b?[[0,0,b.fork],[1,b.fork,b.end],[-1,b.fork,b.end],[0,b.end,Ce]].filter(([,N,P])=>P>N):[[0,0,Ce]];for(const[N,P,R]of F){const C=[];for(let I=P;I<=R+.01;I+=.25)C.push(D(ti(I,N,b),U*Ce+I));S(C,"#655f4e",x*2.35);for(const I of[-.66,.66])S(C.map(([nt,st])=>[nt+I*x,st]),"#dbe1d9",x*.13);(b!=null&&b.traffic&&N===p.selection||b&&U===p.target&&N===p.selection)&&S(C,"#f9d477",x*.2)}const z=Pl(p,b);if(z!=null&&z.active)for(let N=0;N<=z.cars;N++){const P=z.d+N*3.2,R=Ll(p,P,z.side);L(R,P,1.6,2.8,N?"#a47555":"#c64d42"),L(R,P-.85,1.1,.48,"#7b9198"),N||(L(R-.48,P-1.1,.28,.24,"#fff4b8"),L(R+.48,P-1.1,.28,.24,"#fff4b8"))}if(b!=null&&b.risk){const N=U*Ce+b.check;L(ti(b.check,b.risk,b)+Qc(b,p.time).position,N,2.8,1.45,"#dc8a4a")}if(b!=null&&b.cargo&&p.lastPass<U&&L(ti(b.check,b.cargo,b),U*Ce+b.check,.9,.9,"#ffe179"),b&&!b.traffic)for(const N of[-1,1]){const P=U*Ce+b.peak,R=ti(b.peak,N,b)+N*1.4;L(R,P,.55,.55,b.hazard===N?"#ff6654":b.risk===N?"#eac16c":"#91f4a5")}}L(sa(p,p.d-3.3),p.d-3.3,1.5,2.55,"#b78a52"),L(sa(p),p.d,1.65,2.8,"#e7ae47"),L(sa(p),p.d-.4,1.1,.75,"#4d7885")}return{draw:m,reset(){},burst(){},dispose(){h.disconnect()}}}function NE(o=!0){let e=o,i=null;function r(){if(e)try{i??(i=new(window.AudioContext||window.webkitAudioContext)),i.state==="suspended"&&i.resume().catch(()=>{})}catch{}}function l(h,d="sine",m=.065){if(!(!e||!i||i.state!=="running"))for(const[p,_,g]of h){const x=i.createOscillator(),y=i.createGain(),T=i.currentTime+_;x.type=d,x.frequency.setValueAtTime(p,T),y.gain.setValueAtTime(1e-4,T),y.gain.exponentialRampToValueAtTime(m,T+.012),y.gain.exponentialRampToValueAtTime(1e-4,T+g),x.connect(y),y.connect(i.destination),x.start(T),x.stop(T+g+.02)}}function c(h){h==="horn"&&l([[180,0,.16],[240,.04,.16],[180,.24,.18]],"triangle",.055),h==="switch"&&l([[420,0,.055],[570,.035,.055]],"triangle",.042),h==="clear"&&l([[630,0,.1],[820,.075,.11]],"sine",.052),h==="stage"&&l([[392,0,.15],[523,.1,.13],[659,.2,.14],[784,.3,.25]],"triangle",.055),h==="risk"&&l([[440,0,.07],[660,.055,.09],[880,.13,.17]],"triangle",.06),h==="record"&&l([[523,0,.1],[659,.1,.12],[784,.2,.22]],"triangle"),h==="crash"&&l([[150,0,.22],[87,.07,.24]],"triangle",.1)}return{unlock:r,play:c,setEnabled(h){e=h},dispose(){i&&i.state!=="closed"&&i.close().catch(()=>{})}}}const gc=(o,e)=>{try{return localStorage.getItem(o)??e}catch{return e}},_c=(o,e)=>{try{localStorage.setItem(o,String(e))}catch{}},LE=(o,e,i)=>Math.max(e,Math.min(o,i)),OE={mode:"ready",score:0,best:0,stage:1,stageName:"Forest",pace:"1.0×",progress:0,nextSide:"LEFT",traffic:!0,kind:"clear",sound:!0,tutorial:!1,riskHint:!1,feedback:"",record:!1,reason:"",risky:0};function zE(o,e,{rendererFactory:i=Qx}={}){let r=Math.max(0,Number(gc("switchyard-traffic-best",0))||0),l=gc("switchyard-sound","on")!=="off",c=gc("switchyard-traffic-learned","no")==="yes",h=gc("switchyard-timing-learned","no")==="yes",d=-1,m=Fd(1),p="ready",_=0,g=0,x=!1,y=0,T=0,D=1,M="",S=0,L=0,U=!1;const b=i(o),F=NE(l),z=ot=>F.play(ot);function N(){if(U)return;const{part:ot,side:wt,kind:Ft,traffic:ie}=kv(m),H=(wt<0?"LEFT":"RIGHT")+(Ft==="timed"?" · TIMED +4":Ft==="blocked"?" · TRAIN AHEAD":ot.cargo===wt?" · CARGO +2":" · CLEAR"),V=CE(m.speed);e({mode:p,score:m.score,best:r,stage:m.stage+1,stageName:Nl[m.stage%Nl.length],pace:V.label,progress:V.progress,nextSide:H,kind:Ft,traffic:ie,sound:l,tutorial:p==="running"&&!c,riskHint:p==="running"&&!!ot.risk&&c&&!h,feedback:M,record:x,reason:m.reason,risky:m.risky})}function P(ot){p=ot,N()}function R(ot){M=ot,y=g+1.35}function C(){F.unlock(),m=Fd(D++),b.reset(),x=!1,d=-1,y=0,M="",_=performance.now(),P("running"),z("switch")}function I(){m=Fd(D),b.reset(),M="",y=0,P("ready")}function nt(){F.unlock(),p==="ready"?C():p==="running"?(wE(m),c||(c=!0,_c("switchyard-traffic-learned","yes")),N()):p==="over"&&g-T>.28&&C()}function st(){p==="running"?(M="",P("paused")):p==="paused"&&(F.unlock(),_=performance.now(),P("running"))}function dt(){l=!l,_c("switchyard-sound",l?"on":"off"),F.setEnabled(l),l&&(F.unlock(),z("switch")),N()}function pt(ot,wt){b.burst(sa(m),m.d,ot,wt,g)}function q(){for(const ot of m.events){if(ot.type==="switch"&&z("switch"),ot.type==="lock"&&Ln(m.seed,ot.index).risk&&!h&&(h=!0,_c("switchyard-timing-learned","yes")),ot.type==="clear"){pt(ot.timed?20:10,ot.bonus?"cargo":"clear");const wt=m.score>r;wt&&(r=m.score,_c("switchyard-traffic-best",r)),ot.near?(R("+3 · NEAR MISS!"),z("risk")):ot.timed?(R("+4 · TIMED CROSSING"),z("risk")):ot.bonus?(R("+3 · BONUS CARGO"),z("clear")):wt&&!x?(R("NEW BEST!"),z("record")):z("clear"),wt&&(x=!0)}ot.type==="stage"&&(R("STAGE "+(ot.level+1)+" · "+ot.name.toUpperCase()),pt(22,"cargo"),z("stage")),ot.type==="crash"&&(z("crash"),pt(26,"crash"),p="crashing",T=g+.48)}m.events.length=0,N()}function rt(ot){if(U)return;g=ot/1e3;const wt=_?LE((ot-_)/1e3,0,.07):0;if(_=ot,p==="running"){UE(m,wt);const Ft=kv(m);Ft.kind==="blocked"&&Ft.part.index!==d&&Ft.part.index*26+Ft.part.check-m.d<19&&(d=Ft.part.index,z("horn")),m.events.length&&q(),g>=S&&(N(),S=g+.16)}p==="crashing"&&g>=T&&(T=g,P("over")),y&&g>y&&(M="",y=0,N()),b.draw(m,p,g,p==="paused"?0:wt),L=requestAnimationFrame(rt)}function Z(ot){var wt,Ft,ie;if(!(ot.repeat||((wt=ot.target)==null?void 0:wt.id)==="sound"||(ie=(Ft=ot.target)==null?void 0:Ft.classList)!=null&&ie.contains("camera-button")))if(["Space","ArrowLeft","ArrowRight"].includes(ot.code)){if(ot.preventDefault(),p==="paused"){st();return}if(p==="running"&&ot.code!=="Space"){const H=ot.code==="ArrowLeft"?-1:1;m.selection!==H&&nt()}else nt()}else(ot.code==="Escape"||ot.code==="KeyP")&&(ot.preventDefault(),st())}function tt(){document.hidden&&p==="running"&&st()}return document.addEventListener("keydown",Z),document.addEventListener("visibilitychange",tt),N(),L=requestAnimationFrame(rt),{start:C,menu:I,action:nt,pause:st,toggleSound:dt,dispose(){U=!0,cancelAnimationFrame(L),document.removeEventListener("keydown",Z),document.removeEventListener("visibilitychange",tt),b.dispose(),F.dispose()}}}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const um="179",PE=0,qv=1,IE=2,Jx=1,BE=2,Da=3,vr=0,ei=1,Ua=2,gr=0,_o=1,Yv=2,Wv=3,jv=4,FE=5,$r=100,HE=101,GE=102,VE=103,kE=104,XE=200,qE=201,YE=202,WE=203,yp=204,Mp=205,jE=206,ZE=207,KE=208,QE=209,JE=210,$E=211,t1=212,e1=213,n1=214,Ep=0,Tp=1,bp=2,So=3,Ap=4,Rp=5,Cp=6,wp=7,$x=0,i1=1,a1=2,_r=0,r1=1,s1=2,o1=3,tS=4,l1=5,u1=6,c1=7,eS=300,yo=301,Mo=302,Dp=303,Up=304,nf=306,Np=1e3,es=1001,Lp=1002,di=1003,f1=1004,vc=1005,ia=1006,Gd=1007,ns=1008,oa=1009,nS=1010,iS=1011,Il=1012,cm=1013,rs=1014,aa=1015,kl=1016,fm=1017,hm=1018,Bl=1020,aS=35902,rS=1021,sS=1022,Vi=1023,Fl=1026,Hl=1027,dm=1028,pm=1029,oS=1030,mm=1031,gm=1033,Xc=33776,qc=33777,Yc=33778,Wc=33779,Op=35840,zp=35841,Pp=35842,Ip=35843,Bp=36196,Fp=37492,Hp=37496,Gp=37808,Vp=37809,kp=37810,Xp=37811,qp=37812,Yp=37813,Wp=37814,jp=37815,Zp=37816,Kp=37817,Qp=37818,Jp=37819,$p=37820,tm=37821,jc=36492,em=36494,nm=36495,lS=36283,im=36284,am=36285,rm=36286,h1=3200,d1=3201,uS=0,p1=1,mr="",$n="srgb",Eo="srgb-linear",Jc="linear",Ye="srgb",Zs=7680,Zv=519,m1=512,g1=513,_1=514,cS=515,v1=516,x1=517,S1=518,y1=519,sm=35044,Kv="300 es",ra=2e3,$c=2001;class bo{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(i)===-1&&r[e].push(i)}hasEventListener(e,i){const r=this._listeners;return r===void 0?!1:r[e]!==void 0&&r[e].indexOf(i)!==-1}removeEventListener(e,i){const r=this._listeners;if(r===void 0)return;const l=r[e];if(l!==void 0){const c=l.indexOf(i);c!==-1&&l.splice(c,1)}}dispatchEvent(e){const i=this._listeners;if(i===void 0)return;const r=i[e.type];if(r!==void 0){e.target=this;const l=r.slice(0);for(let c=0,h=l.length;c<h;c++)l[c].call(this,e);e.target=null}}}const In=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Qv=1234567;const Ol=Math.PI/180,Gl=180/Math.PI;function Na(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(In[o&255]+In[o>>8&255]+In[o>>16&255]+In[o>>24&255]+"-"+In[e&255]+In[e>>8&255]+"-"+In[e>>16&15|64]+In[e>>24&255]+"-"+In[i&63|128]+In[i>>8&255]+"-"+In[i>>16&255]+In[i>>24&255]+In[r&255]+In[r>>8&255]+In[r>>16&255]+In[r>>24&255]).toLowerCase()}function Re(o,e,i){return Math.max(e,Math.min(i,o))}function _m(o,e){return(o%e+e)%e}function M1(o,e,i,r,l){return r+(o-e)*(l-r)/(i-e)}function E1(o,e,i){return o!==e?(i-o)/(e-o):0}function zl(o,e,i){return(1-i)*o+i*e}function T1(o,e,i,r){return zl(o,e,1-Math.exp(-i*r))}function b1(o,e=1){return e-Math.abs(_m(o,e*2)-e)}function A1(o,e,i){return o<=e?0:o>=i?1:(o=(o-e)/(i-e),o*o*(3-2*o))}function R1(o,e,i){return o<=e?0:o>=i?1:(o=(o-e)/(i-e),o*o*o*(o*(o*6-15)+10))}function C1(o,e){return o+Math.floor(Math.random()*(e-o+1))}function w1(o,e){return o+Math.random()*(e-o)}function D1(o){return o*(.5-Math.random())}function U1(o){o!==void 0&&(Qv=o);let e=Qv+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function N1(o){return o*Ol}function L1(o){return o*Gl}function O1(o){return(o&o-1)===0&&o!==0}function z1(o){return Math.pow(2,Math.ceil(Math.log(o)/Math.LN2))}function P1(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function I1(o,e,i,r,l){const c=Math.cos,h=Math.sin,d=c(i/2),m=h(i/2),p=c((e+r)/2),_=h((e+r)/2),g=c((e-r)/2),x=h((e-r)/2),y=c((r-e)/2),T=h((r-e)/2);switch(l){case"XYX":o.set(d*_,m*g,m*x,d*p);break;case"YZY":o.set(m*x,d*_,m*g,d*p);break;case"ZXZ":o.set(m*g,m*x,d*_,d*p);break;case"XZX":o.set(d*_,m*T,m*y,d*p);break;case"YXY":o.set(m*y,d*_,m*T,d*p);break;case"ZYZ":o.set(m*T,m*y,d*_,d*p);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+l)}}function Gi(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function ke(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}const B1={DEG2RAD:Ol,RAD2DEG:Gl,generateUUID:Na,clamp:Re,euclideanModulo:_m,mapLinear:M1,inverseLerp:E1,lerp:zl,damp:T1,pingpong:b1,smoothstep:A1,smootherstep:R1,randInt:C1,randFloat:w1,randFloatSpread:D1,seededRandom:U1,degToRad:N1,radToDeg:L1,isPowerOfTwo:O1,ceilPowerOfTwo:z1,floorPowerOfTwo:P1,setQuaternionFromProperEuler:I1,normalize:ke,denormalize:Gi};class de{constructor(e=0,i=0){de.prototype.isVector2=!0,this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,r=this.y,l=e.elements;return this.x=l[0]*i+l[3]*r+l[6],this.y=l[1]*i+l[4]*r+l[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=Re(this.x,e.x,i.x),this.y=Re(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=Re(this.x,e,i),this.y=Re(this.y,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Re(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(e)/i;return Math.acos(Re(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,r=this.y-e.y;return i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const r=Math.cos(i),l=Math.sin(i),c=this.x-e.x,h=this.y-e.y;return this.x=c*r-h*l+e.x,this.y=c*l+h*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Xl{constructor(e=0,i=0,r=0,l=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=r,this._w=l}static slerpFlat(e,i,r,l,c,h,d){let m=r[l+0],p=r[l+1],_=r[l+2],g=r[l+3];const x=c[h+0],y=c[h+1],T=c[h+2],D=c[h+3];if(d===0){e[i+0]=m,e[i+1]=p,e[i+2]=_,e[i+3]=g;return}if(d===1){e[i+0]=x,e[i+1]=y,e[i+2]=T,e[i+3]=D;return}if(g!==D||m!==x||p!==y||_!==T){let M=1-d;const S=m*x+p*y+_*T+g*D,L=S>=0?1:-1,U=1-S*S;if(U>Number.EPSILON){const F=Math.sqrt(U),z=Math.atan2(F,S*L);M=Math.sin(M*z)/F,d=Math.sin(d*z)/F}const b=d*L;if(m=m*M+x*b,p=p*M+y*b,_=_*M+T*b,g=g*M+D*b,M===1-d){const F=1/Math.sqrt(m*m+p*p+_*_+g*g);m*=F,p*=F,_*=F,g*=F}}e[i]=m,e[i+1]=p,e[i+2]=_,e[i+3]=g}static multiplyQuaternionsFlat(e,i,r,l,c,h){const d=r[l],m=r[l+1],p=r[l+2],_=r[l+3],g=c[h],x=c[h+1],y=c[h+2],T=c[h+3];return e[i]=d*T+_*g+m*y-p*x,e[i+1]=m*T+_*x+p*g-d*y,e[i+2]=p*T+_*y+d*x-m*g,e[i+3]=_*T-d*g-m*x-p*y,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,r,l){return this._x=e,this._y=i,this._z=r,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const r=e._x,l=e._y,c=e._z,h=e._order,d=Math.cos,m=Math.sin,p=d(r/2),_=d(l/2),g=d(c/2),x=m(r/2),y=m(l/2),T=m(c/2);switch(h){case"XYZ":this._x=x*_*g+p*y*T,this._y=p*y*g-x*_*T,this._z=p*_*T+x*y*g,this._w=p*_*g-x*y*T;break;case"YXZ":this._x=x*_*g+p*y*T,this._y=p*y*g-x*_*T,this._z=p*_*T-x*y*g,this._w=p*_*g+x*y*T;break;case"ZXY":this._x=x*_*g-p*y*T,this._y=p*y*g+x*_*T,this._z=p*_*T+x*y*g,this._w=p*_*g-x*y*T;break;case"ZYX":this._x=x*_*g-p*y*T,this._y=p*y*g+x*_*T,this._z=p*_*T-x*y*g,this._w=p*_*g+x*y*T;break;case"YZX":this._x=x*_*g+p*y*T,this._y=p*y*g+x*_*T,this._z=p*_*T-x*y*g,this._w=p*_*g-x*y*T;break;case"XZY":this._x=x*_*g-p*y*T,this._y=p*y*g-x*_*T,this._z=p*_*T+x*y*g,this._w=p*_*g+x*y*T;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+h)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const r=i/2,l=Math.sin(r);return this._x=e.x*l,this._y=e.y*l,this._z=e.z*l,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,r=i[0],l=i[4],c=i[8],h=i[1],d=i[5],m=i[9],p=i[2],_=i[6],g=i[10],x=r+d+g;if(x>0){const y=.5/Math.sqrt(x+1);this._w=.25/y,this._x=(_-m)*y,this._y=(c-p)*y,this._z=(h-l)*y}else if(r>d&&r>g){const y=2*Math.sqrt(1+r-d-g);this._w=(_-m)/y,this._x=.25*y,this._y=(l+h)/y,this._z=(c+p)/y}else if(d>g){const y=2*Math.sqrt(1+d-r-g);this._w=(c-p)/y,this._x=(l+h)/y,this._y=.25*y,this._z=(m+_)/y}else{const y=2*Math.sqrt(1+g-r-d);this._w=(h-l)/y,this._x=(c+p)/y,this._y=(m+_)/y,this._z=.25*y}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let r=e.dot(i)+1;return r<1e-8?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Re(this.dot(e),-1,1)))}rotateTowards(e,i){const r=this.angleTo(e);if(r===0)return this;const l=Math.min(1,i/r);return this.slerp(e,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const r=e._x,l=e._y,c=e._z,h=e._w,d=i._x,m=i._y,p=i._z,_=i._w;return this._x=r*_+h*d+l*p-c*m,this._y=l*_+h*m+c*d-r*p,this._z=c*_+h*p+r*m-l*d,this._w=h*_-r*d-l*m-c*p,this._onChangeCallback(),this}slerp(e,i){if(i===0)return this;if(i===1)return this.copy(e);const r=this._x,l=this._y,c=this._z,h=this._w;let d=h*e._w+r*e._x+l*e._y+c*e._z;if(d<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,d=-d):this.copy(e),d>=1)return this._w=h,this._x=r,this._y=l,this._z=c,this;const m=1-d*d;if(m<=Number.EPSILON){const y=1-i;return this._w=y*h+i*this._w,this._x=y*r+i*this._x,this._y=y*l+i*this._y,this._z=y*c+i*this._z,this.normalize(),this}const p=Math.sqrt(m),_=Math.atan2(p,d),g=Math.sin((1-i)*_)/p,x=Math.sin(i*_)/p;return this._w=h*g+this._w*x,this._x=r*g+this._x*x,this._y=l*g+this._y*x,this._z=c*g+this._z*x,this._onChangeCallback(),this}slerpQuaternions(e,i,r){return this.copy(e).slerp(i,r)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),r=Math.random(),l=Math.sqrt(1-r),c=Math.sqrt(r);return this.set(l*Math.sin(e),l*Math.cos(e),c*Math.sin(i),c*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class ${constructor(e=0,i=0,r=0){$.prototype.isVector3=!0,this.x=e,this.y=i,this.z=r}set(e,i,r){return r===void 0&&(r=this.z),this.x=e,this.y=i,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(Jv.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(Jv.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,r=this.y,l=this.z,c=e.elements;return this.x=c[0]*i+c[3]*r+c[6]*l,this.y=c[1]*i+c[4]*r+c[7]*l,this.z=c[2]*i+c[5]*r+c[8]*l,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,r=this.y,l=this.z,c=e.elements,h=1/(c[3]*i+c[7]*r+c[11]*l+c[15]);return this.x=(c[0]*i+c[4]*r+c[8]*l+c[12])*h,this.y=(c[1]*i+c[5]*r+c[9]*l+c[13])*h,this.z=(c[2]*i+c[6]*r+c[10]*l+c[14])*h,this}applyQuaternion(e){const i=this.x,r=this.y,l=this.z,c=e.x,h=e.y,d=e.z,m=e.w,p=2*(h*l-d*r),_=2*(d*i-c*l),g=2*(c*r-h*i);return this.x=i+m*p+h*g-d*_,this.y=r+m*_+d*p-c*g,this.z=l+m*g+c*_-h*p,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,r=this.y,l=this.z,c=e.elements;return this.x=c[0]*i+c[4]*r+c[8]*l,this.y=c[1]*i+c[5]*r+c[9]*l,this.z=c[2]*i+c[6]*r+c[10]*l,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=Re(this.x,e.x,i.x),this.y=Re(this.y,e.y,i.y),this.z=Re(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=Re(this.x,e,i),this.y=Re(this.y,e,i),this.z=Re(this.z,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Re(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this.z=e.z+(i.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const r=e.x,l=e.y,c=e.z,h=i.x,d=i.y,m=i.z;return this.x=l*m-c*d,this.y=c*h-r*m,this.z=r*d-l*h,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const r=e.dot(this)/i;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return Vd.copy(this).projectOnVector(e),this.sub(Vd)}reflect(e){return this.sub(Vd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(e)/i;return Math.acos(Re(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,r=this.y-e.y,l=this.z-e.z;return i*i+r*r+l*l}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,r){const l=Math.sin(i)*e;return this.x=l*Math.sin(r),this.y=Math.cos(i)*e,this.z=l*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,r){return this.x=e*Math.sin(i),this.y=r,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),l=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=r,this.z=l,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,r=Math.sqrt(1-i*i);return this.x=r*Math.cos(e),this.y=i,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Vd=new $,Jv=new Xl;class ge{constructor(e,i,r,l,c,h,d,m,p){ge.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,r,l,c,h,d,m,p)}set(e,i,r,l,c,h,d,m,p){const _=this.elements;return _[0]=e,_[1]=l,_[2]=d,_[3]=i,_[4]=c,_[5]=m,_[6]=r,_[7]=h,_[8]=p,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,r=e.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],this}extractBasis(e,i,r){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const r=e.elements,l=i.elements,c=this.elements,h=r[0],d=r[3],m=r[6],p=r[1],_=r[4],g=r[7],x=r[2],y=r[5],T=r[8],D=l[0],M=l[3],S=l[6],L=l[1],U=l[4],b=l[7],F=l[2],z=l[5],N=l[8];return c[0]=h*D+d*L+m*F,c[3]=h*M+d*U+m*z,c[6]=h*S+d*b+m*N,c[1]=p*D+_*L+g*F,c[4]=p*M+_*U+g*z,c[7]=p*S+_*b+g*N,c[2]=x*D+y*L+T*F,c[5]=x*M+y*U+T*z,c[8]=x*S+y*b+T*N,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],r=e[1],l=e[2],c=e[3],h=e[4],d=e[5],m=e[6],p=e[7],_=e[8];return i*h*_-i*d*p-r*c*_+r*d*m+l*c*p-l*h*m}invert(){const e=this.elements,i=e[0],r=e[1],l=e[2],c=e[3],h=e[4],d=e[5],m=e[6],p=e[7],_=e[8],g=_*h-d*p,x=d*m-_*c,y=p*c-h*m,T=i*g+r*x+l*y;if(T===0)return this.set(0,0,0,0,0,0,0,0,0);const D=1/T;return e[0]=g*D,e[1]=(l*p-_*r)*D,e[2]=(d*r-l*h)*D,e[3]=x*D,e[4]=(_*i-l*m)*D,e[5]=(l*c-d*i)*D,e[6]=y*D,e[7]=(r*m-p*i)*D,e[8]=(h*i-r*c)*D,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,r,l,c,h,d){const m=Math.cos(c),p=Math.sin(c);return this.set(r*m,r*p,-r*(m*h+p*d)+h+e,-l*p,l*m,-l*(-p*h+m*d)+d+i,0,0,1),this}scale(e,i){return this.premultiply(kd.makeScale(e,i)),this}rotate(e){return this.premultiply(kd.makeRotation(-e)),this}translate(e,i){return this.premultiply(kd.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,-r,0,r,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,r=e.elements;for(let l=0;l<9;l++)if(i[l]!==r[l])return!1;return!0}fromArray(e,i=0){for(let r=0;r<9;r++)this.elements[r]=e[r+i];return this}toArray(e=[],i=0){const r=this.elements;return e[i]=r[0],e[i+1]=r[1],e[i+2]=r[2],e[i+3]=r[3],e[i+4]=r[4],e[i+5]=r[5],e[i+6]=r[6],e[i+7]=r[7],e[i+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const kd=new ge;function fS(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function tf(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function F1(){const o=tf("canvas");return o.style.display="block",o}const $v={};function vo(o){o in $v||($v[o]=!0,console.warn(o))}function H1(o,e,i){return new Promise(function(r,l){function c(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:l();break;case o.TIMEOUT_EXPIRED:setTimeout(c,i);break;default:r()}}setTimeout(c,i)})}const tx=new ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ex=new ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function G1(){const o={enabled:!0,workingColorSpace:Eo,spaces:{},convert:function(l,c,h){return this.enabled===!1||c===h||!c||!h||(this.spaces[c].transfer===Ye&&(l.r=La(l.r),l.g=La(l.g),l.b=La(l.b)),this.spaces[c].primaries!==this.spaces[h].primaries&&(l.applyMatrix3(this.spaces[c].toXYZ),l.applyMatrix3(this.spaces[h].fromXYZ)),this.spaces[h].transfer===Ye&&(l.r=xo(l.r),l.g=xo(l.g),l.b=xo(l.b))),l},workingToColorSpace:function(l,c){return this.convert(l,this.workingColorSpace,c)},colorSpaceToWorking:function(l,c){return this.convert(l,c,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===mr?Jc:this.spaces[l].transfer},getLuminanceCoefficients:function(l,c=this.workingColorSpace){return l.fromArray(this.spaces[c].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,c,h){return l.copy(this.spaces[c].toXYZ).multiply(this.spaces[h].fromXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(l,c){return vo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),o.workingToColorSpace(l,c)},toWorkingColorSpace:function(l,c){return vo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),o.colorSpaceToWorking(l,c)}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],r=[.3127,.329];return o.define({[Eo]:{primaries:e,whitePoint:r,transfer:Jc,toXYZ:tx,fromXYZ:ex,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:$n},outputColorSpaceConfig:{drawingBufferColorSpace:$n}},[$n]:{primaries:e,whitePoint:r,transfer:Ye,toXYZ:tx,fromXYZ:ex,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:$n}}}),o}const Oe=G1();function La(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function xo(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let Ks;class V1{static getDataURL(e,i="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let r;if(e instanceof HTMLCanvasElement)r=e;else{Ks===void 0&&(Ks=tf("canvas")),Ks.width=e.width,Ks.height=e.height;const l=Ks.getContext("2d");e instanceof ImageData?l.putImageData(e,0,0):l.drawImage(e,0,0,e.width,e.height),r=Ks}return r.toDataURL(i)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=tf("canvas");i.width=e.width,i.height=e.height;const r=i.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const l=r.getImageData(0,0,e.width,e.height),c=l.data;for(let h=0;h<c.length;h++)c[h]=La(c[h]/255)*255;return r.putImageData(l,0,0),i}else if(e.data){const i=e.data.slice(0);for(let r=0;r<i.length;r++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[r]=Math.floor(La(i[r]/255)*255):i[r]=La(i[r]);return{data:i,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let k1=0;class vm{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:k1++}),this.uuid=Na(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const i=this.data;return i instanceof HTMLVideoElement?e.set(i.videoWidth,i.videoHeight,0):i instanceof VideoFrame?e.set(i.displayHeight,i.displayWidth,0):i!==null?e.set(i.width,i.height,i.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},l=this.data;if(l!==null){let c;if(Array.isArray(l)){c=[];for(let h=0,d=l.length;h<d;h++)l[h].isDataTexture?c.push(Xd(l[h].image)):c.push(Xd(l[h]))}else c=Xd(l);r.url=c}return i||(e.images[this.uuid]=r),r}}function Xd(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?V1.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let X1=0;const qd=new $;class Hn extends bo{constructor(e=Hn.DEFAULT_IMAGE,i=Hn.DEFAULT_MAPPING,r=es,l=es,c=ia,h=ns,d=Vi,m=oa,p=Hn.DEFAULT_ANISOTROPY,_=mr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:X1++}),this.uuid=Na(),this.name="",this.source=new vm(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=l,this.magFilter=c,this.minFilter=h,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=m,this.offset=new de(0,0),this.repeat=new de(1,1),this.center=new de(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ge,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=_,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(qd).x}get height(){return this.source.getSize(qd).y}get depth(){return this.source.getSize(qd).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const i in e){const r=e[i];if(r===void 0){console.warn(`THREE.Texture.setValues(): parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){console.warn(`THREE.Texture.setValues(): property '${i}' does not exist.`);continue}l&&r&&l.isVector2&&r.isVector2||l&&r&&l.isVector3&&r.isVector3||l&&r&&l.isMatrix3&&r.isMatrix3?l.copy(r):this[i]=r}}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==eS)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Np:e.x=e.x-Math.floor(e.x);break;case es:e.x=e.x<0?0:1;break;case Lp:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Np:e.y=e.y-Math.floor(e.y);break;case es:e.y=e.y<0?0:1;break;case Lp:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Hn.DEFAULT_IMAGE=null;Hn.DEFAULT_MAPPING=eS;Hn.DEFAULT_ANISOTROPY=1;class ln{constructor(e=0,i=0,r=0,l=1){ln.prototype.isVector4=!0,this.x=e,this.y=i,this.z=r,this.w=l}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,r,l){return this.x=e,this.y=i,this.z=r,this.w=l,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,r=this.y,l=this.z,c=this.w,h=e.elements;return this.x=h[0]*i+h[4]*r+h[8]*l+h[12]*c,this.y=h[1]*i+h[5]*r+h[9]*l+h[13]*c,this.z=h[2]*i+h[6]*r+h[10]*l+h[14]*c,this.w=h[3]*i+h[7]*r+h[11]*l+h[15]*c,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,r,l,c;const m=e.elements,p=m[0],_=m[4],g=m[8],x=m[1],y=m[5],T=m[9],D=m[2],M=m[6],S=m[10];if(Math.abs(_-x)<.01&&Math.abs(g-D)<.01&&Math.abs(T-M)<.01){if(Math.abs(_+x)<.1&&Math.abs(g+D)<.1&&Math.abs(T+M)<.1&&Math.abs(p+y+S-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const U=(p+1)/2,b=(y+1)/2,F=(S+1)/2,z=(_+x)/4,N=(g+D)/4,P=(T+M)/4;return U>b&&U>F?U<.01?(r=0,l=.707106781,c=.707106781):(r=Math.sqrt(U),l=z/r,c=N/r):b>F?b<.01?(r=.707106781,l=0,c=.707106781):(l=Math.sqrt(b),r=z/l,c=P/l):F<.01?(r=.707106781,l=.707106781,c=0):(c=Math.sqrt(F),r=N/c,l=P/c),this.set(r,l,c,i),this}let L=Math.sqrt((M-T)*(M-T)+(g-D)*(g-D)+(x-_)*(x-_));return Math.abs(L)<.001&&(L=1),this.x=(M-T)/L,this.y=(g-D)/L,this.z=(x-_)/L,this.w=Math.acos((p+y+S-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=Re(this.x,e.x,i.x),this.y=Re(this.y,e.y,i.y),this.z=Re(this.z,e.z,i.z),this.w=Re(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=Re(this.x,e,i),this.y=Re(this.y,e,i),this.z=Re(this.z,e,i),this.w=Re(this.w,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Re(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this.z=e.z+(i.z-e.z)*r,this.w=e.w+(i.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class q1 extends bo{constructor(e=1,i=1,r={}){super(),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ia,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},r),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=r.depth,this.scissor=new ln(0,0,e,i),this.scissorTest=!1,this.viewport=new ln(0,0,e,i);const l={width:e,height:i,depth:r.depth},c=new Hn(l);this.textures=[];const h=r.count;for(let d=0;d<h;d++)this.textures[d]=c.clone(),this.textures[d].isRenderTargetTexture=!0,this.textures[d].renderTarget=this;this._setTextureOptions(r),this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples,this.multiview=r.multiview}_setTextureOptions(e={}){const i={minFilter:ia,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(i.mapping=e.mapping),e.wrapS!==void 0&&(i.wrapS=e.wrapS),e.wrapT!==void 0&&(i.wrapT=e.wrapT),e.wrapR!==void 0&&(i.wrapR=e.wrapR),e.magFilter!==void 0&&(i.magFilter=e.magFilter),e.minFilter!==void 0&&(i.minFilter=e.minFilter),e.format!==void 0&&(i.format=e.format),e.type!==void 0&&(i.type=e.type),e.anisotropy!==void 0&&(i.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(i.colorSpace=e.colorSpace),e.flipY!==void 0&&(i.flipY=e.flipY),e.generateMipmaps!==void 0&&(i.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(i.internalFormat=e.internalFormat);for(let r=0;r<this.textures.length;r++)this.textures[r].setValues(i)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,i,r=1){if(this.width!==e||this.height!==i||this.depth!==r){this.width=e,this.height=i,this.depth=r;for(let l=0,c=this.textures.length;l<c;l++)this.textures[l].image.width=e,this.textures[l].image.height=i,this.textures[l].image.depth=r,this.textures[l].isArrayTexture=this.textures[l].image.depth>1;this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++){this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const l=Object.assign({},e.textures[i].image);this.textures[i].source=new vm(l)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ss extends q1{constructor(e=1,i=1,r={}){super(e,i,r),this.isWebGLRenderTarget=!0}}class hS extends Hn{constructor(e=null,i=1,r=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:r,depth:l},this.magFilter=di,this.minFilter=di,this.wrapR=es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Y1 extends Hn{constructor(e=null,i=1,r=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:r,depth:l},this.magFilter=di,this.minFilter=di,this.wrapR=es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class os{constructor(e=new $(1/0,1/0,1/0),i=new $(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,r=e.length;i<r;i+=3)this.expandByPoint(Bi.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,r=e.count;i<r;i++)this.expandByPoint(Bi.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,r=e.length;i<r;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const r=Bi.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const c=r.getAttribute("position");if(i===!0&&c!==void 0&&e.isInstancedMesh!==!0)for(let h=0,d=c.count;h<d;h++)e.isMesh===!0?e.getVertexPosition(h,Bi):Bi.fromBufferAttribute(c,h),Bi.applyMatrix4(e.matrixWorld),this.expandByPoint(Bi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),xc.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),xc.copy(r.boundingBox)),xc.applyMatrix4(e.matrixWorld),this.union(xc)}const l=e.children;for(let c=0,h=l.length;c<h;c++)this.expandByObject(l[c],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Bi),Bi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,r;return e.normal.x>0?(i=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),i<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(yl),Sc.subVectors(this.max,yl),Qs.subVectors(e.a,yl),Js.subVectors(e.b,yl),$s.subVectors(e.c,yl),lr.subVectors(Js,Qs),ur.subVectors($s,Js),qr.subVectors(Qs,$s);let i=[0,-lr.z,lr.y,0,-ur.z,ur.y,0,-qr.z,qr.y,lr.z,0,-lr.x,ur.z,0,-ur.x,qr.z,0,-qr.x,-lr.y,lr.x,0,-ur.y,ur.x,0,-qr.y,qr.x,0];return!Yd(i,Qs,Js,$s,Sc)||(i=[1,0,0,0,1,0,0,0,1],!Yd(i,Qs,Js,$s,Sc))?!1:(yc.crossVectors(lr,ur),i=[yc.x,yc.y,yc.z],Yd(i,Qs,Js,$s,Sc))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Bi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Bi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ba[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ba[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ba[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ba[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ba[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ba[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ba[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ba[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ba),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const ba=[new $,new $,new $,new $,new $,new $,new $,new $],Bi=new $,xc=new os,Qs=new $,Js=new $,$s=new $,lr=new $,ur=new $,qr=new $,yl=new $,Sc=new $,yc=new $,Yr=new $;function Yd(o,e,i,r,l){for(let c=0,h=o.length-3;c<=h;c+=3){Yr.fromArray(o,c);const d=l.x*Math.abs(Yr.x)+l.y*Math.abs(Yr.y)+l.z*Math.abs(Yr.z),m=e.dot(Yr),p=i.dot(Yr),_=r.dot(Yr);if(Math.max(-Math.max(m,p,_),Math.min(m,p,_))>d)return!1}return!0}const W1=new os,Ml=new $,Wd=new $;class ql{constructor(e=new $,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const r=this.center;i!==void 0?r.copy(i):W1.setFromPoints(e).getCenter(r);let l=0;for(let c=0,h=e.length;c<h;c++)l=Math.max(l,r.distanceToSquared(e[c]));return this.radius=Math.sqrt(l),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const r=this.center.distanceToSquared(e);return i.copy(e),r>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ml.subVectors(e,this.center);const i=Ml.lengthSq();if(i>this.radius*this.radius){const r=Math.sqrt(i),l=(r-this.radius)*.5;this.center.addScaledVector(Ml,l/r),this.radius+=l}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Wd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ml.copy(e.center).add(Wd)),this.expandByPoint(Ml.copy(e.center).sub(Wd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const Aa=new $,jd=new $,Mc=new $,cr=new $,Zd=new $,Ec=new $,Kd=new $;class j1{constructor(e=new $,i=new $(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Aa)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const r=i.dot(this.direction);return r<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=Aa.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(Aa.copy(this.origin).addScaledVector(this.direction,i),Aa.distanceToSquared(e))}distanceSqToSegment(e,i,r,l){jd.copy(e).add(i).multiplyScalar(.5),Mc.copy(i).sub(e).normalize(),cr.copy(this.origin).sub(jd);const c=e.distanceTo(i)*.5,h=-this.direction.dot(Mc),d=cr.dot(this.direction),m=-cr.dot(Mc),p=cr.lengthSq(),_=Math.abs(1-h*h);let g,x,y,T;if(_>0)if(g=h*m-d,x=h*d-m,T=c*_,g>=0)if(x>=-T)if(x<=T){const D=1/_;g*=D,x*=D,y=g*(g+h*x+2*d)+x*(h*g+x+2*m)+p}else x=c,g=Math.max(0,-(h*x+d)),y=-g*g+x*(x+2*m)+p;else x=-c,g=Math.max(0,-(h*x+d)),y=-g*g+x*(x+2*m)+p;else x<=-T?(g=Math.max(0,-(-h*c+d)),x=g>0?-c:Math.min(Math.max(-c,-m),c),y=-g*g+x*(x+2*m)+p):x<=T?(g=0,x=Math.min(Math.max(-c,-m),c),y=x*(x+2*m)+p):(g=Math.max(0,-(h*c+d)),x=g>0?c:Math.min(Math.max(-c,-m),c),y=-g*g+x*(x+2*m)+p);else x=h>0?-c:c,g=Math.max(0,-(h*x+d)),y=-g*g+x*(x+2*m)+p;return r&&r.copy(this.origin).addScaledVector(this.direction,g),l&&l.copy(jd).addScaledVector(Mc,x),y}intersectSphere(e,i){Aa.subVectors(e.center,this.origin);const r=Aa.dot(this.direction),l=Aa.dot(Aa)-r*r,c=e.radius*e.radius;if(l>c)return null;const h=Math.sqrt(c-l),d=r-h,m=r+h;return m<0?null:d<0?this.at(m,i):this.at(d,i)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/i;return r>=0?r:null}intersectPlane(e,i){const r=this.distanceToPlane(e);return r===null?null:this.at(r,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let r,l,c,h,d,m;const p=1/this.direction.x,_=1/this.direction.y,g=1/this.direction.z,x=this.origin;return p>=0?(r=(e.min.x-x.x)*p,l=(e.max.x-x.x)*p):(r=(e.max.x-x.x)*p,l=(e.min.x-x.x)*p),_>=0?(c=(e.min.y-x.y)*_,h=(e.max.y-x.y)*_):(c=(e.max.y-x.y)*_,h=(e.min.y-x.y)*_),r>h||c>l||((c>r||isNaN(r))&&(r=c),(h<l||isNaN(l))&&(l=h),g>=0?(d=(e.min.z-x.z)*g,m=(e.max.z-x.z)*g):(d=(e.max.z-x.z)*g,m=(e.min.z-x.z)*g),r>m||d>l)||((d>r||r!==r)&&(r=d),(m<l||l!==l)&&(l=m),l<0)?null:this.at(r>=0?r:l,i)}intersectsBox(e){return this.intersectBox(e,Aa)!==null}intersectTriangle(e,i,r,l,c){Zd.subVectors(i,e),Ec.subVectors(r,e),Kd.crossVectors(Zd,Ec);let h=this.direction.dot(Kd),d;if(h>0){if(l)return null;d=1}else if(h<0)d=-1,h=-h;else return null;cr.subVectors(this.origin,e);const m=d*this.direction.dot(Ec.crossVectors(cr,Ec));if(m<0)return null;const p=d*this.direction.dot(Zd.cross(cr));if(p<0||m+p>h)return null;const _=-d*cr.dot(Kd);return _<0?null:this.at(_/h,c)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class tn{constructor(e,i,r,l,c,h,d,m,p,_,g,x,y,T,D,M){tn.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,r,l,c,h,d,m,p,_,g,x,y,T,D,M)}set(e,i,r,l,c,h,d,m,p,_,g,x,y,T,D,M){const S=this.elements;return S[0]=e,S[4]=i,S[8]=r,S[12]=l,S[1]=c,S[5]=h,S[9]=d,S[13]=m,S[2]=p,S[6]=_,S[10]=g,S[14]=x,S[3]=y,S[7]=T,S[11]=D,S[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new tn().fromArray(this.elements)}copy(e){const i=this.elements,r=e.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(e){const i=this.elements,r=e.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,r){return e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(e,i,r){return this.set(e.x,i.x,r.x,0,e.y,i.y,r.y,0,e.z,i.z,r.z,0,0,0,0,1),this}extractRotation(e){const i=this.elements,r=e.elements,l=1/to.setFromMatrixColumn(e,0).length(),c=1/to.setFromMatrixColumn(e,1).length(),h=1/to.setFromMatrixColumn(e,2).length();return i[0]=r[0]*l,i[1]=r[1]*l,i[2]=r[2]*l,i[3]=0,i[4]=r[4]*c,i[5]=r[5]*c,i[6]=r[6]*c,i[7]=0,i[8]=r[8]*h,i[9]=r[9]*h,i[10]=r[10]*h,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,r=e.x,l=e.y,c=e.z,h=Math.cos(r),d=Math.sin(r),m=Math.cos(l),p=Math.sin(l),_=Math.cos(c),g=Math.sin(c);if(e.order==="XYZ"){const x=h*_,y=h*g,T=d*_,D=d*g;i[0]=m*_,i[4]=-m*g,i[8]=p,i[1]=y+T*p,i[5]=x-D*p,i[9]=-d*m,i[2]=D-x*p,i[6]=T+y*p,i[10]=h*m}else if(e.order==="YXZ"){const x=m*_,y=m*g,T=p*_,D=p*g;i[0]=x+D*d,i[4]=T*d-y,i[8]=h*p,i[1]=h*g,i[5]=h*_,i[9]=-d,i[2]=y*d-T,i[6]=D+x*d,i[10]=h*m}else if(e.order==="ZXY"){const x=m*_,y=m*g,T=p*_,D=p*g;i[0]=x-D*d,i[4]=-h*g,i[8]=T+y*d,i[1]=y+T*d,i[5]=h*_,i[9]=D-x*d,i[2]=-h*p,i[6]=d,i[10]=h*m}else if(e.order==="ZYX"){const x=h*_,y=h*g,T=d*_,D=d*g;i[0]=m*_,i[4]=T*p-y,i[8]=x*p+D,i[1]=m*g,i[5]=D*p+x,i[9]=y*p-T,i[2]=-p,i[6]=d*m,i[10]=h*m}else if(e.order==="YZX"){const x=h*m,y=h*p,T=d*m,D=d*p;i[0]=m*_,i[4]=D-x*g,i[8]=T*g+y,i[1]=g,i[5]=h*_,i[9]=-d*_,i[2]=-p*_,i[6]=y*g+T,i[10]=x-D*g}else if(e.order==="XZY"){const x=h*m,y=h*p,T=d*m,D=d*p;i[0]=m*_,i[4]=-g,i[8]=p*_,i[1]=x*g+D,i[5]=h*_,i[9]=y*g-T,i[2]=T*g-y,i[6]=d*_,i[10]=D*g+x}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Z1,e,K1)}lookAt(e,i,r){const l=this.elements;return fi.subVectors(e,i),fi.lengthSq()===0&&(fi.z=1),fi.normalize(),fr.crossVectors(r,fi),fr.lengthSq()===0&&(Math.abs(r.z)===1?fi.x+=1e-4:fi.z+=1e-4,fi.normalize(),fr.crossVectors(r,fi)),fr.normalize(),Tc.crossVectors(fi,fr),l[0]=fr.x,l[4]=Tc.x,l[8]=fi.x,l[1]=fr.y,l[5]=Tc.y,l[9]=fi.y,l[2]=fr.z,l[6]=Tc.z,l[10]=fi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const r=e.elements,l=i.elements,c=this.elements,h=r[0],d=r[4],m=r[8],p=r[12],_=r[1],g=r[5],x=r[9],y=r[13],T=r[2],D=r[6],M=r[10],S=r[14],L=r[3],U=r[7],b=r[11],F=r[15],z=l[0],N=l[4],P=l[8],R=l[12],C=l[1],I=l[5],nt=l[9],st=l[13],dt=l[2],pt=l[6],q=l[10],rt=l[14],Z=l[3],tt=l[7],ot=l[11],wt=l[15];return c[0]=h*z+d*C+m*dt+p*Z,c[4]=h*N+d*I+m*pt+p*tt,c[8]=h*P+d*nt+m*q+p*ot,c[12]=h*R+d*st+m*rt+p*wt,c[1]=_*z+g*C+x*dt+y*Z,c[5]=_*N+g*I+x*pt+y*tt,c[9]=_*P+g*nt+x*q+y*ot,c[13]=_*R+g*st+x*rt+y*wt,c[2]=T*z+D*C+M*dt+S*Z,c[6]=T*N+D*I+M*pt+S*tt,c[10]=T*P+D*nt+M*q+S*ot,c[14]=T*R+D*st+M*rt+S*wt,c[3]=L*z+U*C+b*dt+F*Z,c[7]=L*N+U*I+b*pt+F*tt,c[11]=L*P+U*nt+b*q+F*ot,c[15]=L*R+U*st+b*rt+F*wt,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],r=e[4],l=e[8],c=e[12],h=e[1],d=e[5],m=e[9],p=e[13],_=e[2],g=e[6],x=e[10],y=e[14],T=e[3],D=e[7],M=e[11],S=e[15];return T*(+c*m*g-l*p*g-c*d*x+r*p*x+l*d*y-r*m*y)+D*(+i*m*y-i*p*x+c*h*x-l*h*y+l*p*_-c*m*_)+M*(+i*p*g-i*d*y-c*h*g+r*h*y+c*d*_-r*p*_)+S*(-l*d*_-i*m*g+i*d*x+l*h*g-r*h*x+r*m*_)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,r){const l=this.elements;return e.isVector3?(l[12]=e.x,l[13]=e.y,l[14]=e.z):(l[12]=e,l[13]=i,l[14]=r),this}invert(){const e=this.elements,i=e[0],r=e[1],l=e[2],c=e[3],h=e[4],d=e[5],m=e[6],p=e[7],_=e[8],g=e[9],x=e[10],y=e[11],T=e[12],D=e[13],M=e[14],S=e[15],L=g*M*p-D*x*p+D*m*y-d*M*y-g*m*S+d*x*S,U=T*x*p-_*M*p-T*m*y+h*M*y+_*m*S-h*x*S,b=_*D*p-T*g*p+T*d*y-h*D*y-_*d*S+h*g*S,F=T*g*m-_*D*m-T*d*x+h*D*x+_*d*M-h*g*M,z=i*L+r*U+l*b+c*F;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const N=1/z;return e[0]=L*N,e[1]=(D*x*c-g*M*c-D*l*y+r*M*y+g*l*S-r*x*S)*N,e[2]=(d*M*c-D*m*c+D*l*p-r*M*p-d*l*S+r*m*S)*N,e[3]=(g*m*c-d*x*c-g*l*p+r*x*p+d*l*y-r*m*y)*N,e[4]=U*N,e[5]=(_*M*c-T*x*c+T*l*y-i*M*y-_*l*S+i*x*S)*N,e[6]=(T*m*c-h*M*c-T*l*p+i*M*p+h*l*S-i*m*S)*N,e[7]=(h*x*c-_*m*c+_*l*p-i*x*p-h*l*y+i*m*y)*N,e[8]=b*N,e[9]=(T*g*c-_*D*c-T*r*y+i*D*y+_*r*S-i*g*S)*N,e[10]=(h*D*c-T*d*c+T*r*p-i*D*p-h*r*S+i*d*S)*N,e[11]=(_*d*c-h*g*c-_*r*p+i*g*p+h*r*y-i*d*y)*N,e[12]=F*N,e[13]=(_*D*l-T*g*l+T*r*x-i*D*x-_*r*M+i*g*M)*N,e[14]=(T*d*l-h*D*l-T*r*m+i*D*m+h*r*M-i*d*M)*N,e[15]=(h*g*l-_*d*l+_*r*m-i*g*m-h*r*x+i*d*x)*N,this}scale(e){const i=this.elements,r=e.x,l=e.y,c=e.z;return i[0]*=r,i[4]*=l,i[8]*=c,i[1]*=r,i[5]*=l,i[9]*=c,i[2]*=r,i[6]*=l,i[10]*=c,i[3]*=r,i[7]*=l,i[11]*=c,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],l=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,r,l))}makeTranslation(e,i,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const r=Math.cos(i),l=Math.sin(i),c=1-r,h=e.x,d=e.y,m=e.z,p=c*h,_=c*d;return this.set(p*h+r,p*d-l*m,p*m+l*d,0,p*d+l*m,_*d+r,_*m-l*h,0,p*m-l*d,_*m+l*h,c*m*m+r,0,0,0,0,1),this}makeScale(e,i,r){return this.set(e,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,i,r,l,c,h){return this.set(1,r,c,0,e,1,h,0,i,l,1,0,0,0,0,1),this}compose(e,i,r){const l=this.elements,c=i._x,h=i._y,d=i._z,m=i._w,p=c+c,_=h+h,g=d+d,x=c*p,y=c*_,T=c*g,D=h*_,M=h*g,S=d*g,L=m*p,U=m*_,b=m*g,F=r.x,z=r.y,N=r.z;return l[0]=(1-(D+S))*F,l[1]=(y+b)*F,l[2]=(T-U)*F,l[3]=0,l[4]=(y-b)*z,l[5]=(1-(x+S))*z,l[6]=(M+L)*z,l[7]=0,l[8]=(T+U)*N,l[9]=(M-L)*N,l[10]=(1-(x+D))*N,l[11]=0,l[12]=e.x,l[13]=e.y,l[14]=e.z,l[15]=1,this}decompose(e,i,r){const l=this.elements;let c=to.set(l[0],l[1],l[2]).length();const h=to.set(l[4],l[5],l[6]).length(),d=to.set(l[8],l[9],l[10]).length();this.determinant()<0&&(c=-c),e.x=l[12],e.y=l[13],e.z=l[14],Fi.copy(this);const p=1/c,_=1/h,g=1/d;return Fi.elements[0]*=p,Fi.elements[1]*=p,Fi.elements[2]*=p,Fi.elements[4]*=_,Fi.elements[5]*=_,Fi.elements[6]*=_,Fi.elements[8]*=g,Fi.elements[9]*=g,Fi.elements[10]*=g,i.setFromRotationMatrix(Fi),r.x=c,r.y=h,r.z=d,this}makePerspective(e,i,r,l,c,h,d=ra,m=!1){const p=this.elements,_=2*c/(i-e),g=2*c/(r-l),x=(i+e)/(i-e),y=(r+l)/(r-l);let T,D;if(m)T=c/(h-c),D=h*c/(h-c);else if(d===ra)T=-(h+c)/(h-c),D=-2*h*c/(h-c);else if(d===$c)T=-h/(h-c),D=-h*c/(h-c);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return p[0]=_,p[4]=0,p[8]=x,p[12]=0,p[1]=0,p[5]=g,p[9]=y,p[13]=0,p[2]=0,p[6]=0,p[10]=T,p[14]=D,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,i,r,l,c,h,d=ra,m=!1){const p=this.elements,_=2/(i-e),g=2/(r-l),x=-(i+e)/(i-e),y=-(r+l)/(r-l);let T,D;if(m)T=1/(h-c),D=h/(h-c);else if(d===ra)T=-2/(h-c),D=-(h+c)/(h-c);else if(d===$c)T=-1/(h-c),D=-c/(h-c);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return p[0]=_,p[4]=0,p[8]=0,p[12]=x,p[1]=0,p[5]=g,p[9]=0,p[13]=y,p[2]=0,p[6]=0,p[10]=T,p[14]=D,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){const i=this.elements,r=e.elements;for(let l=0;l<16;l++)if(i[l]!==r[l])return!1;return!0}fromArray(e,i=0){for(let r=0;r<16;r++)this.elements[r]=e[r+i];return this}toArray(e=[],i=0){const r=this.elements;return e[i]=r[0],e[i+1]=r[1],e[i+2]=r[2],e[i+3]=r[3],e[i+4]=r[4],e[i+5]=r[5],e[i+6]=r[6],e[i+7]=r[7],e[i+8]=r[8],e[i+9]=r[9],e[i+10]=r[10],e[i+11]=r[11],e[i+12]=r[12],e[i+13]=r[13],e[i+14]=r[14],e[i+15]=r[15],e}}const to=new $,Fi=new tn,Z1=new $(0,0,0),K1=new $(1,1,1),fr=new $,Tc=new $,fi=new $,nx=new tn,ix=new Xl;class la{constructor(e=0,i=0,r=0,l=la.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=r,this._order=l}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,r,l=this._order){return this._x=e,this._y=i,this._z=r,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,r=!0){const l=e.elements,c=l[0],h=l[4],d=l[8],m=l[1],p=l[5],_=l[9],g=l[2],x=l[6],y=l[10];switch(i){case"XYZ":this._y=Math.asin(Re(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-_,y),this._z=Math.atan2(-h,c)):(this._x=Math.atan2(x,p),this._z=0);break;case"YXZ":this._x=Math.asin(-Re(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(d,y),this._z=Math.atan2(m,p)):(this._y=Math.atan2(-g,c),this._z=0);break;case"ZXY":this._x=Math.asin(Re(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(-g,y),this._z=Math.atan2(-h,p)):(this._y=0,this._z=Math.atan2(m,c));break;case"ZYX":this._y=Math.asin(-Re(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(x,y),this._z=Math.atan2(m,c)):(this._x=0,this._z=Math.atan2(-h,p));break;case"YZX":this._z=Math.asin(Re(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(-_,p),this._y=Math.atan2(-g,c)):(this._x=0,this._y=Math.atan2(d,y));break;case"XZY":this._z=Math.asin(-Re(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(x,p),this._y=Math.atan2(d,c)):(this._x=Math.atan2(-_,y),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,r){return nx.makeRotationFromQuaternion(e),this.setFromRotationMatrix(nx,i,r)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return ix.setFromEuler(this),this.setFromQuaternion(ix,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}la.DEFAULT_ORDER="XYZ";class dS{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Q1=0;const ax=new $,eo=new Xl,Ra=new tn,bc=new $,El=new $,J1=new $,$1=new Xl,rx=new $(1,0,0),sx=new $(0,1,0),ox=new $(0,0,1),lx={type:"added"},tT={type:"removed"},no={type:"childadded",child:null},Qd={type:"childremoved",child:null};class Sn extends bo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Q1++}),this.uuid=Na(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Sn.DEFAULT_UP.clone();const e=new $,i=new la,r=new Xl,l=new $(1,1,1);function c(){r.setFromEuler(i,!1)}function h(){i.setFromQuaternion(r,void 0,!1)}i._onChange(c),r._onChange(h),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new tn},normalMatrix:{value:new ge}}),this.matrix=new tn,this.matrixWorld=new tn,this.matrixAutoUpdate=Sn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Sn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new dS,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return eo.setFromAxisAngle(e,i),this.quaternion.multiply(eo),this}rotateOnWorldAxis(e,i){return eo.setFromAxisAngle(e,i),this.quaternion.premultiply(eo),this}rotateX(e){return this.rotateOnAxis(rx,e)}rotateY(e){return this.rotateOnAxis(sx,e)}rotateZ(e){return this.rotateOnAxis(ox,e)}translateOnAxis(e,i){return ax.copy(e).applyQuaternion(this.quaternion),this.position.add(ax.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(rx,e)}translateY(e){return this.translateOnAxis(sx,e)}translateZ(e){return this.translateOnAxis(ox,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ra.copy(this.matrixWorld).invert())}lookAt(e,i,r){e.isVector3?bc.copy(e):bc.set(e,i,r);const l=this.parent;this.updateWorldMatrix(!0,!1),El.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ra.lookAt(El,bc,this.up):Ra.lookAt(bc,El,this.up),this.quaternion.setFromRotationMatrix(Ra),l&&(Ra.extractRotation(l.matrixWorld),eo.setFromRotationMatrix(Ra),this.quaternion.premultiply(eo.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(lx),no.child=e,this.dispatchEvent(no),no.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(tT),Qd.child=e,this.dispatchEvent(Qd),Qd.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ra.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ra.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ra),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(lx),no.child=e,this.dispatchEvent(no),no.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let r=0,l=this.children.length;r<l;r++){const h=this.children[r].getObjectByProperty(e,i);if(h!==void 0)return h}}getObjectsByProperty(e,i,r=[]){this[e]===i&&r.push(this);const l=this.children;for(let c=0,h=l.length;c<h;c++)l[c].getObjectsByProperty(e,i,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(El,e,J1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(El,$1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(e){e(this);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].updateMatrixWorld(e)}updateWorldMatrix(e,i){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const l=this.children;for(let c=0,h=l.length;c<h;c++)l[c].updateWorldMatrix(!1,!0)}}toJSON(e){const i=e===void 0||typeof e=="string",r={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,this.name!==""&&(l.name=this.name),this.castShadow===!0&&(l.castShadow=!0),this.receiveShadow===!0&&(l.receiveShadow=!0),this.visible===!1&&(l.visible=!1),this.frustumCulled===!1&&(l.frustumCulled=!1),this.renderOrder!==0&&(l.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(l.matrixAutoUpdate=!1),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.geometryInfo=this._geometryInfo.map(d=>({...d,boundingBox:d.boundingBox?d.boundingBox.toJSON():void 0,boundingSphere:d.boundingSphere?d.boundingSphere.toJSON():void 0})),l.instanceInfo=this._instanceInfo.map(d=>({...d})),l.availableInstanceIds=this._availableInstanceIds.slice(),l.availableGeometryIds=this._availableGeometryIds.slice(),l.nextIndexStart=this._nextIndexStart,l.nextVertexStart=this._nextVertexStart,l.geometryCount=this._geometryCount,l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.matricesTexture=this._matricesTexture.toJSON(e),l.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(l.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(l.boundingBox=this.boundingBox.toJSON()));function c(d,m){return d[m.uuid]===void 0&&(d[m.uuid]=m.toJSON(e)),m.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=c(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const m=d.shapes;if(Array.isArray(m))for(let p=0,_=m.length;p<_;p++){const g=m[p];c(e.shapes,g)}else c(e.shapes,m)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(c(e.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let m=0,p=this.material.length;m<p;m++)d.push(c(e.materials,this.material[m]));l.material=d}else l.material=c(e.materials,this.material);if(this.children.length>0){l.children=[];for(let d=0;d<this.children.length;d++)l.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){l.animations=[];for(let d=0;d<this.animations.length;d++){const m=this.animations[d];l.animations.push(c(e.animations,m))}}if(i){const d=h(e.geometries),m=h(e.materials),p=h(e.textures),_=h(e.images),g=h(e.shapes),x=h(e.skeletons),y=h(e.animations),T=h(e.nodes);d.length>0&&(r.geometries=d),m.length>0&&(r.materials=m),p.length>0&&(r.textures=p),_.length>0&&(r.images=_),g.length>0&&(r.shapes=g),x.length>0&&(r.skeletons=x),y.length>0&&(r.animations=y),T.length>0&&(r.nodes=T)}return r.object=l,r;function h(d){const m=[];for(const p in d){const _=d[p];delete _.metadata,m.push(_)}return m}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let r=0;r<e.children.length;r++){const l=e.children[r];this.add(l.clone())}return this}}Sn.DEFAULT_UP=new $(0,1,0);Sn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Sn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Hi=new $,Ca=new $,Jd=new $,wa=new $,io=new $,ao=new $,ux=new $,$d=new $,tp=new $,ep=new $,np=new ln,ip=new ln,ap=new ln;class Ci{constructor(e=new $,i=new $,r=new $){this.a=e,this.b=i,this.c=r}static getNormal(e,i,r,l){l.subVectors(r,i),Hi.subVectors(e,i),l.cross(Hi);const c=l.lengthSq();return c>0?l.multiplyScalar(1/Math.sqrt(c)):l.set(0,0,0)}static getBarycoord(e,i,r,l,c){Hi.subVectors(l,i),Ca.subVectors(r,i),Jd.subVectors(e,i);const h=Hi.dot(Hi),d=Hi.dot(Ca),m=Hi.dot(Jd),p=Ca.dot(Ca),_=Ca.dot(Jd),g=h*p-d*d;if(g===0)return c.set(0,0,0),null;const x=1/g,y=(p*m-d*_)*x,T=(h*_-d*m)*x;return c.set(1-y-T,T,y)}static containsPoint(e,i,r,l){return this.getBarycoord(e,i,r,l,wa)===null?!1:wa.x>=0&&wa.y>=0&&wa.x+wa.y<=1}static getInterpolation(e,i,r,l,c,h,d,m){return this.getBarycoord(e,i,r,l,wa)===null?(m.x=0,m.y=0,"z"in m&&(m.z=0),"w"in m&&(m.w=0),null):(m.setScalar(0),m.addScaledVector(c,wa.x),m.addScaledVector(h,wa.y),m.addScaledVector(d,wa.z),m)}static getInterpolatedAttribute(e,i,r,l,c,h){return np.setScalar(0),ip.setScalar(0),ap.setScalar(0),np.fromBufferAttribute(e,i),ip.fromBufferAttribute(e,r),ap.fromBufferAttribute(e,l),h.setScalar(0),h.addScaledVector(np,c.x),h.addScaledVector(ip,c.y),h.addScaledVector(ap,c.z),h}static isFrontFacing(e,i,r,l){return Hi.subVectors(r,i),Ca.subVectors(e,i),Hi.cross(Ca).dot(l)<0}set(e,i,r){return this.a.copy(e),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(e,i,r,l){return this.a.copy(e[i]),this.b.copy(e[r]),this.c.copy(e[l]),this}setFromAttributeAndIndices(e,i,r,l){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,l),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Hi.subVectors(this.c,this.b),Ca.subVectors(this.a,this.b),Hi.cross(Ca).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ci.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return Ci.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,r,l,c){return Ci.getInterpolation(e,this.a,this.b,this.c,i,r,l,c)}containsPoint(e){return Ci.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ci.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const r=this.a,l=this.b,c=this.c;let h,d;io.subVectors(l,r),ao.subVectors(c,r),$d.subVectors(e,r);const m=io.dot($d),p=ao.dot($d);if(m<=0&&p<=0)return i.copy(r);tp.subVectors(e,l);const _=io.dot(tp),g=ao.dot(tp);if(_>=0&&g<=_)return i.copy(l);const x=m*g-_*p;if(x<=0&&m>=0&&_<=0)return h=m/(m-_),i.copy(r).addScaledVector(io,h);ep.subVectors(e,c);const y=io.dot(ep),T=ao.dot(ep);if(T>=0&&y<=T)return i.copy(c);const D=y*p-m*T;if(D<=0&&p>=0&&T<=0)return d=p/(p-T),i.copy(r).addScaledVector(ao,d);const M=_*T-y*g;if(M<=0&&g-_>=0&&y-T>=0)return ux.subVectors(c,l),d=(g-_)/(g-_+(y-T)),i.copy(l).addScaledVector(ux,d);const S=1/(M+D+x);return h=D*S,d=x*S,i.copy(r).addScaledVector(io,h).addScaledVector(ao,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const pS={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hr={h:0,s:0,l:0},Ac={h:0,s:0,l:0};function rp(o,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(e-o)*6*i:i<1/2?e:i<2/3?o+(e-o)*6*(2/3-i):o}class we{constructor(e,i,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,r)}set(e,i,r){if(i===void 0&&r===void 0){const l=e;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(e,i,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=$n){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Oe.colorSpaceToWorking(this,i),this}setRGB(e,i,r,l=Oe.workingColorSpace){return this.r=e,this.g=i,this.b=r,Oe.colorSpaceToWorking(this,l),this}setHSL(e,i,r,l=Oe.workingColorSpace){if(e=_m(e,1),i=Re(i,0,1),r=Re(r,0,1),i===0)this.r=this.g=this.b=r;else{const c=r<=.5?r*(1+i):r+i-r*i,h=2*r-c;this.r=rp(h,c,e+1/3),this.g=rp(h,c,e),this.b=rp(h,c,e-1/3)}return Oe.colorSpaceToWorking(this,l),this}setStyle(e,i=$n){function r(c){c!==void 0&&parseFloat(c)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(e)){let c;const h=l[1],d=l[2];switch(h){case"rgb":case"rgba":if(c=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(c[4]),this.setRGB(Math.min(255,parseInt(c[1],10))/255,Math.min(255,parseInt(c[2],10))/255,Math.min(255,parseInt(c[3],10))/255,i);if(c=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(c[4]),this.setRGB(Math.min(100,parseInt(c[1],10))/100,Math.min(100,parseInt(c[2],10))/100,Math.min(100,parseInt(c[3],10))/100,i);break;case"hsl":case"hsla":if(c=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(c[4]),this.setHSL(parseFloat(c[1])/360,parseFloat(c[2])/100,parseFloat(c[3])/100,i);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(e)){const c=l[1],h=c.length;if(h===3)return this.setRGB(parseInt(c.charAt(0),16)/15,parseInt(c.charAt(1),16)/15,parseInt(c.charAt(2),16)/15,i);if(h===6)return this.setHex(parseInt(c,16),i);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=$n){const r=pS[e.toLowerCase()];return r!==void 0?this.setHex(r,i):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=La(e.r),this.g=La(e.g),this.b=La(e.b),this}copyLinearToSRGB(e){return this.r=xo(e.r),this.g=xo(e.g),this.b=xo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=$n){return Oe.workingToColorSpace(Bn.copy(this),e),Math.round(Re(Bn.r*255,0,255))*65536+Math.round(Re(Bn.g*255,0,255))*256+Math.round(Re(Bn.b*255,0,255))}getHexString(e=$n){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=Oe.workingColorSpace){Oe.workingToColorSpace(Bn.copy(this),i);const r=Bn.r,l=Bn.g,c=Bn.b,h=Math.max(r,l,c),d=Math.min(r,l,c);let m,p;const _=(d+h)/2;if(d===h)m=0,p=0;else{const g=h-d;switch(p=_<=.5?g/(h+d):g/(2-h-d),h){case r:m=(l-c)/g+(l<c?6:0);break;case l:m=(c-r)/g+2;break;case c:m=(r-l)/g+4;break}m/=6}return e.h=m,e.s=p,e.l=_,e}getRGB(e,i=Oe.workingColorSpace){return Oe.workingToColorSpace(Bn.copy(this),i),e.r=Bn.r,e.g=Bn.g,e.b=Bn.b,e}getStyle(e=$n){Oe.workingToColorSpace(Bn.copy(this),e);const i=Bn.r,r=Bn.g,l=Bn.b;return e!==$n?`color(${e} ${i.toFixed(3)} ${r.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(r*255)},${Math.round(l*255)})`}offsetHSL(e,i,r){return this.getHSL(hr),this.setHSL(hr.h+e,hr.s+i,hr.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,r){return this.r=e.r+(i.r-e.r)*r,this.g=e.g+(i.g-e.g)*r,this.b=e.b+(i.b-e.b)*r,this}lerpHSL(e,i){this.getHSL(hr),e.getHSL(Ac);const r=zl(hr.h,Ac.h,i),l=zl(hr.s,Ac.s,i),c=zl(hr.l,Ac.l,i);return this.setHSL(r,l,c),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,r=this.g,l=this.b,c=e.elements;return this.r=c[0]*i+c[3]*r+c[6]*l,this.g=c[1]*i+c[4]*r+c[7]*l,this.b=c[2]*i+c[5]*r+c[8]*l,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Bn=new we;we.NAMES=pS;let eT=0;class Ao extends bo{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:eT++}),this.uuid=Na(),this.name="",this.type="Material",this.blending=_o,this.side=vr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=yp,this.blendDst=Mp,this.blendEquation=$r,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new we(0,0,0),this.blendAlpha=0,this.depthFunc=So,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zv,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Zs,this.stencilZFail=Zs,this.stencilZPass=Zs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const r=e[i];if(r===void 0){console.warn(`THREE.Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){console.warn(`THREE.Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(r):l&&l.isVector3&&r&&r.isVector3?l.copy(r):this[i]=r}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const r={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==_o&&(r.blending=this.blending),this.side!==vr&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==yp&&(r.blendSrc=this.blendSrc),this.blendDst!==Mp&&(r.blendDst=this.blendDst),this.blendEquation!==$r&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==So&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Zv&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Zs&&(r.stencilFail=this.stencilFail),this.stencilZFail!==Zs&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==Zs&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function l(c){const h=[];for(const d in c){const m=c[d];delete m.metadata,h.push(m)}return h}if(i){const c=l(e.textures),h=l(e.images);c.length>0&&(r.textures=c),h.length>0&&(r.images=h)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let r=null;if(i!==null){const l=i.length;r=new Array(l);for(let c=0;c!==l;++c)r[c]=i[c].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class is extends Ao{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new we(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new la,this.combine=$x,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const mn=new $,Rc=new de;let nT=0;class Di{constructor(e,i,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:nT++}),this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=r,this.usage=sm,this.updateRanges=[],this.gpuType=aa,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,i,r){e*=this.itemSize,r*=i.itemSize;for(let l=0,c=this.itemSize;l<c;l++)this.array[e+l]=i.array[r+l];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,r=this.count;i<r;i++)Rc.fromBufferAttribute(this,i),Rc.applyMatrix3(e),this.setXY(i,Rc.x,Rc.y);else if(this.itemSize===3)for(let i=0,r=this.count;i<r;i++)mn.fromBufferAttribute(this,i),mn.applyMatrix3(e),this.setXYZ(i,mn.x,mn.y,mn.z);return this}applyMatrix4(e){for(let i=0,r=this.count;i<r;i++)mn.fromBufferAttribute(this,i),mn.applyMatrix4(e),this.setXYZ(i,mn.x,mn.y,mn.z);return this}applyNormalMatrix(e){for(let i=0,r=this.count;i<r;i++)mn.fromBufferAttribute(this,i),mn.applyNormalMatrix(e),this.setXYZ(i,mn.x,mn.y,mn.z);return this}transformDirection(e){for(let i=0,r=this.count;i<r;i++)mn.fromBufferAttribute(this,i),mn.transformDirection(e),this.setXYZ(i,mn.x,mn.y,mn.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let r=this.array[e*this.itemSize+i];return this.normalized&&(r=Gi(r,this.array)),r}setComponent(e,i,r){return this.normalized&&(r=ke(r,this.array)),this.array[e*this.itemSize+i]=r,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=Gi(i,this.array)),i}setX(e,i){return this.normalized&&(i=ke(i,this.array)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=Gi(i,this.array)),i}setY(e,i){return this.normalized&&(i=ke(i,this.array)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=Gi(i,this.array)),i}setZ(e,i){return this.normalized&&(i=ke(i,this.array)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=Gi(i,this.array)),i}setW(e,i){return this.normalized&&(i=ke(i,this.array)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,r){return e*=this.itemSize,this.normalized&&(i=ke(i,this.array),r=ke(r,this.array)),this.array[e+0]=i,this.array[e+1]=r,this}setXYZ(e,i,r,l){return e*=this.itemSize,this.normalized&&(i=ke(i,this.array),r=ke(r,this.array),l=ke(l,this.array)),this.array[e+0]=i,this.array[e+1]=r,this.array[e+2]=l,this}setXYZW(e,i,r,l,c){return e*=this.itemSize,this.normalized&&(i=ke(i,this.array),r=ke(r,this.array),l=ke(l,this.array),c=ke(c,this.array)),this.array[e+0]=i,this.array[e+1]=r,this.array[e+2]=l,this.array[e+3]=c,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==sm&&(e.usage=this.usage),e}}class mS extends Di{constructor(e,i,r){super(new Uint16Array(e),i,r)}}class gS extends Di{constructor(e,i,r){super(new Uint32Array(e),i,r)}}class gn extends Di{constructor(e,i,r){super(new Float32Array(e),i,r)}}let iT=0;const bi=new tn,sp=new Sn,ro=new $,hi=new os,Tl=new os,An=new $;class pi extends bo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:iT++}),this.uuid=Na(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(fS(e)?gS:mS)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,r=0){this.groups.push({start:e,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const c=new ge().getNormalMatrix(e);r.applyNormalMatrix(c),r.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(e),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return bi.makeRotationFromQuaternion(e),this.applyMatrix4(bi),this}rotateX(e){return bi.makeRotationX(e),this.applyMatrix4(bi),this}rotateY(e){return bi.makeRotationY(e),this.applyMatrix4(bi),this}rotateZ(e){return bi.makeRotationZ(e),this.applyMatrix4(bi),this}translate(e,i,r){return bi.makeTranslation(e,i,r),this.applyMatrix4(bi),this}scale(e,i,r){return bi.makeScale(e,i,r),this.applyMatrix4(bi),this}lookAt(e){return sp.lookAt(e),sp.updateMatrix(),this.applyMatrix4(sp.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ro).negate(),this.translate(ro.x,ro.y,ro.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const r=[];for(let l=0,c=e.length;l<c;l++){const h=e[l];r.push(h.x,h.y,h.z||0)}this.setAttribute("position",new gn(r,3))}else{const r=Math.min(e.length,i.count);for(let l=0;l<r;l++){const c=e[l];i.setXYZ(l,c.x,c.y,c.z||0)}e.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new os);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new $(-1/0,-1/0,-1/0),new $(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let r=0,l=i.length;r<l;r++){const c=i[r];hi.setFromBufferAttribute(c),this.morphTargetsRelative?(An.addVectors(this.boundingBox.min,hi.min),this.boundingBox.expandByPoint(An),An.addVectors(this.boundingBox.max,hi.max),this.boundingBox.expandByPoint(An)):(this.boundingBox.expandByPoint(hi.min),this.boundingBox.expandByPoint(hi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ql);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new $,1/0);return}if(e){const r=this.boundingSphere.center;if(hi.setFromBufferAttribute(e),i)for(let c=0,h=i.length;c<h;c++){const d=i[c];Tl.setFromBufferAttribute(d),this.morphTargetsRelative?(An.addVectors(hi.min,Tl.min),hi.expandByPoint(An),An.addVectors(hi.max,Tl.max),hi.expandByPoint(An)):(hi.expandByPoint(Tl.min),hi.expandByPoint(Tl.max))}hi.getCenter(r);let l=0;for(let c=0,h=e.count;c<h;c++)An.fromBufferAttribute(e,c),l=Math.max(l,r.distanceToSquared(An));if(i)for(let c=0,h=i.length;c<h;c++){const d=i[c],m=this.morphTargetsRelative;for(let p=0,_=d.count;p<_;p++)An.fromBufferAttribute(d,p),m&&(ro.fromBufferAttribute(e,p),An.add(ro)),l=Math.max(l,r.distanceToSquared(An))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=i.position,l=i.normal,c=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Di(new Float32Array(4*r.count),4));const h=this.getAttribute("tangent"),d=[],m=[];for(let P=0;P<r.count;P++)d[P]=new $,m[P]=new $;const p=new $,_=new $,g=new $,x=new de,y=new de,T=new de,D=new $,M=new $;function S(P,R,C){p.fromBufferAttribute(r,P),_.fromBufferAttribute(r,R),g.fromBufferAttribute(r,C),x.fromBufferAttribute(c,P),y.fromBufferAttribute(c,R),T.fromBufferAttribute(c,C),_.sub(p),g.sub(p),y.sub(x),T.sub(x);const I=1/(y.x*T.y-T.x*y.y);isFinite(I)&&(D.copy(_).multiplyScalar(T.y).addScaledVector(g,-y.y).multiplyScalar(I),M.copy(g).multiplyScalar(y.x).addScaledVector(_,-T.x).multiplyScalar(I),d[P].add(D),d[R].add(D),d[C].add(D),m[P].add(M),m[R].add(M),m[C].add(M))}let L=this.groups;L.length===0&&(L=[{start:0,count:e.count}]);for(let P=0,R=L.length;P<R;++P){const C=L[P],I=C.start,nt=C.count;for(let st=I,dt=I+nt;st<dt;st+=3)S(e.getX(st+0),e.getX(st+1),e.getX(st+2))}const U=new $,b=new $,F=new $,z=new $;function N(P){F.fromBufferAttribute(l,P),z.copy(F);const R=d[P];U.copy(R),U.sub(F.multiplyScalar(F.dot(R))).normalize(),b.crossVectors(z,R);const I=b.dot(m[P])<0?-1:1;h.setXYZW(P,U.x,U.y,U.z,I)}for(let P=0,R=L.length;P<R;++P){const C=L[P],I=C.start,nt=C.count;for(let st=I,dt=I+nt;st<dt;st+=3)N(e.getX(st+0)),N(e.getX(st+1)),N(e.getX(st+2))}}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new Di(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let x=0,y=r.count;x<y;x++)r.setXYZ(x,0,0,0);const l=new $,c=new $,h=new $,d=new $,m=new $,p=new $,_=new $,g=new $;if(e)for(let x=0,y=e.count;x<y;x+=3){const T=e.getX(x+0),D=e.getX(x+1),M=e.getX(x+2);l.fromBufferAttribute(i,T),c.fromBufferAttribute(i,D),h.fromBufferAttribute(i,M),_.subVectors(h,c),g.subVectors(l,c),_.cross(g),d.fromBufferAttribute(r,T),m.fromBufferAttribute(r,D),p.fromBufferAttribute(r,M),d.add(_),m.add(_),p.add(_),r.setXYZ(T,d.x,d.y,d.z),r.setXYZ(D,m.x,m.y,m.z),r.setXYZ(M,p.x,p.y,p.z)}else for(let x=0,y=i.count;x<y;x+=3)l.fromBufferAttribute(i,x+0),c.fromBufferAttribute(i,x+1),h.fromBufferAttribute(i,x+2),_.subVectors(h,c),g.subVectors(l,c),_.cross(g),r.setXYZ(x+0,_.x,_.y,_.z),r.setXYZ(x+1,_.x,_.y,_.z),r.setXYZ(x+2,_.x,_.y,_.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,r=e.count;i<r;i++)An.fromBufferAttribute(e,i),An.normalize(),e.setXYZ(i,An.x,An.y,An.z)}toNonIndexed(){function e(d,m){const p=d.array,_=d.itemSize,g=d.normalized,x=new p.constructor(m.length*_);let y=0,T=0;for(let D=0,M=m.length;D<M;D++){d.isInterleavedBufferAttribute?y=m[D]*d.data.stride+d.offset:y=m[D]*_;for(let S=0;S<_;S++)x[T++]=p[y++]}return new Di(x,_,g)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new pi,r=this.index.array,l=this.attributes;for(const d in l){const m=l[d],p=e(m,r);i.setAttribute(d,p)}const c=this.morphAttributes;for(const d in c){const m=[],p=c[d];for(let _=0,g=p.length;_<g;_++){const x=p[_],y=e(x,r);m.push(y)}i.morphAttributes[d]=m}i.morphTargetsRelative=this.morphTargetsRelative;const h=this.groups;for(let d=0,m=h.length;d<m;d++){const p=h[d];i.addGroup(p.start,p.count,p.materialIndex)}return i}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const m=this.parameters;for(const p in m)m[p]!==void 0&&(e[p]=m[p]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const r=this.attributes;for(const m in r){const p=r[m];e.data.attributes[m]=p.toJSON(e.data)}const l={};let c=!1;for(const m in this.morphAttributes){const p=this.morphAttributes[m],_=[];for(let g=0,x=p.length;g<x;g++){const y=p[g];_.push(y.toJSON(e.data))}_.length>0&&(l[m]=_,c=!0)}c&&(e.data.morphAttributes=l,e.data.morphTargetsRelative=this.morphTargetsRelative);const h=this.groups;h.length>0&&(e.data.groups=JSON.parse(JSON.stringify(h)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere=d.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone());const l=e.attributes;for(const p in l){const _=l[p];this.setAttribute(p,_.clone(i))}const c=e.morphAttributes;for(const p in c){const _=[],g=c[p];for(let x=0,y=g.length;x<y;x++)_.push(g[x].clone(i));this.morphAttributes[p]=_}this.morphTargetsRelative=e.morphTargetsRelative;const h=e.groups;for(let p=0,_=h.length;p<_;p++){const g=h[p];this.addGroup(g.start,g.count,g.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const m=e.boundingSphere;return m!==null&&(this.boundingSphere=m.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const cx=new tn,Wr=new j1,Cc=new ql,fx=new $,wc=new $,Dc=new $,Uc=new $,op=new $,Nc=new $,hx=new $,Lc=new $;class Fn extends Sn{constructor(e=new pi,i=new is){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,r=Object.keys(i);if(r.length>0){const l=i[r[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,h=l.length;c<h;c++){const d=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=c}}}}getVertexPosition(e,i){const r=this.geometry,l=r.attributes.position,c=r.morphAttributes.position,h=r.morphTargetsRelative;i.fromBufferAttribute(l,e);const d=this.morphTargetInfluences;if(c&&d){Nc.set(0,0,0);for(let m=0,p=c.length;m<p;m++){const _=d[m],g=c[m];_!==0&&(op.fromBufferAttribute(g,e),h?Nc.addScaledVector(op,_):Nc.addScaledVector(op.sub(i),_))}i.add(Nc)}return i}raycast(e,i){const r=this.geometry,l=this.material,c=this.matrixWorld;l!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),Cc.copy(r.boundingSphere),Cc.applyMatrix4(c),Wr.copy(e.ray).recast(e.near),!(Cc.containsPoint(Wr.origin)===!1&&(Wr.intersectSphere(Cc,fx)===null||Wr.origin.distanceToSquared(fx)>(e.far-e.near)**2))&&(cx.copy(c).invert(),Wr.copy(e.ray).applyMatrix4(cx),!(r.boundingBox!==null&&Wr.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,i,Wr)))}_computeIntersections(e,i,r){let l;const c=this.geometry,h=this.material,d=c.index,m=c.attributes.position,p=c.attributes.uv,_=c.attributes.uv1,g=c.attributes.normal,x=c.groups,y=c.drawRange;if(d!==null)if(Array.isArray(h))for(let T=0,D=x.length;T<D;T++){const M=x[T],S=h[M.materialIndex],L=Math.max(M.start,y.start),U=Math.min(d.count,Math.min(M.start+M.count,y.start+y.count));for(let b=L,F=U;b<F;b+=3){const z=d.getX(b),N=d.getX(b+1),P=d.getX(b+2);l=Oc(this,S,e,r,p,_,g,z,N,P),l&&(l.faceIndex=Math.floor(b/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const T=Math.max(0,y.start),D=Math.min(d.count,y.start+y.count);for(let M=T,S=D;M<S;M+=3){const L=d.getX(M),U=d.getX(M+1),b=d.getX(M+2);l=Oc(this,h,e,r,p,_,g,L,U,b),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}else if(m!==void 0)if(Array.isArray(h))for(let T=0,D=x.length;T<D;T++){const M=x[T],S=h[M.materialIndex],L=Math.max(M.start,y.start),U=Math.min(m.count,Math.min(M.start+M.count,y.start+y.count));for(let b=L,F=U;b<F;b+=3){const z=b,N=b+1,P=b+2;l=Oc(this,S,e,r,p,_,g,z,N,P),l&&(l.faceIndex=Math.floor(b/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const T=Math.max(0,y.start),D=Math.min(m.count,y.start+y.count);for(let M=T,S=D;M<S;M+=3){const L=M,U=M+1,b=M+2;l=Oc(this,h,e,r,p,_,g,L,U,b),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}}}function aT(o,e,i,r,l,c,h,d){let m;if(e.side===ei?m=r.intersectTriangle(h,c,l,!0,d):m=r.intersectTriangle(l,c,h,e.side===vr,d),m===null)return null;Lc.copy(d),Lc.applyMatrix4(o.matrixWorld);const p=i.ray.origin.distanceTo(Lc);return p<i.near||p>i.far?null:{distance:p,point:Lc.clone(),object:o}}function Oc(o,e,i,r,l,c,h,d,m,p){o.getVertexPosition(d,wc),o.getVertexPosition(m,Dc),o.getVertexPosition(p,Uc);const _=aT(o,e,i,r,wc,Dc,Uc,hx);if(_){const g=new $;Ci.getBarycoord(hx,wc,Dc,Uc,g),l&&(_.uv=Ci.getInterpolatedAttribute(l,d,m,p,g,new de)),c&&(_.uv1=Ci.getInterpolatedAttribute(c,d,m,p,g,new de)),h&&(_.normal=Ci.getInterpolatedAttribute(h,d,m,p,g,new $),_.normal.dot(r.direction)>0&&_.normal.multiplyScalar(-1));const x={a:d,b:m,c:p,normal:new $,materialIndex:0};Ci.getNormal(wc,Dc,Uc,x.normal),_.face=x,_.barycoord=g}return _}class ls extends pi{constructor(e=1,i=1,r=1,l=1,c=1,h=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:r,widthSegments:l,heightSegments:c,depthSegments:h};const d=this;l=Math.floor(l),c=Math.floor(c),h=Math.floor(h);const m=[],p=[],_=[],g=[];let x=0,y=0;T("z","y","x",-1,-1,r,i,e,h,c,0),T("z","y","x",1,-1,r,i,-e,h,c,1),T("x","z","y",1,1,e,r,i,l,h,2),T("x","z","y",1,-1,e,r,-i,l,h,3),T("x","y","z",1,-1,e,i,r,l,c,4),T("x","y","z",-1,-1,e,i,-r,l,c,5),this.setIndex(m),this.setAttribute("position",new gn(p,3)),this.setAttribute("normal",new gn(_,3)),this.setAttribute("uv",new gn(g,2));function T(D,M,S,L,U,b,F,z,N,P,R){const C=b/N,I=F/P,nt=b/2,st=F/2,dt=z/2,pt=N+1,q=P+1;let rt=0,Z=0;const tt=new $;for(let ot=0;ot<q;ot++){const wt=ot*I-st;for(let Ft=0;Ft<pt;Ft++){const ie=Ft*C-nt;tt[D]=ie*L,tt[M]=wt*U,tt[S]=dt,p.push(tt.x,tt.y,tt.z),tt[D]=0,tt[M]=0,tt[S]=z>0?1:-1,_.push(tt.x,tt.y,tt.z),g.push(Ft/N),g.push(1-ot/P),rt+=1}}for(let ot=0;ot<P;ot++)for(let wt=0;wt<N;wt++){const Ft=x+wt+pt*ot,ie=x+wt+pt*(ot+1),H=x+(wt+1)+pt*(ot+1),V=x+(wt+1)+pt*ot;m.push(Ft,ie,V),m.push(ie,H,V),Z+=6}d.addGroup(y,Z,R),y+=Z,x+=rt}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ls(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function To(o){const e={};for(const i in o){e[i]={};for(const r in o[i]){const l=o[i][r];l&&(l.isColor||l.isMatrix3||l.isMatrix4||l.isVector2||l.isVector3||l.isVector4||l.isTexture||l.isQuaternion)?l.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][r]=null):e[i][r]=l.clone():Array.isArray(l)?e[i][r]=l.slice():e[i][r]=l}}return e}function Wn(o){const e={};for(let i=0;i<o.length;i++){const r=To(o[i]);for(const l in r)e[l]=r[l]}return e}function rT(o){const e=[];for(let i=0;i<o.length;i++)e.push(o[i].clone());return e}function _S(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Oe.workingColorSpace}const sT={clone:To,merge:Wn};var oT=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,lT=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class xr extends Ao{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=oT,this.fragmentShader=lT,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=To(e.uniforms),this.uniformsGroups=rT(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const h=this.uniforms[l].value;h&&h.isTexture?i.uniforms[l]={type:"t",value:h.toJSON(e).uuid}:h&&h.isColor?i.uniforms[l]={type:"c",value:h.getHex()}:h&&h.isVector2?i.uniforms[l]={type:"v2",value:h.toArray()}:h&&h.isVector3?i.uniforms[l]={type:"v3",value:h.toArray()}:h&&h.isVector4?i.uniforms[l]={type:"v4",value:h.toArray()}:h&&h.isMatrix3?i.uniforms[l]={type:"m3",value:h.toArray()}:h&&h.isMatrix4?i.uniforms[l]={type:"m4",value:h.toArray()}:i.uniforms[l]={value:h}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const r={};for(const l in this.extensions)this.extensions[l]===!0&&(r[l]=!0);return Object.keys(r).length>0&&(i.extensions=r),i}}class vS extends Sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new tn,this.projectionMatrix=new tn,this.projectionMatrixInverse=new tn,this.coordinateSystem=ra,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,i){super.updateWorldMatrix(e,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const dr=new $,dx=new de,px=new de;class Ri extends vS{constructor(e=50,i=1,r=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=Gl*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ol*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Gl*2*Math.atan(Math.tan(Ol*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,r){dr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(dr.x,dr.y).multiplyScalar(-e/dr.z),dr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(dr.x,dr.y).multiplyScalar(-e/dr.z)}getViewSize(e,i){return this.getViewBounds(e,dx,px),i.subVectors(px,dx)}setViewOffset(e,i,r,l,c,h){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=l,this.view.width=c,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(Ol*.5*this.fov)/this.zoom,r=2*i,l=this.aspect*r,c=-.5*l;const h=this.view;if(this.view!==null&&this.view.enabled){const m=h.fullWidth,p=h.fullHeight;c+=h.offsetX*l/m,i-=h.offsetY*r/p,l*=h.width/m,r*=h.height/p}const d=this.filmOffset;d!==0&&(c+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(c,c+l,i,i-r,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const so=-90,oo=1;class uT extends Sn{constructor(e,i,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new Ri(so,oo,e,i);l.layers=this.layers,this.add(l);const c=new Ri(so,oo,e,i);c.layers=this.layers,this.add(c);const h=new Ri(so,oo,e,i);h.layers=this.layers,this.add(h);const d=new Ri(so,oo,e,i);d.layers=this.layers,this.add(d);const m=new Ri(so,oo,e,i);m.layers=this.layers,this.add(m);const p=new Ri(so,oo,e,i);p.layers=this.layers,this.add(p)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[r,l,c,h,d,m]=i;for(const p of i)this.remove(p);if(e===ra)r.up.set(0,1,0),r.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),c.up.set(0,0,-1),c.lookAt(0,1,0),h.up.set(0,0,1),h.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),m.up.set(0,1,0),m.lookAt(0,0,-1);else if(e===$c)r.up.set(0,-1,0),r.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),c.up.set(0,0,1),c.lookAt(0,1,0),h.up.set(0,0,-1),h.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),m.up.set(0,-1,0),m.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const p of i)this.add(p),p.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:l}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[c,h,d,m,p,_]=this.children,g=e.getRenderTarget(),x=e.getActiveCubeFace(),y=e.getActiveMipmapLevel(),T=e.xr.enabled;e.xr.enabled=!1;const D=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,e.setRenderTarget(r,0,l),e.render(i,c),e.setRenderTarget(r,1,l),e.render(i,h),e.setRenderTarget(r,2,l),e.render(i,d),e.setRenderTarget(r,3,l),e.render(i,m),e.setRenderTarget(r,4,l),e.render(i,p),r.texture.generateMipmaps=D,e.setRenderTarget(r,5,l),e.render(i,_),e.setRenderTarget(g,x,y),e.xr.enabled=T,r.texture.needsPMREMUpdate=!0}}class xS extends Hn{constructor(e=[],i=yo,r,l,c,h,d,m,p,_){super(e,i,r,l,c,h,d,m,p,_),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class cT extends ss{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},l=[r,r,r,r,r,r];this.texture=new xS(l),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new ls(5,5,5),c=new xr({name:"CubemapFromEquirect",uniforms:To(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:ei,blending:gr});c.uniforms.tEquirect.value=i;const h=new Fn(l,c),d=i.minFilter;return i.minFilter===ns&&(i.minFilter=ia),new uT(1,10,this).update(e,h),i.minFilter=d,h.geometry.dispose(),h.material.dispose(),this}clear(e,i=!0,r=!0,l=!0){const c=e.getRenderTarget();for(let h=0;h<6;h++)e.setRenderTarget(this,h),e.clear(i,r,l);e.setRenderTarget(c)}}class ki extends Sn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const fT={type:"move"};class lp{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ki,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ki,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new $,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new $),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ki,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new $,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new $),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const r of e.hand.values())this._getHandJoint(i,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,r){let l=null,c=null,h=null;const d=this._targetRay,m=this._grip,p=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(p&&e.hand){h=!0;for(const D of e.hand.values()){const M=i.getJointPose(D,r),S=this._getHandJoint(p,D);M!==null&&(S.matrix.fromArray(M.transform.matrix),S.matrix.decompose(S.position,S.rotation,S.scale),S.matrixWorldNeedsUpdate=!0,S.jointRadius=M.radius),S.visible=M!==null}const _=p.joints["index-finger-tip"],g=p.joints["thumb-tip"],x=_.position.distanceTo(g.position),y=.02,T=.005;p.inputState.pinching&&x>y+T?(p.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!p.inputState.pinching&&x<=y-T&&(p.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else m!==null&&e.gripSpace&&(c=i.getPose(e.gripSpace,r),c!==null&&(m.matrix.fromArray(c.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,c.linearVelocity?(m.hasLinearVelocity=!0,m.linearVelocity.copy(c.linearVelocity)):m.hasLinearVelocity=!1,c.angularVelocity?(m.hasAngularVelocity=!0,m.angularVelocity.copy(c.angularVelocity)):m.hasAngularVelocity=!1));d!==null&&(l=i.getPose(e.targetRaySpace,r),l===null&&c!==null&&(l=c),l!==null&&(d.matrix.fromArray(l.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,l.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(l.linearVelocity)):d.hasLinearVelocity=!1,l.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(l.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(fT)))}return d!==null&&(d.visible=l!==null),m!==null&&(m.visible=c!==null),p!==null&&(p.visible=h!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const r=new ki;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[i.jointName]=r,e.add(r)}return e.joints[i.jointName]}}class xm{constructor(e,i=1,r=1e3){this.isFog=!0,this.name="",this.color=new we(e),this.near=i,this.far=r}clone(){return new xm(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class hT extends Sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new la,this.environmentIntensity=1,this.environmentRotation=new la,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}class dT{constructor(e,i){this.isInterleavedBuffer=!0,this.array=e,this.stride=i,this.count=e!==void 0?e.length/i:0,this.usage=sm,this.updateRanges=[],this.version=0,this.uuid=Na()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,i,r){e*=this.stride,r*=i.stride;for(let l=0,c=this.stride;l<c;l++)this.array[e+l]=i.array[r+l];return this}set(e,i=0){return this.array.set(e,i),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Na()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const i=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Na()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Yn=new $;class ef{constructor(e,i,r,l=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=i,this.offset=r,this.normalized=l}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let i=0,r=this.data.count;i<r;i++)Yn.fromBufferAttribute(this,i),Yn.applyMatrix4(e),this.setXYZ(i,Yn.x,Yn.y,Yn.z);return this}applyNormalMatrix(e){for(let i=0,r=this.count;i<r;i++)Yn.fromBufferAttribute(this,i),Yn.applyNormalMatrix(e),this.setXYZ(i,Yn.x,Yn.y,Yn.z);return this}transformDirection(e){for(let i=0,r=this.count;i<r;i++)Yn.fromBufferAttribute(this,i),Yn.transformDirection(e),this.setXYZ(i,Yn.x,Yn.y,Yn.z);return this}getComponent(e,i){let r=this.array[e*this.data.stride+this.offset+i];return this.normalized&&(r=Gi(r,this.array)),r}setComponent(e,i,r){return this.normalized&&(r=ke(r,this.array)),this.data.array[e*this.data.stride+this.offset+i]=r,this}setX(e,i){return this.normalized&&(i=ke(i,this.array)),this.data.array[e*this.data.stride+this.offset]=i,this}setY(e,i){return this.normalized&&(i=ke(i,this.array)),this.data.array[e*this.data.stride+this.offset+1]=i,this}setZ(e,i){return this.normalized&&(i=ke(i,this.array)),this.data.array[e*this.data.stride+this.offset+2]=i,this}setW(e,i){return this.normalized&&(i=ke(i,this.array)),this.data.array[e*this.data.stride+this.offset+3]=i,this}getX(e){let i=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(i=Gi(i,this.array)),i}getY(e){let i=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(i=Gi(i,this.array)),i}getZ(e){let i=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(i=Gi(i,this.array)),i}getW(e){let i=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(i=Gi(i,this.array)),i}setXY(e,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(i=ke(i,this.array),r=ke(r,this.array)),this.data.array[e+0]=i,this.data.array[e+1]=r,this}setXYZ(e,i,r,l){return e=e*this.data.stride+this.offset,this.normalized&&(i=ke(i,this.array),r=ke(r,this.array),l=ke(l,this.array)),this.data.array[e+0]=i,this.data.array[e+1]=r,this.data.array[e+2]=l,this}setXYZW(e,i,r,l,c){return e=e*this.data.stride+this.offset,this.normalized&&(i=ke(i,this.array),r=ke(r,this.array),l=ke(l,this.array),c=ke(c,this.array)),this.data.array[e+0]=i,this.data.array[e+1]=r,this.data.array[e+2]=l,this.data.array[e+3]=c,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const i=[];for(let r=0;r<this.count;r++){const l=r*this.data.stride+this.offset;for(let c=0;c<this.itemSize;c++)i.push(this.data.array[l+c])}return new Di(new this.array.constructor(i),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new ef(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const i=[];for(let r=0;r<this.count;r++){const l=r*this.data.stride+this.offset;for(let c=0;c<this.itemSize;c++)i.push(this.data.array[l+c])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:i,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class SS extends Ao{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new we(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let lo;const bl=new $,uo=new $,co=new $,fo=new de,Al=new de,yS=new tn,zc=new $,Rl=new $,Pc=new $,mx=new de,up=new de,gx=new de;class pT extends Sn{constructor(e=new SS){if(super(),this.isSprite=!0,this.type="Sprite",lo===void 0){lo=new pi;const i=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),r=new dT(i,5);lo.setIndex([0,1,2,0,2,3]),lo.setAttribute("position",new ef(r,3,0,!1)),lo.setAttribute("uv",new ef(r,2,3,!1))}this.geometry=lo,this.material=e,this.center=new de(.5,.5),this.count=1}raycast(e,i){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),uo.setFromMatrixScale(this.matrixWorld),yS.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),co.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&uo.multiplyScalar(-co.z);const r=this.material.rotation;let l,c;r!==0&&(c=Math.cos(r),l=Math.sin(r));const h=this.center;Ic(zc.set(-.5,-.5,0),co,h,uo,l,c),Ic(Rl.set(.5,-.5,0),co,h,uo,l,c),Ic(Pc.set(.5,.5,0),co,h,uo,l,c),mx.set(0,0),up.set(1,0),gx.set(1,1);let d=e.ray.intersectTriangle(zc,Rl,Pc,!1,bl);if(d===null&&(Ic(Rl.set(-.5,.5,0),co,h,uo,l,c),up.set(0,1),d=e.ray.intersectTriangle(zc,Pc,Rl,!1,bl),d===null))return;const m=e.ray.origin.distanceTo(bl);m<e.near||m>e.far||i.push({distance:m,point:bl.clone(),uv:Ci.getInterpolation(bl,zc,Rl,Pc,mx,up,gx,new de),face:null,object:this})}copy(e,i){return super.copy(e,i),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Ic(o,e,i,r,l,c){fo.subVectors(o,i).addScalar(.5).multiply(r),l!==void 0?(Al.x=c*fo.x-l*fo.y,Al.y=l*fo.x+c*fo.y):Al.copy(fo),o.copy(e),o.x+=Al.x,o.y+=Al.y,o.applyMatrix4(yS)}class mT extends Hn{constructor(e=null,i=1,r=1,l,c,h,d,m,p=di,_=di,g,x){super(null,h,d,m,p,_,l,c,g,x),this.isDataTexture=!0,this.image={data:e,width:i,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class _x extends Di{constructor(e,i,r,l=1){super(e,i,r),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=l}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const ho=new tn,vx=new tn,Bc=[],xx=new os,gT=new tn,Cl=new Fn,wl=new ql;class MS extends Fn{constructor(e,i,r){super(e,i),this.isInstancedMesh=!0,this.instanceMatrix=new _x(new Float32Array(r*16),16),this.instanceColor=null,this.morphTexture=null,this.count=r,this.boundingBox=null,this.boundingSphere=null;for(let l=0;l<r;l++)this.setMatrixAt(l,gT)}computeBoundingBox(){const e=this.geometry,i=this.count;this.boundingBox===null&&(this.boundingBox=new os),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let r=0;r<i;r++)this.getMatrixAt(r,ho),xx.copy(e.boundingBox).applyMatrix4(ho),this.boundingBox.union(xx)}computeBoundingSphere(){const e=this.geometry,i=this.count;this.boundingSphere===null&&(this.boundingSphere=new ql),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let r=0;r<i;r++)this.getMatrixAt(r,ho),wl.copy(e.boundingSphere).applyMatrix4(ho),this.boundingSphere.union(wl)}copy(e,i){return super.copy(e,i),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,i){i.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,i){i.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,i){const r=i.morphTargetInfluences,l=this.morphTexture.source.data.data,c=r.length+1,h=e*c+1;for(let d=0;d<r.length;d++)r[d]=l[h+d]}raycast(e,i){const r=this.matrixWorld,l=this.count;if(Cl.geometry=this.geometry,Cl.material=this.material,Cl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wl.copy(this.boundingSphere),wl.applyMatrix4(r),e.ray.intersectsSphere(wl)!==!1))for(let c=0;c<l;c++){this.getMatrixAt(c,ho),vx.multiplyMatrices(r,ho),Cl.matrixWorld=vx,Cl.raycast(e,Bc);for(let h=0,d=Bc.length;h<d;h++){const m=Bc[h];m.instanceId=c,m.object=this,i.push(m)}Bc.length=0}}setColorAt(e,i){this.instanceColor===null&&(this.instanceColor=new _x(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),i.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,i){i.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,i){const r=i.morphTargetInfluences,l=r.length+1;this.morphTexture===null&&(this.morphTexture=new mT(new Float32Array(l*this.count),l,this.count,dm,aa));const c=this.morphTexture.source.data.data;let h=0;for(let p=0;p<r.length;p++)h+=r[p];const d=this.geometry.morphTargetsRelative?1:1-h,m=l*e;c[m]=d,c.set(r,m+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const cp=new $,_T=new $,vT=new ge;class Qr{constructor(e=new $(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,r,l){return this.normal.set(e,i,r),this.constant=l,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,r){const l=cp.subVectors(r,i).cross(_T.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i){const r=e.delta(cp),l=this.normal.dot(r);if(l===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const c=-(e.start.dot(this.normal)+this.constant)/l;return c<0||c>1?null:i.copy(e.start).addScaledVector(r,c)}intersectsLine(e){const i=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return i<0&&r>0||r<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const r=i||vT.getNormalMatrix(e),l=this.coplanarPoint(cp).applyMatrix4(e),c=this.normal.applyMatrix3(r).normalize();return this.constant=-l.dot(c),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const jr=new ql,xT=new de(.5,.5),Fc=new $;class Sm{constructor(e=new Qr,i=new Qr,r=new Qr,l=new Qr,c=new Qr,h=new Qr){this.planes=[e,i,r,l,c,h]}set(e,i,r,l,c,h){const d=this.planes;return d[0].copy(e),d[1].copy(i),d[2].copy(r),d[3].copy(l),d[4].copy(c),d[5].copy(h),this}copy(e){const i=this.planes;for(let r=0;r<6;r++)i[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,i=ra,r=!1){const l=this.planes,c=e.elements,h=c[0],d=c[1],m=c[2],p=c[3],_=c[4],g=c[5],x=c[6],y=c[7],T=c[8],D=c[9],M=c[10],S=c[11],L=c[12],U=c[13],b=c[14],F=c[15];if(l[0].setComponents(p-h,y-_,S-T,F-L).normalize(),l[1].setComponents(p+h,y+_,S+T,F+L).normalize(),l[2].setComponents(p+d,y+g,S+D,F+U).normalize(),l[3].setComponents(p-d,y-g,S-D,F-U).normalize(),r)l[4].setComponents(m,x,M,b).normalize(),l[5].setComponents(p-m,y-x,S-M,F-b).normalize();else if(l[4].setComponents(p-m,y-x,S-M,F-b).normalize(),i===ra)l[5].setComponents(p+m,y+x,S+M,F+b).normalize();else if(i===$c)l[5].setComponents(m,x,M,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),jr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),jr.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(jr)}intersectsSprite(e){jr.center.set(0,0,0);const i=xT.distanceTo(e.center);return jr.radius=.7071067811865476+i,jr.applyMatrix4(e.matrixWorld),this.intersectsSphere(jr)}intersectsSphere(e){const i=this.planes,r=e.center,l=-e.radius;for(let c=0;c<6;c++)if(i[c].distanceToPoint(r)<l)return!1;return!0}intersectsBox(e){const i=this.planes;for(let r=0;r<6;r++){const l=i[r];if(Fc.x=l.normal.x>0?e.max.x:e.min.x,Fc.y=l.normal.y>0?e.max.y:e.min.y,Fc.z=l.normal.z>0?e.max.z:e.min.z,l.distanceToPoint(Fc)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let r=0;r<6;r++)if(i[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class ST extends Hn{constructor(e,i,r,l,c,h,d,m,p){super(e,i,r,l,c,h,d,m,p),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ES extends Hn{constructor(e,i,r=rs,l,c,h,d=di,m=di,p,_=Fl,g=1){if(_!==Fl&&_!==Hl)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const x={width:e,height:i,depth:g};super(x,l,c,h,d,m,_,r,p),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new vm(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}class ym extends pi{constructor(e=1,i=32,r=0,l=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:i,thetaStart:r,thetaLength:l},i=Math.max(3,i);const c=[],h=[],d=[],m=[],p=new $,_=new de;h.push(0,0,0),d.push(0,0,1),m.push(.5,.5);for(let g=0,x=3;g<=i;g++,x+=3){const y=r+g/i*l;p.x=e*Math.cos(y),p.y=e*Math.sin(y),h.push(p.x,p.y,p.z),d.push(0,0,1),_.x=(h[x]/e+1)/2,_.y=(h[x+1]/e+1)/2,m.push(_.x,_.y)}for(let g=1;g<=i;g++)c.push(g,g+1,0);this.setIndex(c),this.setAttribute("position",new gn(h,3)),this.setAttribute("normal",new gn(d,3)),this.setAttribute("uv",new gn(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ym(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Vl extends pi{constructor(e=1,i=1,r=1,l=32,c=1,h=!1,d=0,m=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:i,height:r,radialSegments:l,heightSegments:c,openEnded:h,thetaStart:d,thetaLength:m};const p=this;l=Math.floor(l),c=Math.floor(c);const _=[],g=[],x=[],y=[];let T=0;const D=[],M=r/2;let S=0;L(),h===!1&&(e>0&&U(!0),i>0&&U(!1)),this.setIndex(_),this.setAttribute("position",new gn(g,3)),this.setAttribute("normal",new gn(x,3)),this.setAttribute("uv",new gn(y,2));function L(){const b=new $,F=new $;let z=0;const N=(i-e)/r;for(let P=0;P<=c;P++){const R=[],C=P/c,I=C*(i-e)+e;for(let nt=0;nt<=l;nt++){const st=nt/l,dt=st*m+d,pt=Math.sin(dt),q=Math.cos(dt);F.x=I*pt,F.y=-C*r+M,F.z=I*q,g.push(F.x,F.y,F.z),b.set(pt,N,q).normalize(),x.push(b.x,b.y,b.z),y.push(st,1-C),R.push(T++)}D.push(R)}for(let P=0;P<l;P++)for(let R=0;R<c;R++){const C=D[R][P],I=D[R+1][P],nt=D[R+1][P+1],st=D[R][P+1];(e>0||R!==0)&&(_.push(C,I,st),z+=3),(i>0||R!==c-1)&&(_.push(I,nt,st),z+=3)}p.addGroup(S,z,0),S+=z}function U(b){const F=T,z=new de,N=new $;let P=0;const R=b===!0?e:i,C=b===!0?1:-1;for(let nt=1;nt<=l;nt++)g.push(0,M*C,0),x.push(0,C,0),y.push(.5,.5),T++;const I=T;for(let nt=0;nt<=l;nt++){const dt=nt/l*m+d,pt=Math.cos(dt),q=Math.sin(dt);N.x=R*q,N.y=M*C,N.z=R*pt,g.push(N.x,N.y,N.z),x.push(0,C,0),z.x=pt*.5+.5,z.y=q*.5*C+.5,y.push(z.x,z.y),T++}for(let nt=0;nt<l;nt++){const st=F+nt,dt=I+nt;b===!0?_.push(dt,dt+1,st):_.push(dt+1,dt,st),P+=3}p.addGroup(S,P,b===!0?1:2),S+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vl(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Mm extends Vl{constructor(e=1,i=1,r=32,l=1,c=!1,h=0,d=Math.PI*2){super(0,e,i,r,l,c,h,d),this.type="ConeGeometry",this.parameters={radius:e,height:i,radialSegments:r,heightSegments:l,openEnded:c,thetaStart:h,thetaLength:d}}static fromJSON(e){return new Mm(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Em extends pi{constructor(e=[],i=[],r=1,l=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:i,radius:r,detail:l};const c=[],h=[];d(l),p(r),_(),this.setAttribute("position",new gn(c,3)),this.setAttribute("normal",new gn(c.slice(),3)),this.setAttribute("uv",new gn(h,2)),l===0?this.computeVertexNormals():this.normalizeNormals();function d(L){const U=new $,b=new $,F=new $;for(let z=0;z<i.length;z+=3)y(i[z+0],U),y(i[z+1],b),y(i[z+2],F),m(U,b,F,L)}function m(L,U,b,F){const z=F+1,N=[];for(let P=0;P<=z;P++){N[P]=[];const R=L.clone().lerp(b,P/z),C=U.clone().lerp(b,P/z),I=z-P;for(let nt=0;nt<=I;nt++)nt===0&&P===z?N[P][nt]=R:N[P][nt]=R.clone().lerp(C,nt/I)}for(let P=0;P<z;P++)for(let R=0;R<2*(z-P)-1;R++){const C=Math.floor(R/2);R%2===0?(x(N[P][C+1]),x(N[P+1][C]),x(N[P][C])):(x(N[P][C+1]),x(N[P+1][C+1]),x(N[P+1][C]))}}function p(L){const U=new $;for(let b=0;b<c.length;b+=3)U.x=c[b+0],U.y=c[b+1],U.z=c[b+2],U.normalize().multiplyScalar(L),c[b+0]=U.x,c[b+1]=U.y,c[b+2]=U.z}function _(){const L=new $;for(let U=0;U<c.length;U+=3){L.x=c[U+0],L.y=c[U+1],L.z=c[U+2];const b=M(L)/2/Math.PI+.5,F=S(L)/Math.PI+.5;h.push(b,1-F)}T(),g()}function g(){for(let L=0;L<h.length;L+=6){const U=h[L+0],b=h[L+2],F=h[L+4],z=Math.max(U,b,F),N=Math.min(U,b,F);z>.9&&N<.1&&(U<.2&&(h[L+0]+=1),b<.2&&(h[L+2]+=1),F<.2&&(h[L+4]+=1))}}function x(L){c.push(L.x,L.y,L.z)}function y(L,U){const b=L*3;U.x=e[b+0],U.y=e[b+1],U.z=e[b+2]}function T(){const L=new $,U=new $,b=new $,F=new $,z=new de,N=new de,P=new de;for(let R=0,C=0;R<c.length;R+=9,C+=6){L.set(c[R+0],c[R+1],c[R+2]),U.set(c[R+3],c[R+4],c[R+5]),b.set(c[R+6],c[R+7],c[R+8]),z.set(h[C+0],h[C+1]),N.set(h[C+2],h[C+3]),P.set(h[C+4],h[C+5]),F.copy(L).add(U).add(b).divideScalar(3);const I=M(F);D(z,C+0,L,I),D(N,C+2,U,I),D(P,C+4,b,I)}}function D(L,U,b,F){F<0&&L.x===1&&(h[U]=L.x-1),b.x===0&&b.z===0&&(h[U]=F/2/Math.PI+.5)}function M(L){return Math.atan2(L.z,-L.x)}function S(L){return Math.atan2(-L.y,Math.sqrt(L.x*L.x+L.z*L.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Em(e.vertices,e.indices,e.radius,e.details)}}class Tm extends Em{constructor(e=1,i=0){const r=(1+Math.sqrt(5))/2,l=1/r,c=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-l,-r,0,-l,r,0,l,-r,0,l,r,-l,-r,0,-l,r,0,l,-r,0,l,r,0,-r,0,-l,r,0,-l,-r,0,l,r,0,l],h=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(c,h,e,i),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:i}}static fromJSON(e){return new Tm(e.radius,e.detail)}}class af extends pi{constructor(e=1,i=1,r=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:r,heightSegments:l};const c=e/2,h=i/2,d=Math.floor(r),m=Math.floor(l),p=d+1,_=m+1,g=e/d,x=i/m,y=[],T=[],D=[],M=[];for(let S=0;S<_;S++){const L=S*x-h;for(let U=0;U<p;U++){const b=U*g-c;T.push(b,-L,0),D.push(0,0,1),M.push(U/d),M.push(1-S/m)}}for(let S=0;S<m;S++)for(let L=0;L<d;L++){const U=L+p*S,b=L+p*(S+1),F=L+1+p*(S+1),z=L+1+p*S;y.push(U,b,z),y.push(b,F,z)}this.setIndex(y),this.setAttribute("position",new gn(T,3)),this.setAttribute("normal",new gn(D,3)),this.setAttribute("uv",new gn(M,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new af(e.width,e.height,e.widthSegments,e.heightSegments)}}class bm extends pi{constructor(e=1,i=32,r=16,l=0,c=Math.PI*2,h=0,d=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:i,heightSegments:r,phiStart:l,phiLength:c,thetaStart:h,thetaLength:d},i=Math.max(3,Math.floor(i)),r=Math.max(2,Math.floor(r));const m=Math.min(h+d,Math.PI);let p=0;const _=[],g=new $,x=new $,y=[],T=[],D=[],M=[];for(let S=0;S<=r;S++){const L=[],U=S/r;let b=0;S===0&&h===0?b=.5/i:S===r&&m===Math.PI&&(b=-.5/i);for(let F=0;F<=i;F++){const z=F/i;g.x=-e*Math.cos(l+z*c)*Math.sin(h+U*d),g.y=e*Math.cos(h+U*d),g.z=e*Math.sin(l+z*c)*Math.sin(h+U*d),T.push(g.x,g.y,g.z),x.copy(g).normalize(),D.push(x.x,x.y,x.z),M.push(z+b,1-U),L.push(p++)}_.push(L)}for(let S=0;S<r;S++)for(let L=0;L<i;L++){const U=_[S][L+1],b=_[S][L],F=_[S+1][L],z=_[S+1][L+1];(S!==0||h>0)&&y.push(U,b,z),(S!==r-1||m<Math.PI)&&y.push(b,F,z)}this.setIndex(y),this.setAttribute("position",new gn(T,3)),this.setAttribute("normal",new gn(D,3)),this.setAttribute("uv",new gn(M,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bm(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class yT extends Ao{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new we(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new we(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=uS,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new la,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class MT extends Ao{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=h1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class ET extends Ao{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class TS extends Sn{constructor(e,i=1){super(),this.isLight=!0,this.type="Light",this.color=new we(e),this.intensity=i}dispose(){}copy(e,i){return super.copy(e,i),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const i=super.toJSON(e);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,this.groundColor!==void 0&&(i.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(i.object.distance=this.distance),this.angle!==void 0&&(i.object.angle=this.angle),this.decay!==void 0&&(i.object.decay=this.decay),this.penumbra!==void 0&&(i.object.penumbra=this.penumbra),this.shadow!==void 0&&(i.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(i.object.target=this.target.uuid),i}}class TT extends TS{constructor(e,i,r){super(e,r),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Sn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new we(i)}copy(e,i){return super.copy(e,i),this.groundColor.copy(e.groundColor),this}}const fp=new tn,Sx=new $,yx=new $;class bT{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new de(512,512),this.mapType=oa,this.map=null,this.mapPass=null,this.matrix=new tn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Sm,this._frameExtents=new de(1,1),this._viewportCount=1,this._viewports=[new ln(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const i=this.camera,r=this.matrix;Sx.setFromMatrixPosition(e.matrixWorld),i.position.copy(Sx),yx.setFromMatrixPosition(e.target.matrixWorld),i.lookAt(yx),i.updateMatrixWorld(),fp.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(fp,i.coordinateSystem,i.reversedDepth),i.reversedDepth?r.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(fp)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class bS extends vS{constructor(e=-1,i=1,r=1,l=-1,c=.1,h=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=r,this.bottom=l,this.near=c,this.far=h,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,r,l,c,h){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=l,this.view.width=c,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let c=r-e,h=r+e,d=l+i,m=l-i;if(this.view!==null&&this.view.enabled){const p=(this.right-this.left)/this.view.fullWidth/this.zoom,_=(this.top-this.bottom)/this.view.fullHeight/this.zoom;c+=p*this.view.offsetX,h=c+p*this.view.width,d-=_*this.view.offsetY,m=d-_*this.view.height}this.projectionMatrix.makeOrthographic(c,h,d,m,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class AT extends bT{constructor(){super(new bS(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class RT extends TS{constructor(e,i){super(e,i),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Sn.DEFAULT_UP),this.updateMatrix(),this.target=new Sn,this.shadow=new AT}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class CT extends Ri{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}function Mx(o,e,i,r){const l=wT(r);switch(i){case rS:return o*e;case dm:return o*e/l.components*l.byteLength;case pm:return o*e/l.components*l.byteLength;case oS:return o*e*2/l.components*l.byteLength;case mm:return o*e*2/l.components*l.byteLength;case sS:return o*e*3/l.components*l.byteLength;case Vi:return o*e*4/l.components*l.byteLength;case gm:return o*e*4/l.components*l.byteLength;case Xc:case qc:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Yc:case Wc:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case zp:case Ip:return Math.max(o,16)*Math.max(e,8)/4;case Op:case Pp:return Math.max(o,8)*Math.max(e,8)/2;case Bp:case Fp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Hp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Gp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Vp:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case kp:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case Xp:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case qp:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case Yp:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case Wp:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case jp:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case Zp:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case Kp:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case Qp:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case Jp:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case $p:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case tm:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case jc:case em:case nm:return Math.ceil(o/4)*Math.ceil(e/4)*16;case lS:case im:return Math.ceil(o/4)*Math.ceil(e/4)*8;case am:case rm:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function wT(o){switch(o){case oa:case nS:return{byteLength:1,components:1};case Il:case iS:case kl:return{byteLength:2,components:1};case fm:case hm:return{byteLength:2,components:4};case rs:case cm:case aa:return{byteLength:4,components:1};case aS:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:um}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=um);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function AS(){let o=null,e=!1,i=null,r=null;function l(c,h){i(c,h),r=o.requestAnimationFrame(l)}return{start:function(){e!==!0&&i!==null&&(r=o.requestAnimationFrame(l),e=!0)},stop:function(){o.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(c){i=c},setContext:function(c){o=c}}}function DT(o){const e=new WeakMap;function i(d,m){const p=d.array,_=d.usage,g=p.byteLength,x=o.createBuffer();o.bindBuffer(m,x),o.bufferData(m,p,_),d.onUploadCallback();let y;if(p instanceof Float32Array)y=o.FLOAT;else if(typeof Float16Array<"u"&&p instanceof Float16Array)y=o.HALF_FLOAT;else if(p instanceof Uint16Array)d.isFloat16BufferAttribute?y=o.HALF_FLOAT:y=o.UNSIGNED_SHORT;else if(p instanceof Int16Array)y=o.SHORT;else if(p instanceof Uint32Array)y=o.UNSIGNED_INT;else if(p instanceof Int32Array)y=o.INT;else if(p instanceof Int8Array)y=o.BYTE;else if(p instanceof Uint8Array)y=o.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)y=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:x,type:y,bytesPerElement:p.BYTES_PER_ELEMENT,version:d.version,size:g}}function r(d,m,p){const _=m.array,g=m.updateRanges;if(o.bindBuffer(p,d),g.length===0)o.bufferSubData(p,0,_);else{g.sort((y,T)=>y.start-T.start);let x=0;for(let y=1;y<g.length;y++){const T=g[x],D=g[y];D.start<=T.start+T.count+1?T.count=Math.max(T.count,D.start+D.count-T.start):(++x,g[x]=D)}g.length=x+1;for(let y=0,T=g.length;y<T;y++){const D=g[y];o.bufferSubData(p,D.start*_.BYTES_PER_ELEMENT,_,D.start,D.count)}m.clearUpdateRanges()}m.onUploadCallback()}function l(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function c(d){d.isInterleavedBufferAttribute&&(d=d.data);const m=e.get(d);m&&(o.deleteBuffer(m.buffer),e.delete(d))}function h(d,m){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const _=e.get(d);(!_||_.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const p=e.get(d);if(p===void 0)e.set(d,i(d,m));else if(p.version<d.version){if(p.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(p.buffer,d,m),p.version=d.version}}return{get:l,remove:c,update:h}}var UT=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,NT=`#ifdef USE_ALPHAHASH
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
#endif`,LT=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,OT=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zT=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,PT=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,IT=`#ifdef USE_AOMAP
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
#endif`,BT=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,FT=`#ifdef USE_BATCHING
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
#endif`,HT=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,GT=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,VT=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,kT=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,XT=`#ifdef USE_IRIDESCENCE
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
#endif`,qT=`#ifdef USE_BUMPMAP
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
#endif`,YT=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,WT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,jT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ZT=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,KT=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,QT=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,JT=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,$T=`#if defined( USE_COLOR_ALPHA )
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
#endif`,tb=`#define PI 3.141592653589793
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
} // validated`,eb=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,nb=`vec3 transformedNormal = objectNormal;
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
#endif`,ib=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ab=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,rb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,sb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ob="gl_FragColor = linearToOutputTexel( gl_FragColor );",lb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ub=`#ifdef USE_ENVMAP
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
#endif`,cb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,fb=`#ifdef USE_ENVMAP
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
#endif`,hb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,db=`#ifdef USE_ENVMAP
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
#endif`,pb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,mb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_b=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,vb=`#ifdef USE_GRADIENTMAP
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
}`,xb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Sb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,yb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Mb=`uniform bool receiveShadow;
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
#endif`,Eb=`#ifdef USE_ENVMAP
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
#endif`,Tb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,bb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ab=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Rb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Cb=`PhysicalMaterial material;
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
#endif`,wb=`struct PhysicalMaterial {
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
}`,Db=`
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
#endif`,Ub=`#if defined( RE_IndirectDiffuse )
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
#endif`,Nb=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Lb=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ob=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zb=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pb=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ib=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Bb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Fb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Hb=`#if defined( USE_POINTS_UV )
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
#endif`,Gb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Vb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,kb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Xb=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,qb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yb=`#ifdef USE_MORPHTARGETS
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
#endif`,Wb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Zb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Kb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,$b=`#ifdef USE_NORMALMAP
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
#endif`,tA=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,eA=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,nA=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iA=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,aA=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,rA=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,sA=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,oA=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,lA=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,uA=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,cA=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,fA=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,hA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pA=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,mA=`float getShadowMask() {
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
}`,gA=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_A=`#ifdef USE_SKINNING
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
#endif`,vA=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,xA=`#ifdef USE_SKINNING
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
#endif`,SA=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,yA=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,MA=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,EA=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,TA=`#ifdef USE_TRANSMISSION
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
#endif`,bA=`#ifdef USE_TRANSMISSION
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
#endif`,AA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,RA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,CA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const DA=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,UA=`uniform sampler2D t2D;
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
}`,NA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,LA=`#ifdef ENVMAP_TYPE_CUBE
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
}`,OA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,PA=`#include <common>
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
}`,IA=`#if DEPTH_PACKING == 3200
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
}`,BA=`#define DISTANCE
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
}`,FA=`#define DISTANCE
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
}`,HA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,GA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,VA=`uniform float scale;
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
}`,kA=`uniform vec3 diffuse;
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
}`,XA=`#include <common>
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
}`,qA=`uniform vec3 diffuse;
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
}`,YA=`#define LAMBERT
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
}`,WA=`#define LAMBERT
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
}`,jA=`#define MATCAP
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
}`,ZA=`#define MATCAP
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
}`,KA=`#define NORMAL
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
}`,QA=`#define NORMAL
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
}`,JA=`#define PHONG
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
}`,$A=`#define PHONG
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
}`,tR=`#define STANDARD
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
}`,eR=`#define STANDARD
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
}`,nR=`#define TOON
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
}`,iR=`#define TOON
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
}`,aR=`uniform float size;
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
}`,rR=`uniform vec3 diffuse;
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
}`,sR=`#include <common>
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
}`,oR=`uniform vec3 color;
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
}`,lR=`uniform float rotation;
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
}`,uR=`uniform vec3 diffuse;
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
}`,_e={alphahash_fragment:UT,alphahash_pars_fragment:NT,alphamap_fragment:LT,alphamap_pars_fragment:OT,alphatest_fragment:zT,alphatest_pars_fragment:PT,aomap_fragment:IT,aomap_pars_fragment:BT,batching_pars_vertex:FT,batching_vertex:HT,begin_vertex:GT,beginnormal_vertex:VT,bsdfs:kT,iridescence_fragment:XT,bumpmap_pars_fragment:qT,clipping_planes_fragment:YT,clipping_planes_pars_fragment:WT,clipping_planes_pars_vertex:jT,clipping_planes_vertex:ZT,color_fragment:KT,color_pars_fragment:QT,color_pars_vertex:JT,color_vertex:$T,common:tb,cube_uv_reflection_fragment:eb,defaultnormal_vertex:nb,displacementmap_pars_vertex:ib,displacementmap_vertex:ab,emissivemap_fragment:rb,emissivemap_pars_fragment:sb,colorspace_fragment:ob,colorspace_pars_fragment:lb,envmap_fragment:ub,envmap_common_pars_fragment:cb,envmap_pars_fragment:fb,envmap_pars_vertex:hb,envmap_physical_pars_fragment:Eb,envmap_vertex:db,fog_vertex:pb,fog_pars_vertex:mb,fog_fragment:gb,fog_pars_fragment:_b,gradientmap_pars_fragment:vb,lightmap_pars_fragment:xb,lights_lambert_fragment:Sb,lights_lambert_pars_fragment:yb,lights_pars_begin:Mb,lights_toon_fragment:Tb,lights_toon_pars_fragment:bb,lights_phong_fragment:Ab,lights_phong_pars_fragment:Rb,lights_physical_fragment:Cb,lights_physical_pars_fragment:wb,lights_fragment_begin:Db,lights_fragment_maps:Ub,lights_fragment_end:Nb,logdepthbuf_fragment:Lb,logdepthbuf_pars_fragment:Ob,logdepthbuf_pars_vertex:zb,logdepthbuf_vertex:Pb,map_fragment:Ib,map_pars_fragment:Bb,map_particle_fragment:Fb,map_particle_pars_fragment:Hb,metalnessmap_fragment:Gb,metalnessmap_pars_fragment:Vb,morphinstance_vertex:kb,morphcolor_vertex:Xb,morphnormal_vertex:qb,morphtarget_pars_vertex:Yb,morphtarget_vertex:Wb,normal_fragment_begin:jb,normal_fragment_maps:Zb,normal_pars_fragment:Kb,normal_pars_vertex:Qb,normal_vertex:Jb,normalmap_pars_fragment:$b,clearcoat_normal_fragment_begin:tA,clearcoat_normal_fragment_maps:eA,clearcoat_pars_fragment:nA,iridescence_pars_fragment:iA,opaque_fragment:aA,packing:rA,premultiplied_alpha_fragment:sA,project_vertex:oA,dithering_fragment:lA,dithering_pars_fragment:uA,roughnessmap_fragment:cA,roughnessmap_pars_fragment:fA,shadowmap_pars_fragment:hA,shadowmap_pars_vertex:dA,shadowmap_vertex:pA,shadowmask_pars_fragment:mA,skinbase_vertex:gA,skinning_pars_vertex:_A,skinning_vertex:vA,skinnormal_vertex:xA,specularmap_fragment:SA,specularmap_pars_fragment:yA,tonemapping_fragment:MA,tonemapping_pars_fragment:EA,transmission_fragment:TA,transmission_pars_fragment:bA,uv_pars_fragment:AA,uv_pars_vertex:RA,uv_vertex:CA,worldpos_vertex:wA,background_vert:DA,background_frag:UA,backgroundCube_vert:NA,backgroundCube_frag:LA,cube_vert:OA,cube_frag:zA,depth_vert:PA,depth_frag:IA,distanceRGBA_vert:BA,distanceRGBA_frag:FA,equirect_vert:HA,equirect_frag:GA,linedashed_vert:VA,linedashed_frag:kA,meshbasic_vert:XA,meshbasic_frag:qA,meshlambert_vert:YA,meshlambert_frag:WA,meshmatcap_vert:jA,meshmatcap_frag:ZA,meshnormal_vert:KA,meshnormal_frag:QA,meshphong_vert:JA,meshphong_frag:$A,meshphysical_vert:tR,meshphysical_frag:eR,meshtoon_vert:nR,meshtoon_frag:iR,points_vert:aR,points_frag:rR,shadow_vert:sR,shadow_frag:oR,sprite_vert:lR,sprite_frag:uR},Bt={common:{diffuse:{value:new we(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ge},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ge}},envmap:{envMap:{value:null},envMapRotation:{value:new ge},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ge},normalScale:{value:new de(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new we(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new we(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0},uvTransform:{value:new ge}},sprite:{diffuse:{value:new we(16777215)},opacity:{value:1},center:{value:new de(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ge},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0}}},na={basic:{uniforms:Wn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.fog]),vertexShader:_e.meshbasic_vert,fragmentShader:_e.meshbasic_frag},lambert:{uniforms:Wn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new we(0)}}]),vertexShader:_e.meshlambert_vert,fragmentShader:_e.meshlambert_frag},phong:{uniforms:Wn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new we(0)},specular:{value:new we(1118481)},shininess:{value:30}}]),vertexShader:_e.meshphong_vert,fragmentShader:_e.meshphong_frag},standard:{uniforms:Wn([Bt.common,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.roughnessmap,Bt.metalnessmap,Bt.fog,Bt.lights,{emissive:{value:new we(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag},toon:{uniforms:Wn([Bt.common,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.gradientmap,Bt.fog,Bt.lights,{emissive:{value:new we(0)}}]),vertexShader:_e.meshtoon_vert,fragmentShader:_e.meshtoon_frag},matcap:{uniforms:Wn([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,{matcap:{value:null}}]),vertexShader:_e.meshmatcap_vert,fragmentShader:_e.meshmatcap_frag},points:{uniforms:Wn([Bt.points,Bt.fog]),vertexShader:_e.points_vert,fragmentShader:_e.points_frag},dashed:{uniforms:Wn([Bt.common,Bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_e.linedashed_vert,fragmentShader:_e.linedashed_frag},depth:{uniforms:Wn([Bt.common,Bt.displacementmap]),vertexShader:_e.depth_vert,fragmentShader:_e.depth_frag},normal:{uniforms:Wn([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,{opacity:{value:1}}]),vertexShader:_e.meshnormal_vert,fragmentShader:_e.meshnormal_frag},sprite:{uniforms:Wn([Bt.sprite,Bt.fog]),vertexShader:_e.sprite_vert,fragmentShader:_e.sprite_frag},background:{uniforms:{uvTransform:{value:new ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_e.background_vert,fragmentShader:_e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ge}},vertexShader:_e.backgroundCube_vert,fragmentShader:_e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_e.cube_vert,fragmentShader:_e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_e.equirect_vert,fragmentShader:_e.equirect_frag},distanceRGBA:{uniforms:Wn([Bt.common,Bt.displacementmap,{referencePosition:{value:new $},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_e.distanceRGBA_vert,fragmentShader:_e.distanceRGBA_frag},shadow:{uniforms:Wn([Bt.lights,Bt.fog,{color:{value:new we(0)},opacity:{value:1}}]),vertexShader:_e.shadow_vert,fragmentShader:_e.shadow_frag}};na.physical={uniforms:Wn([na.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ge},clearcoatNormalScale:{value:new de(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ge},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ge},sheen:{value:0},sheenColor:{value:new we(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ge},transmissionSamplerSize:{value:new de},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ge},attenuationDistance:{value:0},attenuationColor:{value:new we(0)},specularColor:{value:new we(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ge},anisotropyVector:{value:new de},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ge}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag};const Hc={r:0,b:0,g:0},Zr=new la,cR=new tn;function fR(o,e,i,r,l,c,h){const d=new we(0);let m=c===!0?0:1,p,_,g=null,x=0,y=null;function T(U){let b=U.isScene===!0?U.background:null;return b&&b.isTexture&&(b=(U.backgroundBlurriness>0?i:e).get(b)),b}function D(U){let b=!1;const F=T(U);F===null?S(d,m):F&&F.isColor&&(S(F,1),b=!0);const z=o.xr.getEnvironmentBlendMode();z==="additive"?r.buffers.color.setClear(0,0,0,1,h):z==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,h),(o.autoClear||b)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function M(U,b){const F=T(b);F&&(F.isCubeTexture||F.mapping===nf)?(_===void 0&&(_=new Fn(new ls(1,1,1),new xr({name:"BackgroundCubeMaterial",uniforms:To(na.backgroundCube.uniforms),vertexShader:na.backgroundCube.vertexShader,fragmentShader:na.backgroundCube.fragmentShader,side:ei,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),_.geometry.deleteAttribute("normal"),_.geometry.deleteAttribute("uv"),_.onBeforeRender=function(z,N,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(_.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),l.update(_)),Zr.copy(b.backgroundRotation),Zr.x*=-1,Zr.y*=-1,Zr.z*=-1,F.isCubeTexture&&F.isRenderTargetTexture===!1&&(Zr.y*=-1,Zr.z*=-1),_.material.uniforms.envMap.value=F,_.material.uniforms.flipEnvMap.value=F.isCubeTexture&&F.isRenderTargetTexture===!1?-1:1,_.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,_.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,_.material.uniforms.backgroundRotation.value.setFromMatrix4(cR.makeRotationFromEuler(Zr)),_.material.toneMapped=Oe.getTransfer(F.colorSpace)!==Ye,(g!==F||x!==F.version||y!==o.toneMapping)&&(_.material.needsUpdate=!0,g=F,x=F.version,y=o.toneMapping),_.layers.enableAll(),U.unshift(_,_.geometry,_.material,0,0,null)):F&&F.isTexture&&(p===void 0&&(p=new Fn(new af(2,2),new xr({name:"BackgroundMaterial",uniforms:To(na.background.uniforms),vertexShader:na.background.vertexShader,fragmentShader:na.background.fragmentShader,side:vr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),Object.defineProperty(p.material,"map",{get:function(){return this.uniforms.t2D.value}}),l.update(p)),p.material.uniforms.t2D.value=F,p.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,p.material.toneMapped=Oe.getTransfer(F.colorSpace)!==Ye,F.matrixAutoUpdate===!0&&F.updateMatrix(),p.material.uniforms.uvTransform.value.copy(F.matrix),(g!==F||x!==F.version||y!==o.toneMapping)&&(p.material.needsUpdate=!0,g=F,x=F.version,y=o.toneMapping),p.layers.enableAll(),U.unshift(p,p.geometry,p.material,0,0,null))}function S(U,b){U.getRGB(Hc,_S(o)),r.buffers.color.setClear(Hc.r,Hc.g,Hc.b,b,h)}function L(){_!==void 0&&(_.geometry.dispose(),_.material.dispose(),_=void 0),p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0)}return{getClearColor:function(){return d},setClearColor:function(U,b=1){d.set(U),m=b,S(d,m)},getClearAlpha:function(){return m},setClearAlpha:function(U){m=U,S(d,m)},render:D,addToRenderList:M,dispose:L}}function hR(o,e){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),r={},l=x(null);let c=l,h=!1;function d(C,I,nt,st,dt){let pt=!1;const q=g(st,nt,I);c!==q&&(c=q,p(c.object)),pt=y(C,st,nt,dt),pt&&T(C,st,nt,dt),dt!==null&&e.update(dt,o.ELEMENT_ARRAY_BUFFER),(pt||h)&&(h=!1,b(C,I,nt,st),dt!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(dt).buffer))}function m(){return o.createVertexArray()}function p(C){return o.bindVertexArray(C)}function _(C){return o.deleteVertexArray(C)}function g(C,I,nt){const st=nt.wireframe===!0;let dt=r[C.id];dt===void 0&&(dt={},r[C.id]=dt);let pt=dt[I.id];pt===void 0&&(pt={},dt[I.id]=pt);let q=pt[st];return q===void 0&&(q=x(m()),pt[st]=q),q}function x(C){const I=[],nt=[],st=[];for(let dt=0;dt<i;dt++)I[dt]=0,nt[dt]=0,st[dt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:nt,attributeDivisors:st,object:C,attributes:{},index:null}}function y(C,I,nt,st){const dt=c.attributes,pt=I.attributes;let q=0;const rt=nt.getAttributes();for(const Z in rt)if(rt[Z].location>=0){const ot=dt[Z];let wt=pt[Z];if(wt===void 0&&(Z==="instanceMatrix"&&C.instanceMatrix&&(wt=C.instanceMatrix),Z==="instanceColor"&&C.instanceColor&&(wt=C.instanceColor)),ot===void 0||ot.attribute!==wt||wt&&ot.data!==wt.data)return!0;q++}return c.attributesNum!==q||c.index!==st}function T(C,I,nt,st){const dt={},pt=I.attributes;let q=0;const rt=nt.getAttributes();for(const Z in rt)if(rt[Z].location>=0){let ot=pt[Z];ot===void 0&&(Z==="instanceMatrix"&&C.instanceMatrix&&(ot=C.instanceMatrix),Z==="instanceColor"&&C.instanceColor&&(ot=C.instanceColor));const wt={};wt.attribute=ot,ot&&ot.data&&(wt.data=ot.data),dt[Z]=wt,q++}c.attributes=dt,c.attributesNum=q,c.index=st}function D(){const C=c.newAttributes;for(let I=0,nt=C.length;I<nt;I++)C[I]=0}function M(C){S(C,0)}function S(C,I){const nt=c.newAttributes,st=c.enabledAttributes,dt=c.attributeDivisors;nt[C]=1,st[C]===0&&(o.enableVertexAttribArray(C),st[C]=1),dt[C]!==I&&(o.vertexAttribDivisor(C,I),dt[C]=I)}function L(){const C=c.newAttributes,I=c.enabledAttributes;for(let nt=0,st=I.length;nt<st;nt++)I[nt]!==C[nt]&&(o.disableVertexAttribArray(nt),I[nt]=0)}function U(C,I,nt,st,dt,pt,q){q===!0?o.vertexAttribIPointer(C,I,nt,dt,pt):o.vertexAttribPointer(C,I,nt,st,dt,pt)}function b(C,I,nt,st){D();const dt=st.attributes,pt=nt.getAttributes(),q=I.defaultAttributeValues;for(const rt in pt){const Z=pt[rt];if(Z.location>=0){let tt=dt[rt];if(tt===void 0&&(rt==="instanceMatrix"&&C.instanceMatrix&&(tt=C.instanceMatrix),rt==="instanceColor"&&C.instanceColor&&(tt=C.instanceColor)),tt!==void 0){const ot=tt.normalized,wt=tt.itemSize,Ft=e.get(tt);if(Ft===void 0)continue;const ie=Ft.buffer,H=Ft.type,V=Ft.bytesPerElement,ft=H===o.INT||H===o.UNSIGNED_INT||tt.gpuType===cm;if(tt.isInterleavedBufferAttribute){const ct=tt.data,Dt=ct.stride,Ut=tt.offset;if(ct.isInstancedInterleavedBuffer){for(let xt=0;xt<Z.locationSize;xt++)S(Z.location+xt,ct.meshPerAttribute);C.isInstancedMesh!==!0&&st._maxInstanceCount===void 0&&(st._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let xt=0;xt<Z.locationSize;xt++)M(Z.location+xt);o.bindBuffer(o.ARRAY_BUFFER,ie);for(let xt=0;xt<Z.locationSize;xt++)U(Z.location+xt,wt/Z.locationSize,H,ot,Dt*V,(Ut+wt/Z.locationSize*xt)*V,ft)}else{if(tt.isInstancedBufferAttribute){for(let ct=0;ct<Z.locationSize;ct++)S(Z.location+ct,tt.meshPerAttribute);C.isInstancedMesh!==!0&&st._maxInstanceCount===void 0&&(st._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let ct=0;ct<Z.locationSize;ct++)M(Z.location+ct);o.bindBuffer(o.ARRAY_BUFFER,ie);for(let ct=0;ct<Z.locationSize;ct++)U(Z.location+ct,wt/Z.locationSize,H,ot,wt*V,wt/Z.locationSize*ct*V,ft)}}else if(q!==void 0){const ot=q[rt];if(ot!==void 0)switch(ot.length){case 2:o.vertexAttrib2fv(Z.location,ot);break;case 3:o.vertexAttrib3fv(Z.location,ot);break;case 4:o.vertexAttrib4fv(Z.location,ot);break;default:o.vertexAttrib1fv(Z.location,ot)}}}}L()}function F(){P();for(const C in r){const I=r[C];for(const nt in I){const st=I[nt];for(const dt in st)_(st[dt].object),delete st[dt];delete I[nt]}delete r[C]}}function z(C){if(r[C.id]===void 0)return;const I=r[C.id];for(const nt in I){const st=I[nt];for(const dt in st)_(st[dt].object),delete st[dt];delete I[nt]}delete r[C.id]}function N(C){for(const I in r){const nt=r[I];if(nt[C.id]===void 0)continue;const st=nt[C.id];for(const dt in st)_(st[dt].object),delete st[dt];delete nt[C.id]}}function P(){R(),h=!0,c!==l&&(c=l,p(c.object))}function R(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:d,reset:P,resetDefaultState:R,dispose:F,releaseStatesOfGeometry:z,releaseStatesOfProgram:N,initAttributes:D,enableAttribute:M,disableUnusedAttributes:L}}function dR(o,e,i){let r;function l(p){r=p}function c(p,_){o.drawArrays(r,p,_),i.update(_,r,1)}function h(p,_,g){g!==0&&(o.drawArraysInstanced(r,p,_,g),i.update(_,r,g))}function d(p,_,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,p,0,_,0,g);let y=0;for(let T=0;T<g;T++)y+=_[T];i.update(y,r,1)}function m(p,_,g,x){if(g===0)return;const y=e.get("WEBGL_multi_draw");if(y===null)for(let T=0;T<p.length;T++)h(p[T],_[T],x[T]);else{y.multiDrawArraysInstancedWEBGL(r,p,0,_,0,x,0,g);let T=0;for(let D=0;D<g;D++)T+=_[D]*x[D];i.update(T,r,1)}}this.setMode=l,this.render=c,this.renderInstances=h,this.renderMultiDraw=d,this.renderMultiDrawInstances=m}function pR(o,e,i,r){let l;function c(){if(l!==void 0)return l;if(e.has("EXT_texture_filter_anisotropic")===!0){const N=e.get("EXT_texture_filter_anisotropic");l=o.getParameter(N.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function h(N){return!(N!==Vi&&r.convert(N)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(N){const P=N===kl&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(N!==oa&&r.convert(N)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&N!==aa&&!P)}function m(N){if(N==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";N="mediump"}return N==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let p=i.precision!==void 0?i.precision:"highp";const _=m(p);_!==p&&(console.warn("THREE.WebGLRenderer:",p,"not supported, using",_,"instead."),p=_);const g=i.logarithmicDepthBuffer===!0,x=i.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),y=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),T=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),D=o.getParameter(o.MAX_TEXTURE_SIZE),M=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),S=o.getParameter(o.MAX_VERTEX_ATTRIBS),L=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),U=o.getParameter(o.MAX_VARYING_VECTORS),b=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),F=T>0,z=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:c,getMaxPrecision:m,textureFormatReadable:h,textureTypeReadable:d,precision:p,logarithmicDepthBuffer:g,reversedDepthBuffer:x,maxTextures:y,maxVertexTextures:T,maxTextureSize:D,maxCubemapSize:M,maxAttributes:S,maxVertexUniforms:L,maxVaryings:U,maxFragmentUniforms:b,vertexTextures:F,maxSamples:z}}function mR(o){const e=this;let i=null,r=0,l=!1,c=!1;const h=new Qr,d=new ge,m={value:null,needsUpdate:!1};this.uniform=m,this.numPlanes=0,this.numIntersection=0,this.init=function(g,x){const y=g.length!==0||x||r!==0||l;return l=x,r=g.length,y},this.beginShadows=function(){c=!0,_(null)},this.endShadows=function(){c=!1},this.setGlobalState=function(g,x){i=_(g,x,0)},this.setState=function(g,x,y){const T=g.clippingPlanes,D=g.clipIntersection,M=g.clipShadows,S=o.get(g);if(!l||T===null||T.length===0||c&&!M)c?_(null):p();else{const L=c?0:r,U=L*4;let b=S.clippingState||null;m.value=b,b=_(T,x,U,y);for(let F=0;F!==U;++F)b[F]=i[F];S.clippingState=b,this.numIntersection=D?this.numPlanes:0,this.numPlanes+=L}};function p(){m.value!==i&&(m.value=i,m.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function _(g,x,y,T){const D=g!==null?g.length:0;let M=null;if(D!==0){if(M=m.value,T!==!0||M===null){const S=y+D*4,L=x.matrixWorldInverse;d.getNormalMatrix(L),(M===null||M.length<S)&&(M=new Float32Array(S));for(let U=0,b=y;U!==D;++U,b+=4)h.copy(g[U]).applyMatrix4(L,d),h.normal.toArray(M,b),M[b+3]=h.constant}m.value=M,m.needsUpdate=!0}return e.numPlanes=D,e.numIntersection=0,M}}function gR(o){let e=new WeakMap;function i(h,d){return d===Dp?h.mapping=yo:d===Up&&(h.mapping=Mo),h}function r(h){if(h&&h.isTexture){const d=h.mapping;if(d===Dp||d===Up)if(e.has(h)){const m=e.get(h).texture;return i(m,h.mapping)}else{const m=h.image;if(m&&m.height>0){const p=new cT(m.height);return p.fromEquirectangularTexture(o,h),e.set(h,p),h.addEventListener("dispose",l),i(p.texture,h.mapping)}else return null}}return h}function l(h){const d=h.target;d.removeEventListener("dispose",l);const m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function c(){e=new WeakMap}return{get:r,dispose:c}}const mo=4,Ex=[.125,.215,.35,.446,.526,.582],ts=20,hp=new bS,Tx=new we;let dp=null,pp=0,mp=0,gp=!1;const Jr=(1+Math.sqrt(5))/2,po=1/Jr,bx=[new $(-Jr,po,0),new $(Jr,po,0),new $(-po,0,Jr),new $(po,0,Jr),new $(0,Jr,-po),new $(0,Jr,po),new $(-1,1,-1),new $(1,1,-1),new $(-1,1,1),new $(1,1,1)],_R=new $;class Ax{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,i=0,r=.1,l=100,c={}){const{size:h=256,position:d=_R}=c;dp=this._renderer.getRenderTarget(),pp=this._renderer.getActiveCubeFace(),mp=this._renderer.getActiveMipmapLevel(),gp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(h);const m=this._allocateTargets();return m.depthBuffer=!0,this._sceneToCubeUV(e,r,l,m,d),i>0&&this._blur(m,0,0,i),this._applyPMREM(m),this._cleanup(m),m}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wx(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cx(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(dp,pp,mp),this._renderer.xr.enabled=gp,e.scissorTest=!1,Gc(e,0,0,e.width,e.height)}_fromTexture(e,i){e.mapping===yo||e.mapping===Mo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),dp=this._renderer.getRenderTarget(),pp=this._renderer.getActiveCubeFace(),mp=this._renderer.getActiveMipmapLevel(),gp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=i||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,r={magFilter:ia,minFilter:ia,generateMipmaps:!1,type:kl,format:Vi,colorSpace:Eo,depthBuffer:!1},l=Rx(e,i,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Rx(e,i,r);const{_lodMax:c}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=vR(c)),this._blurMaterial=xR(c,e,i)}return l}_compileMaterial(e){const i=new Fn(this._lodPlanes[0],e);this._renderer.compile(i,hp)}_sceneToCubeUV(e,i,r,l,c){const m=new Ri(90,1,i,r),p=[1,-1,1,1,1,1],_=[1,1,1,-1,-1,-1],g=this._renderer,x=g.autoClear,y=g.toneMapping;g.getClearColor(Tx),g.toneMapping=_r,g.autoClear=!1,g.state.buffers.depth.getReversed()&&(g.setRenderTarget(l),g.clearDepth(),g.setRenderTarget(null));const D=new is({name:"PMREM.Background",side:ei,depthWrite:!1,depthTest:!1}),M=new Fn(new ls,D);let S=!1;const L=e.background;L?L.isColor&&(D.color.copy(L),e.background=null,S=!0):(D.color.copy(Tx),S=!0);for(let U=0;U<6;U++){const b=U%3;b===0?(m.up.set(0,p[U],0),m.position.set(c.x,c.y,c.z),m.lookAt(c.x+_[U],c.y,c.z)):b===1?(m.up.set(0,0,p[U]),m.position.set(c.x,c.y,c.z),m.lookAt(c.x,c.y+_[U],c.z)):(m.up.set(0,p[U],0),m.position.set(c.x,c.y,c.z),m.lookAt(c.x,c.y,c.z+_[U]));const F=this._cubeSize;Gc(l,b*F,U>2?F:0,F,F),g.setRenderTarget(l),S&&g.render(M,m),g.render(e,m)}M.geometry.dispose(),M.material.dispose(),g.toneMapping=y,g.autoClear=x,e.background=L}_textureToCubeUV(e,i){const r=this._renderer,l=e.mapping===yo||e.mapping===Mo;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=wx()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Cx());const c=l?this._cubemapMaterial:this._equirectMaterial,h=new Fn(this._lodPlanes[0],c),d=c.uniforms;d.envMap.value=e;const m=this._cubeSize;Gc(i,0,0,3*m,2*m),r.setRenderTarget(i),r.render(h,hp)}_applyPMREM(e){const i=this._renderer,r=i.autoClear;i.autoClear=!1;const l=this._lodPlanes.length;for(let c=1;c<l;c++){const h=Math.sqrt(this._sigmas[c]*this._sigmas[c]-this._sigmas[c-1]*this._sigmas[c-1]),d=bx[(l-c-1)%bx.length];this._blur(e,c-1,c,h,d)}i.autoClear=r}_blur(e,i,r,l,c){const h=this._pingPongRenderTarget;this._halfBlur(e,h,i,r,l,"latitudinal",c),this._halfBlur(h,e,r,r,l,"longitudinal",c)}_halfBlur(e,i,r,l,c,h,d){const m=this._renderer,p=this._blurMaterial;h!=="latitudinal"&&h!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const _=3,g=new Fn(this._lodPlanes[l],p),x=p.uniforms,y=this._sizeLods[r]-1,T=isFinite(c)?Math.PI/(2*y):2*Math.PI/(2*ts-1),D=c/T,M=isFinite(c)?1+Math.floor(_*D):ts;M>ts&&console.warn(`sigmaRadians, ${c}, is too large and will clip, as it requested ${M} samples when the maximum is set to ${ts}`);const S=[];let L=0;for(let N=0;N<ts;++N){const P=N/D,R=Math.exp(-P*P/2);S.push(R),N===0?L+=R:N<M&&(L+=2*R)}for(let N=0;N<S.length;N++)S[N]=S[N]/L;x.envMap.value=e.texture,x.samples.value=M,x.weights.value=S,x.latitudinal.value=h==="latitudinal",d&&(x.poleAxis.value=d);const{_lodMax:U}=this;x.dTheta.value=T,x.mipInt.value=U-r;const b=this._sizeLods[l],F=3*b*(l>U-mo?l-U+mo:0),z=4*(this._cubeSize-b);Gc(i,F,z,3*b,2*b),m.setRenderTarget(i),m.render(g,hp)}}function vR(o){const e=[],i=[],r=[];let l=o;const c=o-mo+1+Ex.length;for(let h=0;h<c;h++){const d=Math.pow(2,l);i.push(d);let m=1/d;h>o-mo?m=Ex[h-o+mo-1]:h===0&&(m=0),r.push(m);const p=1/(d-2),_=-p,g=1+p,x=[_,_,g,_,g,g,_,_,g,g,_,g],y=6,T=6,D=3,M=2,S=1,L=new Float32Array(D*T*y),U=new Float32Array(M*T*y),b=new Float32Array(S*T*y);for(let z=0;z<y;z++){const N=z%3*2/3-1,P=z>2?0:-1,R=[N,P,0,N+2/3,P,0,N+2/3,P+1,0,N,P,0,N+2/3,P+1,0,N,P+1,0];L.set(R,D*T*z),U.set(x,M*T*z);const C=[z,z,z,z,z,z];b.set(C,S*T*z)}const F=new pi;F.setAttribute("position",new Di(L,D)),F.setAttribute("uv",new Di(U,M)),F.setAttribute("faceIndex",new Di(b,S)),e.push(F),l>mo&&l--}return{lodPlanes:e,sizeLods:i,sigmas:r}}function Rx(o,e,i){const r=new ss(o,e,i);return r.texture.mapping=nf,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function Gc(o,e,i,r,l){o.viewport.set(e,i,r,l),o.scissor.set(e,i,r,l)}function xR(o,e,i){const r=new Float32Array(ts),l=new $(0,1,0);return new xr({name:"SphericalGaussianBlur",defines:{n:ts,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:Am(),fragmentShader:`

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
		`,blending:gr,depthTest:!1,depthWrite:!1})}function Cx(){return new xr({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Am(),fragmentShader:`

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
		`,blending:gr,depthTest:!1,depthWrite:!1})}function wx(){return new xr({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Am(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:gr,depthTest:!1,depthWrite:!1})}function Am(){return`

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
	`}function SR(o){let e=new WeakMap,i=null;function r(d){if(d&&d.isTexture){const m=d.mapping,p=m===Dp||m===Up,_=m===yo||m===Mo;if(p||_){let g=e.get(d);const x=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==x)return i===null&&(i=new Ax(o)),g=p?i.fromEquirectangular(d,g):i.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),g.texture;if(g!==void 0)return g.texture;{const y=d.image;return p&&y&&y.height>0||_&&y&&l(y)?(i===null&&(i=new Ax(o)),g=p?i.fromEquirectangular(d):i.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),d.addEventListener("dispose",c),g.texture):null}}}return d}function l(d){let m=0;const p=6;for(let _=0;_<p;_++)d[_]!==void 0&&m++;return m===p}function c(d){const m=d.target;m.removeEventListener("dispose",c);const p=e.get(m);p!==void 0&&(e.delete(m),p.dispose())}function h(){e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:h}}function yR(o){const e={};function i(r){if(e[r]!==void 0)return e[r];let l;switch(r){case"WEBGL_depth_texture":l=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":l=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":l=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":l=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:l=o.getExtension(r)}return e[r]=l,l}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){const l=i(r);return l===null&&vo("THREE.WebGLRenderer: "+r+" extension not supported."),l}}}function MR(o,e,i,r){const l={},c=new WeakMap;function h(g){const x=g.target;x.index!==null&&e.remove(x.index);for(const T in x.attributes)e.remove(x.attributes[T]);x.removeEventListener("dispose",h),delete l[x.id];const y=c.get(x);y&&(e.remove(y),c.delete(x)),r.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,i.memory.geometries--}function d(g,x){return l[x.id]===!0||(x.addEventListener("dispose",h),l[x.id]=!0,i.memory.geometries++),x}function m(g){const x=g.attributes;for(const y in x)e.update(x[y],o.ARRAY_BUFFER)}function p(g){const x=[],y=g.index,T=g.attributes.position;let D=0;if(y!==null){const L=y.array;D=y.version;for(let U=0,b=L.length;U<b;U+=3){const F=L[U+0],z=L[U+1],N=L[U+2];x.push(F,z,z,N,N,F)}}else if(T!==void 0){const L=T.array;D=T.version;for(let U=0,b=L.length/3-1;U<b;U+=3){const F=U+0,z=U+1,N=U+2;x.push(F,z,z,N,N,F)}}else return;const M=new(fS(x)?gS:mS)(x,1);M.version=D;const S=c.get(g);S&&e.remove(S),c.set(g,M)}function _(g){const x=c.get(g);if(x){const y=g.index;y!==null&&x.version<y.version&&p(g)}else p(g);return c.get(g)}return{get:d,update:m,getWireframeAttribute:_}}function ER(o,e,i){let r;function l(x){r=x}let c,h;function d(x){c=x.type,h=x.bytesPerElement}function m(x,y){o.drawElements(r,y,c,x*h),i.update(y,r,1)}function p(x,y,T){T!==0&&(o.drawElementsInstanced(r,y,c,x*h,T),i.update(y,r,T))}function _(x,y,T){if(T===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,y,0,c,x,0,T);let M=0;for(let S=0;S<T;S++)M+=y[S];i.update(M,r,1)}function g(x,y,T,D){if(T===0)return;const M=e.get("WEBGL_multi_draw");if(M===null)for(let S=0;S<x.length;S++)p(x[S]/h,y[S],D[S]);else{M.multiDrawElementsInstancedWEBGL(r,y,0,c,x,0,D,0,T);let S=0;for(let L=0;L<T;L++)S+=y[L]*D[L];i.update(S,r,1)}}this.setMode=l,this.setIndex=d,this.render=m,this.renderInstances=p,this.renderMultiDraw=_,this.renderMultiDrawInstances=g}function TR(o){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(c,h,d){switch(i.calls++,h){case o.TRIANGLES:i.triangles+=d*(c/3);break;case o.LINES:i.lines+=d*(c/2);break;case o.LINE_STRIP:i.lines+=d*(c-1);break;case o.LINE_LOOP:i.lines+=d*c;break;case o.POINTS:i.points+=d*c;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",h);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:l,update:r}}function bR(o,e,i){const r=new WeakMap,l=new ln;function c(h,d,m){const p=h.morphTargetInfluences,_=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,g=_!==void 0?_.length:0;let x=r.get(d);if(x===void 0||x.count!==g){let C=function(){P.dispose(),r.delete(d),d.removeEventListener("dispose",C)};var y=C;x!==void 0&&x.texture.dispose();const T=d.morphAttributes.position!==void 0,D=d.morphAttributes.normal!==void 0,M=d.morphAttributes.color!==void 0,S=d.morphAttributes.position||[],L=d.morphAttributes.normal||[],U=d.morphAttributes.color||[];let b=0;T===!0&&(b=1),D===!0&&(b=2),M===!0&&(b=3);let F=d.attributes.position.count*b,z=1;F>e.maxTextureSize&&(z=Math.ceil(F/e.maxTextureSize),F=e.maxTextureSize);const N=new Float32Array(F*z*4*g),P=new hS(N,F,z,g);P.type=aa,P.needsUpdate=!0;const R=b*4;for(let I=0;I<g;I++){const nt=S[I],st=L[I],dt=U[I],pt=F*z*4*I;for(let q=0;q<nt.count;q++){const rt=q*R;T===!0&&(l.fromBufferAttribute(nt,q),N[pt+rt+0]=l.x,N[pt+rt+1]=l.y,N[pt+rt+2]=l.z,N[pt+rt+3]=0),D===!0&&(l.fromBufferAttribute(st,q),N[pt+rt+4]=l.x,N[pt+rt+5]=l.y,N[pt+rt+6]=l.z,N[pt+rt+7]=0),M===!0&&(l.fromBufferAttribute(dt,q),N[pt+rt+8]=l.x,N[pt+rt+9]=l.y,N[pt+rt+10]=l.z,N[pt+rt+11]=dt.itemSize===4?l.w:1)}}x={count:g,texture:P,size:new de(F,z)},r.set(d,x),d.addEventListener("dispose",C)}if(h.isInstancedMesh===!0&&h.morphTexture!==null)m.getUniforms().setValue(o,"morphTexture",h.morphTexture,i);else{let T=0;for(let M=0;M<p.length;M++)T+=p[M];const D=d.morphTargetsRelative?1:1-T;m.getUniforms().setValue(o,"morphTargetBaseInfluence",D),m.getUniforms().setValue(o,"morphTargetInfluences",p)}m.getUniforms().setValue(o,"morphTargetsTexture",x.texture,i),m.getUniforms().setValue(o,"morphTargetsTextureSize",x.size)}return{update:c}}function AR(o,e,i,r){let l=new WeakMap;function c(m){const p=r.render.frame,_=m.geometry,g=e.get(m,_);if(l.get(g)!==p&&(e.update(g),l.set(g,p)),m.isInstancedMesh&&(m.hasEventListener("dispose",d)===!1&&m.addEventListener("dispose",d),l.get(m)!==p&&(i.update(m.instanceMatrix,o.ARRAY_BUFFER),m.instanceColor!==null&&i.update(m.instanceColor,o.ARRAY_BUFFER),l.set(m,p))),m.isSkinnedMesh){const x=m.skeleton;l.get(x)!==p&&(x.update(),l.set(x,p))}return g}function h(){l=new WeakMap}function d(m){const p=m.target;p.removeEventListener("dispose",d),i.remove(p.instanceMatrix),p.instanceColor!==null&&i.remove(p.instanceColor)}return{update:c,dispose:h}}const RS=new Hn,Dx=new ES(1,1),CS=new hS,wS=new Y1,DS=new xS,Ux=[],Nx=[],Lx=new Float32Array(16),Ox=new Float32Array(9),zx=new Float32Array(4);function Ro(o,e,i){const r=o[0];if(r<=0||r>0)return o;const l=e*i;let c=Ux[l];if(c===void 0&&(c=new Float32Array(l),Ux[l]=c),e!==0){r.toArray(c,0);for(let h=1,d=0;h!==e;++h)d+=i,o[h].toArray(c,d)}return c}function yn(o,e){if(o.length!==e.length)return!1;for(let i=0,r=o.length;i<r;i++)if(o[i]!==e[i])return!1;return!0}function Mn(o,e){for(let i=0,r=e.length;i<r;i++)o[i]=e[i]}function rf(o,e){let i=Nx[e];i===void 0&&(i=new Int32Array(e),Nx[e]=i);for(let r=0;r!==e;++r)i[r]=o.allocateTextureUnit();return i}function RR(o,e){const i=this.cache;i[0]!==e&&(o.uniform1f(this.addr,e),i[0]=e)}function CR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(yn(i,e))return;o.uniform2fv(this.addr,e),Mn(i,e)}}function wR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(yn(i,e))return;o.uniform3fv(this.addr,e),Mn(i,e)}}function DR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(yn(i,e))return;o.uniform4fv(this.addr,e),Mn(i,e)}}function UR(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(yn(i,e))return;o.uniformMatrix2fv(this.addr,!1,e),Mn(i,e)}else{if(yn(i,r))return;zx.set(r),o.uniformMatrix2fv(this.addr,!1,zx),Mn(i,r)}}function NR(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(yn(i,e))return;o.uniformMatrix3fv(this.addr,!1,e),Mn(i,e)}else{if(yn(i,r))return;Ox.set(r),o.uniformMatrix3fv(this.addr,!1,Ox),Mn(i,r)}}function LR(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(yn(i,e))return;o.uniformMatrix4fv(this.addr,!1,e),Mn(i,e)}else{if(yn(i,r))return;Lx.set(r),o.uniformMatrix4fv(this.addr,!1,Lx),Mn(i,r)}}function OR(o,e){const i=this.cache;i[0]!==e&&(o.uniform1i(this.addr,e),i[0]=e)}function zR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(yn(i,e))return;o.uniform2iv(this.addr,e),Mn(i,e)}}function PR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(yn(i,e))return;o.uniform3iv(this.addr,e),Mn(i,e)}}function IR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(yn(i,e))return;o.uniform4iv(this.addr,e),Mn(i,e)}}function BR(o,e){const i=this.cache;i[0]!==e&&(o.uniform1ui(this.addr,e),i[0]=e)}function FR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(yn(i,e))return;o.uniform2uiv(this.addr,e),Mn(i,e)}}function HR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(yn(i,e))return;o.uniform3uiv(this.addr,e),Mn(i,e)}}function GR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(yn(i,e))return;o.uniform4uiv(this.addr,e),Mn(i,e)}}function VR(o,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(o.uniform1i(this.addr,l),r[0]=l);let c;this.type===o.SAMPLER_2D_SHADOW?(Dx.compareFunction=cS,c=Dx):c=RS,i.setTexture2D(e||c,l)}function kR(o,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(o.uniform1i(this.addr,l),r[0]=l),i.setTexture3D(e||wS,l)}function XR(o,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(o.uniform1i(this.addr,l),r[0]=l),i.setTextureCube(e||DS,l)}function qR(o,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(o.uniform1i(this.addr,l),r[0]=l),i.setTexture2DArray(e||CS,l)}function YR(o){switch(o){case 5126:return RR;case 35664:return CR;case 35665:return wR;case 35666:return DR;case 35674:return UR;case 35675:return NR;case 35676:return LR;case 5124:case 35670:return OR;case 35667:case 35671:return zR;case 35668:case 35672:return PR;case 35669:case 35673:return IR;case 5125:return BR;case 36294:return FR;case 36295:return HR;case 36296:return GR;case 35678:case 36198:case 36298:case 36306:case 35682:return VR;case 35679:case 36299:case 36307:return kR;case 35680:case 36300:case 36308:case 36293:return XR;case 36289:case 36303:case 36311:case 36292:return qR}}function WR(o,e){o.uniform1fv(this.addr,e)}function jR(o,e){const i=Ro(e,this.size,2);o.uniform2fv(this.addr,i)}function ZR(o,e){const i=Ro(e,this.size,3);o.uniform3fv(this.addr,i)}function KR(o,e){const i=Ro(e,this.size,4);o.uniform4fv(this.addr,i)}function QR(o,e){const i=Ro(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function JR(o,e){const i=Ro(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function $R(o,e){const i=Ro(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function t2(o,e){o.uniform1iv(this.addr,e)}function e2(o,e){o.uniform2iv(this.addr,e)}function n2(o,e){o.uniform3iv(this.addr,e)}function i2(o,e){o.uniform4iv(this.addr,e)}function a2(o,e){o.uniform1uiv(this.addr,e)}function r2(o,e){o.uniform2uiv(this.addr,e)}function s2(o,e){o.uniform3uiv(this.addr,e)}function o2(o,e){o.uniform4uiv(this.addr,e)}function l2(o,e,i){const r=this.cache,l=e.length,c=rf(i,l);yn(r,c)||(o.uniform1iv(this.addr,c),Mn(r,c));for(let h=0;h!==l;++h)i.setTexture2D(e[h]||RS,c[h])}function u2(o,e,i){const r=this.cache,l=e.length,c=rf(i,l);yn(r,c)||(o.uniform1iv(this.addr,c),Mn(r,c));for(let h=0;h!==l;++h)i.setTexture3D(e[h]||wS,c[h])}function c2(o,e,i){const r=this.cache,l=e.length,c=rf(i,l);yn(r,c)||(o.uniform1iv(this.addr,c),Mn(r,c));for(let h=0;h!==l;++h)i.setTextureCube(e[h]||DS,c[h])}function f2(o,e,i){const r=this.cache,l=e.length,c=rf(i,l);yn(r,c)||(o.uniform1iv(this.addr,c),Mn(r,c));for(let h=0;h!==l;++h)i.setTexture2DArray(e[h]||CS,c[h])}function h2(o){switch(o){case 5126:return WR;case 35664:return jR;case 35665:return ZR;case 35666:return KR;case 35674:return QR;case 35675:return JR;case 35676:return $R;case 5124:case 35670:return t2;case 35667:case 35671:return e2;case 35668:case 35672:return n2;case 35669:case 35673:return i2;case 5125:return a2;case 36294:return r2;case 36295:return s2;case 36296:return o2;case 35678:case 36198:case 36298:case 36306:case 35682:return l2;case 35679:case 36299:case 36307:return u2;case 35680:case 36300:case 36308:case 36293:return c2;case 36289:case 36303:case 36311:case 36292:return f2}}class d2{constructor(e,i,r){this.id=e,this.addr=r,this.cache=[],this.type=i.type,this.setValue=YR(i.type)}}class p2{constructor(e,i,r){this.id=e,this.addr=r,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=h2(i.type)}}class m2{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,r){const l=this.seq;for(let c=0,h=l.length;c!==h;++c){const d=l[c];d.setValue(e,i[d.id],r)}}}const _p=/(\w+)(\])?(\[|\.)?/g;function Px(o,e){o.seq.push(e),o.map[e.id]=e}function g2(o,e,i){const r=o.name,l=r.length;for(_p.lastIndex=0;;){const c=_p.exec(r),h=_p.lastIndex;let d=c[1];const m=c[2]==="]",p=c[3];if(m&&(d=d|0),p===void 0||p==="["&&h+2===l){Px(i,p===void 0?new d2(d,o,e):new p2(d,o,e));break}else{let g=i.map[d];g===void 0&&(g=new m2(d),Px(i,g)),i=g}}}class Zc{constructor(e,i){this.seq=[],this.map={};const r=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let l=0;l<r;++l){const c=e.getActiveUniform(i,l),h=e.getUniformLocation(i,c.name);g2(c,h,this)}}setValue(e,i,r,l){const c=this.map[i];c!==void 0&&c.setValue(e,r,l)}setOptional(e,i,r){const l=i[r];l!==void 0&&this.setValue(e,r,l)}static upload(e,i,r,l){for(let c=0,h=i.length;c!==h;++c){const d=i[c],m=r[d.id];m.needsUpdate!==!1&&d.setValue(e,m.value,l)}}static seqWithValue(e,i){const r=[];for(let l=0,c=e.length;l!==c;++l){const h=e[l];h.id in i&&r.push(h)}return r}}function Ix(o,e,i){const r=o.createShader(e);return o.shaderSource(r,i),o.compileShader(r),r}const _2=37297;let v2=0;function x2(o,e){const i=o.split(`
`),r=[],l=Math.max(e-6,0),c=Math.min(e+6,i.length);for(let h=l;h<c;h++){const d=h+1;r.push(`${d===e?">":" "} ${d}: ${i[h]}`)}return r.join(`
`)}const Bx=new ge;function S2(o){Oe._getMatrix(Bx,Oe.workingColorSpace,o);const e=`mat3( ${Bx.elements.map(i=>i.toFixed(4))} )`;switch(Oe.getTransfer(o)){case Jc:return[e,"LinearTransferOETF"];case Ye:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function Fx(o,e,i){const r=o.getShaderParameter(e,o.COMPILE_STATUS),c=(o.getShaderInfoLog(e)||"").trim();if(r&&c==="")return"";const h=/ERROR: 0:(\d+)/.exec(c);if(h){const d=parseInt(h[1]);return i.toUpperCase()+`

`+c+`

`+x2(o.getShaderSource(e),d)}else return c}function y2(o,e){const i=S2(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function M2(o,e){let i;switch(e){case r1:i="Linear";break;case s1:i="Reinhard";break;case o1:i="Cineon";break;case tS:i="ACESFilmic";break;case u1:i="AgX";break;case c1:i="Neutral";break;case l1:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),i="Linear"}return"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const Vc=new $;function E2(){Oe.getLuminanceCoefficients(Vc);const o=Vc.x.toFixed(4),e=Vc.y.toFixed(4),i=Vc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function T2(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Dl).join(`
`)}function b2(o){const e=[];for(const i in o){const r=o[i];r!==!1&&e.push("#define "+i+" "+r)}return e.join(`
`)}function A2(o,e){const i={},r=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let l=0;l<r;l++){const c=o.getActiveAttrib(e,l),h=c.name;let d=1;c.type===o.FLOAT_MAT2&&(d=2),c.type===o.FLOAT_MAT3&&(d=3),c.type===o.FLOAT_MAT4&&(d=4),i[h]={type:c.type,location:o.getAttribLocation(e,h),locationSize:d}}return i}function Dl(o){return o!==""}function Hx(o,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Gx(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const R2=/^[ \t]*#include +<([\w\d./]+)>/gm;function om(o){return o.replace(R2,w2)}const C2=new Map;function w2(o,e){let i=_e[e];if(i===void 0){const r=C2.get(e);if(r!==void 0)i=_e[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("Can not resolve #include <"+e+">")}return om(i)}const D2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vx(o){return o.replace(D2,U2)}function U2(o,e,i,r){let l="";for(let c=parseInt(e);c<parseInt(i);c++)l+=r.replace(/\[\s*i\s*\]/g,"[ "+c+" ]").replace(/UNROLLED_LOOP_INDEX/g,c);return l}function kx(o){let e=`precision ${o.precision} float;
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
#define LOW_PRECISION`),e}function N2(o){let e="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===Jx?e="SHADOWMAP_TYPE_PCF":o.shadowMapType===BE?e="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===Da&&(e="SHADOWMAP_TYPE_VSM"),e}function L2(o){let e="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case yo:case Mo:e="ENVMAP_TYPE_CUBE";break;case nf:e="ENVMAP_TYPE_CUBE_UV";break}return e}function O2(o){let e="ENVMAP_MODE_REFLECTION";if(o.envMap)switch(o.envMapMode){case Mo:e="ENVMAP_MODE_REFRACTION";break}return e}function z2(o){let e="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case $x:e="ENVMAP_BLENDING_MULTIPLY";break;case i1:e="ENVMAP_BLENDING_MIX";break;case a1:e="ENVMAP_BLENDING_ADD";break}return e}function P2(o){const e=o.envMapCubeUVHeight;if(e===null)return null;const i=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:r,maxMip:i}}function I2(o,e,i,r){const l=o.getContext(),c=i.defines;let h=i.vertexShader,d=i.fragmentShader;const m=N2(i),p=L2(i),_=O2(i),g=z2(i),x=P2(i),y=T2(i),T=b2(c),D=l.createProgram();let M,S,L=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(M=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T].filter(Dl).join(`
`),M.length>0&&(M+=`
`),S=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T].filter(Dl).join(`
`),S.length>0&&(S+=`
`)):(M=[kx(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+_:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+m:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reversedDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Dl).join(`
`),S=[kx(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+p:"",i.envMap?"#define "+_:"",i.envMap?"#define "+g:"",x?"#define CUBEUV_TEXEL_WIDTH "+x.texelWidth:"",x?"#define CUBEUV_TEXEL_HEIGHT "+x.texelHeight:"",x?"#define CUBEUV_MAX_MIP "+x.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+m:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reversedDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==_r?"#define TONE_MAPPING":"",i.toneMapping!==_r?_e.tonemapping_pars_fragment:"",i.toneMapping!==_r?M2("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",_e.colorspace_pars_fragment,y2("linearToOutputTexel",i.outputColorSpace),E2(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(Dl).join(`
`)),h=om(h),h=Hx(h,i),h=Gx(h,i),d=om(d),d=Hx(d,i),d=Gx(d,i),h=Vx(h),d=Vx(d),i.isRawShaderMaterial!==!0&&(L=`#version 300 es
`,M=[y,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,S=["#define varying in",i.glslVersion===Kv?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===Kv?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+S);const U=L+M+h,b=L+S+d,F=Ix(l,l.VERTEX_SHADER,U),z=Ix(l,l.FRAGMENT_SHADER,b);l.attachShader(D,F),l.attachShader(D,z),i.index0AttributeName!==void 0?l.bindAttribLocation(D,0,i.index0AttributeName):i.morphTargets===!0&&l.bindAttribLocation(D,0,"position"),l.linkProgram(D);function N(I){if(o.debug.checkShaderErrors){const nt=l.getProgramInfoLog(D)||"",st=l.getShaderInfoLog(F)||"",dt=l.getShaderInfoLog(z)||"",pt=nt.trim(),q=st.trim(),rt=dt.trim();let Z=!0,tt=!0;if(l.getProgramParameter(D,l.LINK_STATUS)===!1)if(Z=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(l,D,F,z);else{const ot=Fx(l,F,"vertex"),wt=Fx(l,z,"fragment");console.error("THREE.WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(D,l.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+pt+`
`+ot+`
`+wt)}else pt!==""?console.warn("THREE.WebGLProgram: Program Info Log:",pt):(q===""||rt==="")&&(tt=!1);tt&&(I.diagnostics={runnable:Z,programLog:pt,vertexShader:{log:q,prefix:M},fragmentShader:{log:rt,prefix:S}})}l.deleteShader(F),l.deleteShader(z),P=new Zc(l,D),R=A2(l,D)}let P;this.getUniforms=function(){return P===void 0&&N(this),P};let R;this.getAttributes=function(){return R===void 0&&N(this),R};let C=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=l.getProgramParameter(D,_2)),C},this.destroy=function(){r.releaseStatesOfProgram(this),l.deleteProgram(D),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=v2++,this.cacheKey=e,this.usedTimes=1,this.program=D,this.vertexShader=F,this.fragmentShader=z,this}let B2=0;class F2{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const i=e.vertexShader,r=e.fragmentShader,l=this._getShaderStage(i),c=this._getShaderStage(r),h=this._getShaderCacheForMaterial(e);return h.has(l)===!1&&(h.add(l),l.usedTimes++),h.has(c)===!1&&(h.add(c),c.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const r of i)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let r=i.get(e);return r===void 0&&(r=new Set,i.set(e,r)),r}_getShaderStage(e){const i=this.shaderCache;let r=i.get(e);return r===void 0&&(r=new H2(e),i.set(e,r)),r}}class H2{constructor(e){this.id=B2++,this.code=e,this.usedTimes=0}}function G2(o,e,i,r,l,c,h){const d=new dS,m=new F2,p=new Set,_=[],g=l.logarithmicDepthBuffer,x=l.vertexTextures;let y=l.precision;const T={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function D(R){return p.add(R),R===0?"uv":`uv${R}`}function M(R,C,I,nt,st){const dt=nt.fog,pt=st.geometry,q=R.isMeshStandardMaterial?nt.environment:null,rt=(R.isMeshStandardMaterial?i:e).get(R.envMap||q),Z=rt&&rt.mapping===nf?rt.image.height:null,tt=T[R.type];R.precision!==null&&(y=l.getMaxPrecision(R.precision),y!==R.precision&&console.warn("THREE.WebGLProgram.getParameters:",R.precision,"not supported, using",y,"instead."));const ot=pt.morphAttributes.position||pt.morphAttributes.normal||pt.morphAttributes.color,wt=ot!==void 0?ot.length:0;let Ft=0;pt.morphAttributes.position!==void 0&&(Ft=1),pt.morphAttributes.normal!==void 0&&(Ft=2),pt.morphAttributes.color!==void 0&&(Ft=3);let ie,H,V,ft;if(tt){const Te=na[tt];ie=Te.vertexShader,H=Te.fragmentShader}else ie=R.vertexShader,H=R.fragmentShader,m.update(R),V=m.getVertexShaderID(R),ft=m.getFragmentShaderID(R);const ct=o.getRenderTarget(),Dt=o.state.buffers.depth.getReversed(),Ut=st.isInstancedMesh===!0,xt=st.isBatchedMesh===!0,ht=!!R.map,Tt=!!R.matcap,G=!!rt,ve=!!R.aoMap,kt=!!R.lightMap,oe=!!R.bumpMap,Ht=!!R.normalMap,ae=!!R.displacementMap,Gt=!!R.emissiveMap,ue=!!R.metalnessMap,We=!!R.roughnessMap,Ze=R.anisotropy>0,O=R.clearcoat>0,A=R.dispersion>0,it=R.iridescence>0,_t=R.sheen>0,Mt=R.transmission>0,mt=Ze&&!!R.anisotropyMap,Yt=O&&!!R.clearcoatMap,Ct=O&&!!R.clearcoatNormalMap,Kt=O&&!!R.clearcoatRoughnessMap,Jt=it&&!!R.iridescenceMap,At=it&&!!R.iridescenceThicknessMap,zt=_t&&!!R.sheenColorMap,re=_t&&!!R.sheenRoughnessMap,Qt=!!R.specularMap,Pt=!!R.specularColorMap,fe=!!R.specularIntensityMap,X=Mt&&!!R.transmissionMap,Rt=Mt&&!!R.thicknessMap,Lt=!!R.gradientMap,qt=!!R.alphaMap,Et=R.alphaTest>0,St=!!R.alphaHash,Zt=!!R.extensions;let ce=_r;R.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(ce=o.toneMapping);const Xe={shaderID:tt,shaderType:R.type,shaderName:R.name,vertexShader:ie,fragmentShader:H,defines:R.defines,customVertexShaderID:V,customFragmentShaderID:ft,isRawShaderMaterial:R.isRawShaderMaterial===!0,glslVersion:R.glslVersion,precision:y,batching:xt,batchingColor:xt&&st._colorsTexture!==null,instancing:Ut,instancingColor:Ut&&st.instanceColor!==null,instancingMorph:Ut&&st.morphTexture!==null,supportsVertexTextures:x,outputColorSpace:ct===null?o.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:Eo,alphaToCoverage:!!R.alphaToCoverage,map:ht,matcap:Tt,envMap:G,envMapMode:G&&rt.mapping,envMapCubeUVHeight:Z,aoMap:ve,lightMap:kt,bumpMap:oe,normalMap:Ht,displacementMap:x&&ae,emissiveMap:Gt,normalMapObjectSpace:Ht&&R.normalMapType===p1,normalMapTangentSpace:Ht&&R.normalMapType===uS,metalnessMap:ue,roughnessMap:We,anisotropy:Ze,anisotropyMap:mt,clearcoat:O,clearcoatMap:Yt,clearcoatNormalMap:Ct,clearcoatRoughnessMap:Kt,dispersion:A,iridescence:it,iridescenceMap:Jt,iridescenceThicknessMap:At,sheen:_t,sheenColorMap:zt,sheenRoughnessMap:re,specularMap:Qt,specularColorMap:Pt,specularIntensityMap:fe,transmission:Mt,transmissionMap:X,thicknessMap:Rt,gradientMap:Lt,opaque:R.transparent===!1&&R.blending===_o&&R.alphaToCoverage===!1,alphaMap:qt,alphaTest:Et,alphaHash:St,combine:R.combine,mapUv:ht&&D(R.map.channel),aoMapUv:ve&&D(R.aoMap.channel),lightMapUv:kt&&D(R.lightMap.channel),bumpMapUv:oe&&D(R.bumpMap.channel),normalMapUv:Ht&&D(R.normalMap.channel),displacementMapUv:ae&&D(R.displacementMap.channel),emissiveMapUv:Gt&&D(R.emissiveMap.channel),metalnessMapUv:ue&&D(R.metalnessMap.channel),roughnessMapUv:We&&D(R.roughnessMap.channel),anisotropyMapUv:mt&&D(R.anisotropyMap.channel),clearcoatMapUv:Yt&&D(R.clearcoatMap.channel),clearcoatNormalMapUv:Ct&&D(R.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Kt&&D(R.clearcoatRoughnessMap.channel),iridescenceMapUv:Jt&&D(R.iridescenceMap.channel),iridescenceThicknessMapUv:At&&D(R.iridescenceThicknessMap.channel),sheenColorMapUv:zt&&D(R.sheenColorMap.channel),sheenRoughnessMapUv:re&&D(R.sheenRoughnessMap.channel),specularMapUv:Qt&&D(R.specularMap.channel),specularColorMapUv:Pt&&D(R.specularColorMap.channel),specularIntensityMapUv:fe&&D(R.specularIntensityMap.channel),transmissionMapUv:X&&D(R.transmissionMap.channel),thicknessMapUv:Rt&&D(R.thicknessMap.channel),alphaMapUv:qt&&D(R.alphaMap.channel),vertexTangents:!!pt.attributes.tangent&&(Ht||Ze),vertexColors:R.vertexColors,vertexAlphas:R.vertexColors===!0&&!!pt.attributes.color&&pt.attributes.color.itemSize===4,pointsUvs:st.isPoints===!0&&!!pt.attributes.uv&&(ht||qt),fog:!!dt,useFog:R.fog===!0,fogExp2:!!dt&&dt.isFogExp2,flatShading:R.flatShading===!0&&R.wireframe===!1,sizeAttenuation:R.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:Dt,skinning:st.isSkinnedMesh===!0,morphTargets:pt.morphAttributes.position!==void 0,morphNormals:pt.morphAttributes.normal!==void 0,morphColors:pt.morphAttributes.color!==void 0,morphTargetsCount:wt,morphTextureStride:Ft,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numClippingPlanes:h.numPlanes,numClipIntersection:h.numIntersection,dithering:R.dithering,shadowMapEnabled:o.shadowMap.enabled&&I.length>0,shadowMapType:o.shadowMap.type,toneMapping:ce,decodeVideoTexture:ht&&R.map.isVideoTexture===!0&&Oe.getTransfer(R.map.colorSpace)===Ye,decodeVideoTextureEmissive:Gt&&R.emissiveMap.isVideoTexture===!0&&Oe.getTransfer(R.emissiveMap.colorSpace)===Ye,premultipliedAlpha:R.premultipliedAlpha,doubleSided:R.side===Ua,flipSided:R.side===ei,useDepthPacking:R.depthPacking>=0,depthPacking:R.depthPacking||0,index0AttributeName:R.index0AttributeName,extensionClipCullDistance:Zt&&R.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Zt&&R.extensions.multiDraw===!0||xt)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:R.customProgramCacheKey()};return Xe.vertexUv1s=p.has(1),Xe.vertexUv2s=p.has(2),Xe.vertexUv3s=p.has(3),p.clear(),Xe}function S(R){const C=[];if(R.shaderID?C.push(R.shaderID):(C.push(R.customVertexShaderID),C.push(R.customFragmentShaderID)),R.defines!==void 0)for(const I in R.defines)C.push(I),C.push(R.defines[I]);return R.isRawShaderMaterial===!1&&(L(C,R),U(C,R),C.push(o.outputColorSpace)),C.push(R.customProgramCacheKey),C.join()}function L(R,C){R.push(C.precision),R.push(C.outputColorSpace),R.push(C.envMapMode),R.push(C.envMapCubeUVHeight),R.push(C.mapUv),R.push(C.alphaMapUv),R.push(C.lightMapUv),R.push(C.aoMapUv),R.push(C.bumpMapUv),R.push(C.normalMapUv),R.push(C.displacementMapUv),R.push(C.emissiveMapUv),R.push(C.metalnessMapUv),R.push(C.roughnessMapUv),R.push(C.anisotropyMapUv),R.push(C.clearcoatMapUv),R.push(C.clearcoatNormalMapUv),R.push(C.clearcoatRoughnessMapUv),R.push(C.iridescenceMapUv),R.push(C.iridescenceThicknessMapUv),R.push(C.sheenColorMapUv),R.push(C.sheenRoughnessMapUv),R.push(C.specularMapUv),R.push(C.specularColorMapUv),R.push(C.specularIntensityMapUv),R.push(C.transmissionMapUv),R.push(C.thicknessMapUv),R.push(C.combine),R.push(C.fogExp2),R.push(C.sizeAttenuation),R.push(C.morphTargetsCount),R.push(C.morphAttributeCount),R.push(C.numDirLights),R.push(C.numPointLights),R.push(C.numSpotLights),R.push(C.numSpotLightMaps),R.push(C.numHemiLights),R.push(C.numRectAreaLights),R.push(C.numDirLightShadows),R.push(C.numPointLightShadows),R.push(C.numSpotLightShadows),R.push(C.numSpotLightShadowsWithMaps),R.push(C.numLightProbes),R.push(C.shadowMapType),R.push(C.toneMapping),R.push(C.numClippingPlanes),R.push(C.numClipIntersection),R.push(C.depthPacking)}function U(R,C){d.disableAll(),C.supportsVertexTextures&&d.enable(0),C.instancing&&d.enable(1),C.instancingColor&&d.enable(2),C.instancingMorph&&d.enable(3),C.matcap&&d.enable(4),C.envMap&&d.enable(5),C.normalMapObjectSpace&&d.enable(6),C.normalMapTangentSpace&&d.enable(7),C.clearcoat&&d.enable(8),C.iridescence&&d.enable(9),C.alphaTest&&d.enable(10),C.vertexColors&&d.enable(11),C.vertexAlphas&&d.enable(12),C.vertexUv1s&&d.enable(13),C.vertexUv2s&&d.enable(14),C.vertexUv3s&&d.enable(15),C.vertexTangents&&d.enable(16),C.anisotropy&&d.enable(17),C.alphaHash&&d.enable(18),C.batching&&d.enable(19),C.dispersion&&d.enable(20),C.batchingColor&&d.enable(21),C.gradientMap&&d.enable(22),R.push(d.mask),d.disableAll(),C.fog&&d.enable(0),C.useFog&&d.enable(1),C.flatShading&&d.enable(2),C.logarithmicDepthBuffer&&d.enable(3),C.reversedDepthBuffer&&d.enable(4),C.skinning&&d.enable(5),C.morphTargets&&d.enable(6),C.morphNormals&&d.enable(7),C.morphColors&&d.enable(8),C.premultipliedAlpha&&d.enable(9),C.shadowMapEnabled&&d.enable(10),C.doubleSided&&d.enable(11),C.flipSided&&d.enable(12),C.useDepthPacking&&d.enable(13),C.dithering&&d.enable(14),C.transmission&&d.enable(15),C.sheen&&d.enable(16),C.opaque&&d.enable(17),C.pointsUvs&&d.enable(18),C.decodeVideoTexture&&d.enable(19),C.decodeVideoTextureEmissive&&d.enable(20),C.alphaToCoverage&&d.enable(21),R.push(d.mask)}function b(R){const C=T[R.type];let I;if(C){const nt=na[C];I=sT.clone(nt.uniforms)}else I=R.uniforms;return I}function F(R,C){let I;for(let nt=0,st=_.length;nt<st;nt++){const dt=_[nt];if(dt.cacheKey===C){I=dt,++I.usedTimes;break}}return I===void 0&&(I=new I2(o,C,R,c),_.push(I)),I}function z(R){if(--R.usedTimes===0){const C=_.indexOf(R);_[C]=_[_.length-1],_.pop(),R.destroy()}}function N(R){m.remove(R)}function P(){m.dispose()}return{getParameters:M,getProgramCacheKey:S,getUniforms:b,acquireProgram:F,releaseProgram:z,releaseShaderCache:N,programs:_,dispose:P}}function V2(){let o=new WeakMap;function e(h){return o.has(h)}function i(h){let d=o.get(h);return d===void 0&&(d={},o.set(h,d)),d}function r(h){o.delete(h)}function l(h,d,m){o.get(h)[d]=m}function c(){o=new WeakMap}return{has:e,get:i,remove:r,update:l,dispose:c}}function k2(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.z!==e.z?o.z-e.z:o.id-e.id}function Xx(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function qx(){const o=[];let e=0;const i=[],r=[],l=[];function c(){e=0,i.length=0,r.length=0,l.length=0}function h(g,x,y,T,D,M){let S=o[e];return S===void 0?(S={id:g.id,object:g,geometry:x,material:y,groupOrder:T,renderOrder:g.renderOrder,z:D,group:M},o[e]=S):(S.id=g.id,S.object=g,S.geometry=x,S.material=y,S.groupOrder=T,S.renderOrder=g.renderOrder,S.z=D,S.group=M),e++,S}function d(g,x,y,T,D,M){const S=h(g,x,y,T,D,M);y.transmission>0?r.push(S):y.transparent===!0?l.push(S):i.push(S)}function m(g,x,y,T,D,M){const S=h(g,x,y,T,D,M);y.transmission>0?r.unshift(S):y.transparent===!0?l.unshift(S):i.unshift(S)}function p(g,x){i.length>1&&i.sort(g||k2),r.length>1&&r.sort(x||Xx),l.length>1&&l.sort(x||Xx)}function _(){for(let g=e,x=o.length;g<x;g++){const y=o[g];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:i,transmissive:r,transparent:l,init:c,push:d,unshift:m,finish:_,sort:p}}function X2(){let o=new WeakMap;function e(r,l){const c=o.get(r);let h;return c===void 0?(h=new qx,o.set(r,[h])):l>=c.length?(h=new qx,c.push(h)):h=c[l],h}function i(){o=new WeakMap}return{get:e,dispose:i}}function q2(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={direction:new $,color:new we};break;case"SpotLight":i={position:new $,direction:new $,color:new we,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new $,color:new we,distance:0,decay:0};break;case"HemisphereLight":i={direction:new $,skyColor:new we,groundColor:new we};break;case"RectAreaLight":i={color:new we,position:new $,halfWidth:new $,halfHeight:new $};break}return o[e.id]=i,i}}}function Y2(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=i,i}}}let W2=0;function j2(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function Z2(o){const e=new q2,i=Y2(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let p=0;p<9;p++)r.probe.push(new $);const l=new $,c=new tn,h=new tn;function d(p){let _=0,g=0,x=0;for(let R=0;R<9;R++)r.probe[R].set(0,0,0);let y=0,T=0,D=0,M=0,S=0,L=0,U=0,b=0,F=0,z=0,N=0;p.sort(j2);for(let R=0,C=p.length;R<C;R++){const I=p[R],nt=I.color,st=I.intensity,dt=I.distance,pt=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)_+=nt.r*st,g+=nt.g*st,x+=nt.b*st;else if(I.isLightProbe){for(let q=0;q<9;q++)r.probe[q].addScaledVector(I.sh.coefficients[q],st);N++}else if(I.isDirectionalLight){const q=e.get(I);if(q.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const rt=I.shadow,Z=i.get(I);Z.shadowIntensity=rt.intensity,Z.shadowBias=rt.bias,Z.shadowNormalBias=rt.normalBias,Z.shadowRadius=rt.radius,Z.shadowMapSize=rt.mapSize,r.directionalShadow[y]=Z,r.directionalShadowMap[y]=pt,r.directionalShadowMatrix[y]=I.shadow.matrix,L++}r.directional[y]=q,y++}else if(I.isSpotLight){const q=e.get(I);q.position.setFromMatrixPosition(I.matrixWorld),q.color.copy(nt).multiplyScalar(st),q.distance=dt,q.coneCos=Math.cos(I.angle),q.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),q.decay=I.decay,r.spot[D]=q;const rt=I.shadow;if(I.map&&(r.spotLightMap[F]=I.map,F++,rt.updateMatrices(I),I.castShadow&&z++),r.spotLightMatrix[D]=rt.matrix,I.castShadow){const Z=i.get(I);Z.shadowIntensity=rt.intensity,Z.shadowBias=rt.bias,Z.shadowNormalBias=rt.normalBias,Z.shadowRadius=rt.radius,Z.shadowMapSize=rt.mapSize,r.spotShadow[D]=Z,r.spotShadowMap[D]=pt,b++}D++}else if(I.isRectAreaLight){const q=e.get(I);q.color.copy(nt).multiplyScalar(st),q.halfWidth.set(I.width*.5,0,0),q.halfHeight.set(0,I.height*.5,0),r.rectArea[M]=q,M++}else if(I.isPointLight){const q=e.get(I);if(q.color.copy(I.color).multiplyScalar(I.intensity),q.distance=I.distance,q.decay=I.decay,I.castShadow){const rt=I.shadow,Z=i.get(I);Z.shadowIntensity=rt.intensity,Z.shadowBias=rt.bias,Z.shadowNormalBias=rt.normalBias,Z.shadowRadius=rt.radius,Z.shadowMapSize=rt.mapSize,Z.shadowCameraNear=rt.camera.near,Z.shadowCameraFar=rt.camera.far,r.pointShadow[T]=Z,r.pointShadowMap[T]=pt,r.pointShadowMatrix[T]=I.shadow.matrix,U++}r.point[T]=q,T++}else if(I.isHemisphereLight){const q=e.get(I);q.skyColor.copy(I.color).multiplyScalar(st),q.groundColor.copy(I.groundColor).multiplyScalar(st),r.hemi[S]=q,S++}}M>0&&(o.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Bt.LTC_FLOAT_1,r.rectAreaLTC2=Bt.LTC_FLOAT_2):(r.rectAreaLTC1=Bt.LTC_HALF_1,r.rectAreaLTC2=Bt.LTC_HALF_2)),r.ambient[0]=_,r.ambient[1]=g,r.ambient[2]=x;const P=r.hash;(P.directionalLength!==y||P.pointLength!==T||P.spotLength!==D||P.rectAreaLength!==M||P.hemiLength!==S||P.numDirectionalShadows!==L||P.numPointShadows!==U||P.numSpotShadows!==b||P.numSpotMaps!==F||P.numLightProbes!==N)&&(r.directional.length=y,r.spot.length=D,r.rectArea.length=M,r.point.length=T,r.hemi.length=S,r.directionalShadow.length=L,r.directionalShadowMap.length=L,r.pointShadow.length=U,r.pointShadowMap.length=U,r.spotShadow.length=b,r.spotShadowMap.length=b,r.directionalShadowMatrix.length=L,r.pointShadowMatrix.length=U,r.spotLightMatrix.length=b+F-z,r.spotLightMap.length=F,r.numSpotLightShadowsWithMaps=z,r.numLightProbes=N,P.directionalLength=y,P.pointLength=T,P.spotLength=D,P.rectAreaLength=M,P.hemiLength=S,P.numDirectionalShadows=L,P.numPointShadows=U,P.numSpotShadows=b,P.numSpotMaps=F,P.numLightProbes=N,r.version=W2++)}function m(p,_){let g=0,x=0,y=0,T=0,D=0;const M=_.matrixWorldInverse;for(let S=0,L=p.length;S<L;S++){const U=p[S];if(U.isDirectionalLight){const b=r.directional[g];b.direction.setFromMatrixPosition(U.matrixWorld),l.setFromMatrixPosition(U.target.matrixWorld),b.direction.sub(l),b.direction.transformDirection(M),g++}else if(U.isSpotLight){const b=r.spot[y];b.position.setFromMatrixPosition(U.matrixWorld),b.position.applyMatrix4(M),b.direction.setFromMatrixPosition(U.matrixWorld),l.setFromMatrixPosition(U.target.matrixWorld),b.direction.sub(l),b.direction.transformDirection(M),y++}else if(U.isRectAreaLight){const b=r.rectArea[T];b.position.setFromMatrixPosition(U.matrixWorld),b.position.applyMatrix4(M),h.identity(),c.copy(U.matrixWorld),c.premultiply(M),h.extractRotation(c),b.halfWidth.set(U.width*.5,0,0),b.halfHeight.set(0,U.height*.5,0),b.halfWidth.applyMatrix4(h),b.halfHeight.applyMatrix4(h),T++}else if(U.isPointLight){const b=r.point[x];b.position.setFromMatrixPosition(U.matrixWorld),b.position.applyMatrix4(M),x++}else if(U.isHemisphereLight){const b=r.hemi[D];b.direction.setFromMatrixPosition(U.matrixWorld),b.direction.transformDirection(M),D++}}}return{setup:d,setupView:m,state:r}}function Yx(o){const e=new Z2(o),i=[],r=[];function l(_){p.camera=_,i.length=0,r.length=0}function c(_){i.push(_)}function h(_){r.push(_)}function d(){e.setup(i)}function m(_){e.setupView(i,_)}const p={lightsArray:i,shadowsArray:r,camera:null,lights:e,transmissionRenderTarget:{}};return{init:l,state:p,setupLights:d,setupLightsView:m,pushLight:c,pushShadow:h}}function K2(o){let e=new WeakMap;function i(l,c=0){const h=e.get(l);let d;return h===void 0?(d=new Yx(o),e.set(l,[d])):c>=h.length?(d=new Yx(o),h.push(d)):d=h[c],d}function r(){e=new WeakMap}return{get:i,dispose:r}}const Q2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,J2=`uniform sampler2D shadow_pass;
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
}`;function $2(o,e,i){let r=new Sm;const l=new de,c=new de,h=new ln,d=new MT({depthPacking:d1}),m=new ET,p={},_=i.maxTextureSize,g={[vr]:ei,[ei]:vr,[Ua]:Ua},x=new xr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new de},radius:{value:4}},vertexShader:Q2,fragmentShader:J2}),y=x.clone();y.defines.HORIZONTAL_PASS=1;const T=new pi;T.setAttribute("position",new Di(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const D=new Fn(T,x),M=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Jx;let S=this.type;this.render=function(z,N,P){if(M.enabled===!1||M.autoUpdate===!1&&M.needsUpdate===!1||z.length===0)return;const R=o.getRenderTarget(),C=o.getActiveCubeFace(),I=o.getActiveMipmapLevel(),nt=o.state;nt.setBlending(gr),nt.buffers.depth.getReversed()?nt.buffers.color.setClear(0,0,0,0):nt.buffers.color.setClear(1,1,1,1),nt.buffers.depth.setTest(!0),nt.setScissorTest(!1);const st=S!==Da&&this.type===Da,dt=S===Da&&this.type!==Da;for(let pt=0,q=z.length;pt<q;pt++){const rt=z[pt],Z=rt.shadow;if(Z===void 0){console.warn("THREE.WebGLShadowMap:",rt,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;l.copy(Z.mapSize);const tt=Z.getFrameExtents();if(l.multiply(tt),c.copy(Z.mapSize),(l.x>_||l.y>_)&&(l.x>_&&(c.x=Math.floor(_/tt.x),l.x=c.x*tt.x,Z.mapSize.x=c.x),l.y>_&&(c.y=Math.floor(_/tt.y),l.y=c.y*tt.y,Z.mapSize.y=c.y)),Z.map===null||st===!0||dt===!0){const wt=this.type!==Da?{minFilter:di,magFilter:di}:{};Z.map!==null&&Z.map.dispose(),Z.map=new ss(l.x,l.y,wt),Z.map.texture.name=rt.name+".shadowMap",Z.camera.updateProjectionMatrix()}o.setRenderTarget(Z.map),o.clear();const ot=Z.getViewportCount();for(let wt=0;wt<ot;wt++){const Ft=Z.getViewport(wt);h.set(c.x*Ft.x,c.y*Ft.y,c.x*Ft.z,c.y*Ft.w),nt.viewport(h),Z.updateMatrices(rt,wt),r=Z.getFrustum(),b(N,P,Z.camera,rt,this.type)}Z.isPointLightShadow!==!0&&this.type===Da&&L(Z,P),Z.needsUpdate=!1}S=this.type,M.needsUpdate=!1,o.setRenderTarget(R,C,I)};function L(z,N){const P=e.update(D);x.defines.VSM_SAMPLES!==z.blurSamples&&(x.defines.VSM_SAMPLES=z.blurSamples,y.defines.VSM_SAMPLES=z.blurSamples,x.needsUpdate=!0,y.needsUpdate=!0),z.mapPass===null&&(z.mapPass=new ss(l.x,l.y)),x.uniforms.shadow_pass.value=z.map.texture,x.uniforms.resolution.value=z.mapSize,x.uniforms.radius.value=z.radius,o.setRenderTarget(z.mapPass),o.clear(),o.renderBufferDirect(N,null,P,x,D,null),y.uniforms.shadow_pass.value=z.mapPass.texture,y.uniforms.resolution.value=z.mapSize,y.uniforms.radius.value=z.radius,o.setRenderTarget(z.map),o.clear(),o.renderBufferDirect(N,null,P,y,D,null)}function U(z,N,P,R){let C=null;const I=P.isPointLight===!0?z.customDistanceMaterial:z.customDepthMaterial;if(I!==void 0)C=I;else if(C=P.isPointLight===!0?m:d,o.localClippingEnabled&&N.clipShadows===!0&&Array.isArray(N.clippingPlanes)&&N.clippingPlanes.length!==0||N.displacementMap&&N.displacementScale!==0||N.alphaMap&&N.alphaTest>0||N.map&&N.alphaTest>0||N.alphaToCoverage===!0){const nt=C.uuid,st=N.uuid;let dt=p[nt];dt===void 0&&(dt={},p[nt]=dt);let pt=dt[st];pt===void 0&&(pt=C.clone(),dt[st]=pt,N.addEventListener("dispose",F)),C=pt}if(C.visible=N.visible,C.wireframe=N.wireframe,R===Da?C.side=N.shadowSide!==null?N.shadowSide:N.side:C.side=N.shadowSide!==null?N.shadowSide:g[N.side],C.alphaMap=N.alphaMap,C.alphaTest=N.alphaToCoverage===!0?.5:N.alphaTest,C.map=N.map,C.clipShadows=N.clipShadows,C.clippingPlanes=N.clippingPlanes,C.clipIntersection=N.clipIntersection,C.displacementMap=N.displacementMap,C.displacementScale=N.displacementScale,C.displacementBias=N.displacementBias,C.wireframeLinewidth=N.wireframeLinewidth,C.linewidth=N.linewidth,P.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const nt=o.properties.get(C);nt.light=P}return C}function b(z,N,P,R,C){if(z.visible===!1)return;if(z.layers.test(N.layers)&&(z.isMesh||z.isLine||z.isPoints)&&(z.castShadow||z.receiveShadow&&C===Da)&&(!z.frustumCulled||r.intersectsObject(z))){z.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,z.matrixWorld);const st=e.update(z),dt=z.material;if(Array.isArray(dt)){const pt=st.groups;for(let q=0,rt=pt.length;q<rt;q++){const Z=pt[q],tt=dt[Z.materialIndex];if(tt&&tt.visible){const ot=U(z,tt,R,C);z.onBeforeShadow(o,z,N,P,st,ot,Z),o.renderBufferDirect(P,null,st,ot,z,Z),z.onAfterShadow(o,z,N,P,st,ot,Z)}}}else if(dt.visible){const pt=U(z,dt,R,C);z.onBeforeShadow(o,z,N,P,st,pt,null),o.renderBufferDirect(P,null,st,pt,z,null),z.onAfterShadow(o,z,N,P,st,pt,null)}}const nt=z.children;for(let st=0,dt=nt.length;st<dt;st++)b(nt[st],N,P,R,C)}function F(z){z.target.removeEventListener("dispose",F);for(const P in p){const R=p[P],C=z.target.uuid;C in R&&(R[C].dispose(),delete R[C])}}}const tC={[Ep]:Tp,[bp]:Cp,[Ap]:wp,[So]:Rp,[Tp]:Ep,[Cp]:bp,[wp]:Ap,[Rp]:So};function eC(o,e){function i(){let X=!1;const Rt=new ln;let Lt=null;const qt=new ln(0,0,0,0);return{setMask:function(Et){Lt!==Et&&!X&&(o.colorMask(Et,Et,Et,Et),Lt=Et)},setLocked:function(Et){X=Et},setClear:function(Et,St,Zt,ce,Xe){Xe===!0&&(Et*=ce,St*=ce,Zt*=ce),Rt.set(Et,St,Zt,ce),qt.equals(Rt)===!1&&(o.clearColor(Et,St,Zt,ce),qt.copy(Rt))},reset:function(){X=!1,Lt=null,qt.set(-1,0,0,0)}}}function r(){let X=!1,Rt=!1,Lt=null,qt=null,Et=null;return{setReversed:function(St){if(Rt!==St){const Zt=e.get("EXT_clip_control");St?Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.ZERO_TO_ONE_EXT):Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.NEGATIVE_ONE_TO_ONE_EXT),Rt=St;const ce=Et;Et=null,this.setClear(ce)}},getReversed:function(){return Rt},setTest:function(St){St?ct(o.DEPTH_TEST):Dt(o.DEPTH_TEST)},setMask:function(St){Lt!==St&&!X&&(o.depthMask(St),Lt=St)},setFunc:function(St){if(Rt&&(St=tC[St]),qt!==St){switch(St){case Ep:o.depthFunc(o.NEVER);break;case Tp:o.depthFunc(o.ALWAYS);break;case bp:o.depthFunc(o.LESS);break;case So:o.depthFunc(o.LEQUAL);break;case Ap:o.depthFunc(o.EQUAL);break;case Rp:o.depthFunc(o.GEQUAL);break;case Cp:o.depthFunc(o.GREATER);break;case wp:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}qt=St}},setLocked:function(St){X=St},setClear:function(St){Et!==St&&(Rt&&(St=1-St),o.clearDepth(St),Et=St)},reset:function(){X=!1,Lt=null,qt=null,Et=null,Rt=!1}}}function l(){let X=!1,Rt=null,Lt=null,qt=null,Et=null,St=null,Zt=null,ce=null,Xe=null;return{setTest:function(Te){X||(Te?ct(o.STENCIL_TEST):Dt(o.STENCIL_TEST))},setMask:function(Te){Rt!==Te&&!X&&(o.stencilMask(Te),Rt=Te)},setFunc:function(Te,nn,_n){(Lt!==Te||qt!==nn||Et!==_n)&&(o.stencilFunc(Te,nn,_n),Lt=Te,qt=nn,Et=_n)},setOp:function(Te,nn,_n){(St!==Te||Zt!==nn||ce!==_n)&&(o.stencilOp(Te,nn,_n),St=Te,Zt=nn,ce=_n)},setLocked:function(Te){X=Te},setClear:function(Te){Xe!==Te&&(o.clearStencil(Te),Xe=Te)},reset:function(){X=!1,Rt=null,Lt=null,qt=null,Et=null,St=null,Zt=null,ce=null,Xe=null}}}const c=new i,h=new r,d=new l,m=new WeakMap,p=new WeakMap;let _={},g={},x=new WeakMap,y=[],T=null,D=!1,M=null,S=null,L=null,U=null,b=null,F=null,z=null,N=new we(0,0,0),P=0,R=!1,C=null,I=null,nt=null,st=null,dt=null;const pt=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,rt=0;const Z=o.getParameter(o.VERSION);Z.indexOf("WebGL")!==-1?(rt=parseFloat(/^WebGL (\d)/.exec(Z)[1]),q=rt>=1):Z.indexOf("OpenGL ES")!==-1&&(rt=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),q=rt>=2);let tt=null,ot={};const wt=o.getParameter(o.SCISSOR_BOX),Ft=o.getParameter(o.VIEWPORT),ie=new ln().fromArray(wt),H=new ln().fromArray(Ft);function V(X,Rt,Lt,qt){const Et=new Uint8Array(4),St=o.createTexture();o.bindTexture(X,St),o.texParameteri(X,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(X,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let Zt=0;Zt<Lt;Zt++)X===o.TEXTURE_3D||X===o.TEXTURE_2D_ARRAY?o.texImage3D(Rt,0,o.RGBA,1,1,qt,0,o.RGBA,o.UNSIGNED_BYTE,Et):o.texImage2D(Rt+Zt,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Et);return St}const ft={};ft[o.TEXTURE_2D]=V(o.TEXTURE_2D,o.TEXTURE_2D,1),ft[o.TEXTURE_CUBE_MAP]=V(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),ft[o.TEXTURE_2D_ARRAY]=V(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),ft[o.TEXTURE_3D]=V(o.TEXTURE_3D,o.TEXTURE_3D,1,1),c.setClear(0,0,0,1),h.setClear(1),d.setClear(0),ct(o.DEPTH_TEST),h.setFunc(So),oe(!1),Ht(qv),ct(o.CULL_FACE),ve(gr);function ct(X){_[X]!==!0&&(o.enable(X),_[X]=!0)}function Dt(X){_[X]!==!1&&(o.disable(X),_[X]=!1)}function Ut(X,Rt){return g[X]!==Rt?(o.bindFramebuffer(X,Rt),g[X]=Rt,X===o.DRAW_FRAMEBUFFER&&(g[o.FRAMEBUFFER]=Rt),X===o.FRAMEBUFFER&&(g[o.DRAW_FRAMEBUFFER]=Rt),!0):!1}function xt(X,Rt){let Lt=y,qt=!1;if(X){Lt=x.get(Rt),Lt===void 0&&(Lt=[],x.set(Rt,Lt));const Et=X.textures;if(Lt.length!==Et.length||Lt[0]!==o.COLOR_ATTACHMENT0){for(let St=0,Zt=Et.length;St<Zt;St++)Lt[St]=o.COLOR_ATTACHMENT0+St;Lt.length=Et.length,qt=!0}}else Lt[0]!==o.BACK&&(Lt[0]=o.BACK,qt=!0);qt&&o.drawBuffers(Lt)}function ht(X){return T!==X?(o.useProgram(X),T=X,!0):!1}const Tt={[$r]:o.FUNC_ADD,[HE]:o.FUNC_SUBTRACT,[GE]:o.FUNC_REVERSE_SUBTRACT};Tt[VE]=o.MIN,Tt[kE]=o.MAX;const G={[XE]:o.ZERO,[qE]:o.ONE,[YE]:o.SRC_COLOR,[yp]:o.SRC_ALPHA,[JE]:o.SRC_ALPHA_SATURATE,[KE]:o.DST_COLOR,[jE]:o.DST_ALPHA,[WE]:o.ONE_MINUS_SRC_COLOR,[Mp]:o.ONE_MINUS_SRC_ALPHA,[QE]:o.ONE_MINUS_DST_COLOR,[ZE]:o.ONE_MINUS_DST_ALPHA,[$E]:o.CONSTANT_COLOR,[t1]:o.ONE_MINUS_CONSTANT_COLOR,[e1]:o.CONSTANT_ALPHA,[n1]:o.ONE_MINUS_CONSTANT_ALPHA};function ve(X,Rt,Lt,qt,Et,St,Zt,ce,Xe,Te){if(X===gr){D===!0&&(Dt(o.BLEND),D=!1);return}if(D===!1&&(ct(o.BLEND),D=!0),X!==FE){if(X!==M||Te!==R){if((S!==$r||b!==$r)&&(o.blendEquation(o.FUNC_ADD),S=$r,b=$r),Te)switch(X){case _o:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Yv:o.blendFunc(o.ONE,o.ONE);break;case Wv:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case jv:o.blendFuncSeparate(o.DST_COLOR,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case _o:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Yv:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE,o.ONE,o.ONE);break;case Wv:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case jv:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}L=null,U=null,F=null,z=null,N.set(0,0,0),P=0,M=X,R=Te}return}Et=Et||Rt,St=St||Lt,Zt=Zt||qt,(Rt!==S||Et!==b)&&(o.blendEquationSeparate(Tt[Rt],Tt[Et]),S=Rt,b=Et),(Lt!==L||qt!==U||St!==F||Zt!==z)&&(o.blendFuncSeparate(G[Lt],G[qt],G[St],G[Zt]),L=Lt,U=qt,F=St,z=Zt),(ce.equals(N)===!1||Xe!==P)&&(o.blendColor(ce.r,ce.g,ce.b,Xe),N.copy(ce),P=Xe),M=X,R=!1}function kt(X,Rt){X.side===Ua?Dt(o.CULL_FACE):ct(o.CULL_FACE);let Lt=X.side===ei;Rt&&(Lt=!Lt),oe(Lt),X.blending===_o&&X.transparent===!1?ve(gr):ve(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),h.setFunc(X.depthFunc),h.setTest(X.depthTest),h.setMask(X.depthWrite),c.setMask(X.colorWrite);const qt=X.stencilWrite;d.setTest(qt),qt&&(d.setMask(X.stencilWriteMask),d.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),d.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),Gt(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?ct(o.SAMPLE_ALPHA_TO_COVERAGE):Dt(o.SAMPLE_ALPHA_TO_COVERAGE)}function oe(X){C!==X&&(X?o.frontFace(o.CW):o.frontFace(o.CCW),C=X)}function Ht(X){X!==PE?(ct(o.CULL_FACE),X!==I&&(X===qv?o.cullFace(o.BACK):X===IE?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Dt(o.CULL_FACE),I=X}function ae(X){X!==nt&&(q&&o.lineWidth(X),nt=X)}function Gt(X,Rt,Lt){X?(ct(o.POLYGON_OFFSET_FILL),(st!==Rt||dt!==Lt)&&(o.polygonOffset(Rt,Lt),st=Rt,dt=Lt)):Dt(o.POLYGON_OFFSET_FILL)}function ue(X){X?ct(o.SCISSOR_TEST):Dt(o.SCISSOR_TEST)}function We(X){X===void 0&&(X=o.TEXTURE0+pt-1),tt!==X&&(o.activeTexture(X),tt=X)}function Ze(X,Rt,Lt){Lt===void 0&&(tt===null?Lt=o.TEXTURE0+pt-1:Lt=tt);let qt=ot[Lt];qt===void 0&&(qt={type:void 0,texture:void 0},ot[Lt]=qt),(qt.type!==X||qt.texture!==Rt)&&(tt!==Lt&&(o.activeTexture(Lt),tt=Lt),o.bindTexture(X,Rt||ft[X]),qt.type=X,qt.texture=Rt)}function O(){const X=ot[tt];X!==void 0&&X.type!==void 0&&(o.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function A(){try{o.compressedTexImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function it(){try{o.compressedTexImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function _t(){try{o.texSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Mt(){try{o.texSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function mt(){try{o.compressedTexSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Yt(){try{o.compressedTexSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ct(){try{o.texStorage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Kt(){try{o.texStorage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Jt(){try{o.texImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function At(){try{o.texImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function zt(X){ie.equals(X)===!1&&(o.scissor(X.x,X.y,X.z,X.w),ie.copy(X))}function re(X){H.equals(X)===!1&&(o.viewport(X.x,X.y,X.z,X.w),H.copy(X))}function Qt(X,Rt){let Lt=p.get(Rt);Lt===void 0&&(Lt=new WeakMap,p.set(Rt,Lt));let qt=Lt.get(X);qt===void 0&&(qt=o.getUniformBlockIndex(Rt,X.name),Lt.set(X,qt))}function Pt(X,Rt){const qt=p.get(Rt).get(X);m.get(Rt)!==qt&&(o.uniformBlockBinding(Rt,qt,X.__bindingPointIndex),m.set(Rt,qt))}function fe(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),h.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),_={},tt=null,ot={},g={},x=new WeakMap,y=[],T=null,D=!1,M=null,S=null,L=null,U=null,b=null,F=null,z=null,N=new we(0,0,0),P=0,R=!1,C=null,I=null,nt=null,st=null,dt=null,ie.set(0,0,o.canvas.width,o.canvas.height),H.set(0,0,o.canvas.width,o.canvas.height),c.reset(),h.reset(),d.reset()}return{buffers:{color:c,depth:h,stencil:d},enable:ct,disable:Dt,bindFramebuffer:Ut,drawBuffers:xt,useProgram:ht,setBlending:ve,setMaterial:kt,setFlipSided:oe,setCullFace:Ht,setLineWidth:ae,setPolygonOffset:Gt,setScissorTest:ue,activeTexture:We,bindTexture:Ze,unbindTexture:O,compressedTexImage2D:A,compressedTexImage3D:it,texImage2D:Jt,texImage3D:At,updateUBOMapping:Qt,uniformBlockBinding:Pt,texStorage2D:Ct,texStorage3D:Kt,texSubImage2D:_t,texSubImage3D:Mt,compressedTexSubImage2D:mt,compressedTexSubImage3D:Yt,scissor:zt,viewport:re,reset:fe}}function nC(o,e,i,r,l,c,h){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,m=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),p=new de,_=new WeakMap;let g;const x=new WeakMap;let y=!1;try{y=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function T(O,A){return y?new OffscreenCanvas(O,A):tf("canvas")}function D(O,A,it){let _t=1;const Mt=Ze(O);if((Mt.width>it||Mt.height>it)&&(_t=it/Math.max(Mt.width,Mt.height)),_t<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){const mt=Math.floor(_t*Mt.width),Yt=Math.floor(_t*Mt.height);g===void 0&&(g=T(mt,Yt));const Ct=A?T(mt,Yt):g;return Ct.width=mt,Ct.height=Yt,Ct.getContext("2d").drawImage(O,0,0,mt,Yt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Mt.width+"x"+Mt.height+") to ("+mt+"x"+Yt+")."),Ct}else return"data"in O&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Mt.width+"x"+Mt.height+")."),O;return O}function M(O){return O.generateMipmaps}function S(O){o.generateMipmap(O)}function L(O){return O.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?o.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function U(O,A,it,_t,Mt=!1){if(O!==null){if(o[O]!==void 0)return o[O];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let mt=A;if(A===o.RED&&(it===o.FLOAT&&(mt=o.R32F),it===o.HALF_FLOAT&&(mt=o.R16F),it===o.UNSIGNED_BYTE&&(mt=o.R8)),A===o.RED_INTEGER&&(it===o.UNSIGNED_BYTE&&(mt=o.R8UI),it===o.UNSIGNED_SHORT&&(mt=o.R16UI),it===o.UNSIGNED_INT&&(mt=o.R32UI),it===o.BYTE&&(mt=o.R8I),it===o.SHORT&&(mt=o.R16I),it===o.INT&&(mt=o.R32I)),A===o.RG&&(it===o.FLOAT&&(mt=o.RG32F),it===o.HALF_FLOAT&&(mt=o.RG16F),it===o.UNSIGNED_BYTE&&(mt=o.RG8)),A===o.RG_INTEGER&&(it===o.UNSIGNED_BYTE&&(mt=o.RG8UI),it===o.UNSIGNED_SHORT&&(mt=o.RG16UI),it===o.UNSIGNED_INT&&(mt=o.RG32UI),it===o.BYTE&&(mt=o.RG8I),it===o.SHORT&&(mt=o.RG16I),it===o.INT&&(mt=o.RG32I)),A===o.RGB_INTEGER&&(it===o.UNSIGNED_BYTE&&(mt=o.RGB8UI),it===o.UNSIGNED_SHORT&&(mt=o.RGB16UI),it===o.UNSIGNED_INT&&(mt=o.RGB32UI),it===o.BYTE&&(mt=o.RGB8I),it===o.SHORT&&(mt=o.RGB16I),it===o.INT&&(mt=o.RGB32I)),A===o.RGBA_INTEGER&&(it===o.UNSIGNED_BYTE&&(mt=o.RGBA8UI),it===o.UNSIGNED_SHORT&&(mt=o.RGBA16UI),it===o.UNSIGNED_INT&&(mt=o.RGBA32UI),it===o.BYTE&&(mt=o.RGBA8I),it===o.SHORT&&(mt=o.RGBA16I),it===o.INT&&(mt=o.RGBA32I)),A===o.RGB&&it===o.UNSIGNED_INT_5_9_9_9_REV&&(mt=o.RGB9_E5),A===o.RGBA){const Yt=Mt?Jc:Oe.getTransfer(_t);it===o.FLOAT&&(mt=o.RGBA32F),it===o.HALF_FLOAT&&(mt=o.RGBA16F),it===o.UNSIGNED_BYTE&&(mt=Yt===Ye?o.SRGB8_ALPHA8:o.RGBA8),it===o.UNSIGNED_SHORT_4_4_4_4&&(mt=o.RGBA4),it===o.UNSIGNED_SHORT_5_5_5_1&&(mt=o.RGB5_A1)}return(mt===o.R16F||mt===o.R32F||mt===o.RG16F||mt===o.RG32F||mt===o.RGBA16F||mt===o.RGBA32F)&&e.get("EXT_color_buffer_float"),mt}function b(O,A){let it;return O?A===null||A===rs||A===Bl?it=o.DEPTH24_STENCIL8:A===aa?it=o.DEPTH32F_STENCIL8:A===Il&&(it=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===rs||A===Bl?it=o.DEPTH_COMPONENT24:A===aa?it=o.DEPTH_COMPONENT32F:A===Il&&(it=o.DEPTH_COMPONENT16),it}function F(O,A){return M(O)===!0||O.isFramebufferTexture&&O.minFilter!==di&&O.minFilter!==ia?Math.log2(Math.max(A.width,A.height))+1:O.mipmaps!==void 0&&O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?A.mipmaps.length:1}function z(O){const A=O.target;A.removeEventListener("dispose",z),P(A),A.isVideoTexture&&_.delete(A)}function N(O){const A=O.target;A.removeEventListener("dispose",N),C(A)}function P(O){const A=r.get(O);if(A.__webglInit===void 0)return;const it=O.source,_t=x.get(it);if(_t){const Mt=_t[A.__cacheKey];Mt.usedTimes--,Mt.usedTimes===0&&R(O),Object.keys(_t).length===0&&x.delete(it)}r.remove(O)}function R(O){const A=r.get(O);o.deleteTexture(A.__webglTexture);const it=O.source,_t=x.get(it);delete _t[A.__cacheKey],h.memory.textures--}function C(O){const A=r.get(O);if(O.depthTexture&&(O.depthTexture.dispose(),r.remove(O.depthTexture)),O.isWebGLCubeRenderTarget)for(let _t=0;_t<6;_t++){if(Array.isArray(A.__webglFramebuffer[_t]))for(let Mt=0;Mt<A.__webglFramebuffer[_t].length;Mt++)o.deleteFramebuffer(A.__webglFramebuffer[_t][Mt]);else o.deleteFramebuffer(A.__webglFramebuffer[_t]);A.__webglDepthbuffer&&o.deleteRenderbuffer(A.__webglDepthbuffer[_t])}else{if(Array.isArray(A.__webglFramebuffer))for(let _t=0;_t<A.__webglFramebuffer.length;_t++)o.deleteFramebuffer(A.__webglFramebuffer[_t]);else o.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&o.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&o.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let _t=0;_t<A.__webglColorRenderbuffer.length;_t++)A.__webglColorRenderbuffer[_t]&&o.deleteRenderbuffer(A.__webglColorRenderbuffer[_t]);A.__webglDepthRenderbuffer&&o.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const it=O.textures;for(let _t=0,Mt=it.length;_t<Mt;_t++){const mt=r.get(it[_t]);mt.__webglTexture&&(o.deleteTexture(mt.__webglTexture),h.memory.textures--),r.remove(it[_t])}r.remove(O)}let I=0;function nt(){I=0}function st(){const O=I;return O>=l.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+O+" texture units while this GPU supports only "+l.maxTextures),I+=1,O}function dt(O){const A=[];return A.push(O.wrapS),A.push(O.wrapT),A.push(O.wrapR||0),A.push(O.magFilter),A.push(O.minFilter),A.push(O.anisotropy),A.push(O.internalFormat),A.push(O.format),A.push(O.type),A.push(O.generateMipmaps),A.push(O.premultiplyAlpha),A.push(O.flipY),A.push(O.unpackAlignment),A.push(O.colorSpace),A.join()}function pt(O,A){const it=r.get(O);if(O.isVideoTexture&&ue(O),O.isRenderTargetTexture===!1&&O.isExternalTexture!==!0&&O.version>0&&it.__version!==O.version){const _t=O.image;if(_t===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(_t.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ft(it,O,A);return}}else O.isExternalTexture&&(it.__webglTexture=O.sourceTexture?O.sourceTexture:null);i.bindTexture(o.TEXTURE_2D,it.__webglTexture,o.TEXTURE0+A)}function q(O,A){const it=r.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&it.__version!==O.version){ft(it,O,A);return}i.bindTexture(o.TEXTURE_2D_ARRAY,it.__webglTexture,o.TEXTURE0+A)}function rt(O,A){const it=r.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&it.__version!==O.version){ft(it,O,A);return}i.bindTexture(o.TEXTURE_3D,it.__webglTexture,o.TEXTURE0+A)}function Z(O,A){const it=r.get(O);if(O.version>0&&it.__version!==O.version){ct(it,O,A);return}i.bindTexture(o.TEXTURE_CUBE_MAP,it.__webglTexture,o.TEXTURE0+A)}const tt={[Np]:o.REPEAT,[es]:o.CLAMP_TO_EDGE,[Lp]:o.MIRRORED_REPEAT},ot={[di]:o.NEAREST,[f1]:o.NEAREST_MIPMAP_NEAREST,[vc]:o.NEAREST_MIPMAP_LINEAR,[ia]:o.LINEAR,[Gd]:o.LINEAR_MIPMAP_NEAREST,[ns]:o.LINEAR_MIPMAP_LINEAR},wt={[m1]:o.NEVER,[y1]:o.ALWAYS,[g1]:o.LESS,[cS]:o.LEQUAL,[_1]:o.EQUAL,[S1]:o.GEQUAL,[v1]:o.GREATER,[x1]:o.NOTEQUAL};function Ft(O,A){if(A.type===aa&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===ia||A.magFilter===Gd||A.magFilter===vc||A.magFilter===ns||A.minFilter===ia||A.minFilter===Gd||A.minFilter===vc||A.minFilter===ns)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(O,o.TEXTURE_WRAP_S,tt[A.wrapS]),o.texParameteri(O,o.TEXTURE_WRAP_T,tt[A.wrapT]),(O===o.TEXTURE_3D||O===o.TEXTURE_2D_ARRAY)&&o.texParameteri(O,o.TEXTURE_WRAP_R,tt[A.wrapR]),o.texParameteri(O,o.TEXTURE_MAG_FILTER,ot[A.magFilter]),o.texParameteri(O,o.TEXTURE_MIN_FILTER,ot[A.minFilter]),A.compareFunction&&(o.texParameteri(O,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(O,o.TEXTURE_COMPARE_FUNC,wt[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===di||A.minFilter!==vc&&A.minFilter!==ns||A.type===aa&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||r.get(A).__currentAnisotropy){const it=e.get("EXT_texture_filter_anisotropic");o.texParameterf(O,it.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,l.getMaxAnisotropy())),r.get(A).__currentAnisotropy=A.anisotropy}}}function ie(O,A){let it=!1;O.__webglInit===void 0&&(O.__webglInit=!0,A.addEventListener("dispose",z));const _t=A.source;let Mt=x.get(_t);Mt===void 0&&(Mt={},x.set(_t,Mt));const mt=dt(A);if(mt!==O.__cacheKey){Mt[mt]===void 0&&(Mt[mt]={texture:o.createTexture(),usedTimes:0},h.memory.textures++,it=!0),Mt[mt].usedTimes++;const Yt=Mt[O.__cacheKey];Yt!==void 0&&(Mt[O.__cacheKey].usedTimes--,Yt.usedTimes===0&&R(A)),O.__cacheKey=mt,O.__webglTexture=Mt[mt].texture}return it}function H(O,A,it){return Math.floor(Math.floor(O/it)/A)}function V(O,A,it,_t){const mt=O.updateRanges;if(mt.length===0)i.texSubImage2D(o.TEXTURE_2D,0,0,0,A.width,A.height,it,_t,A.data);else{mt.sort((At,zt)=>At.start-zt.start);let Yt=0;for(let At=1;At<mt.length;At++){const zt=mt[Yt],re=mt[At],Qt=zt.start+zt.count,Pt=H(re.start,A.width,4),fe=H(zt.start,A.width,4);re.start<=Qt+1&&Pt===fe&&H(re.start+re.count-1,A.width,4)===Pt?zt.count=Math.max(zt.count,re.start+re.count-zt.start):(++Yt,mt[Yt]=re)}mt.length=Yt+1;const Ct=o.getParameter(o.UNPACK_ROW_LENGTH),Kt=o.getParameter(o.UNPACK_SKIP_PIXELS),Jt=o.getParameter(o.UNPACK_SKIP_ROWS);o.pixelStorei(o.UNPACK_ROW_LENGTH,A.width);for(let At=0,zt=mt.length;At<zt;At++){const re=mt[At],Qt=Math.floor(re.start/4),Pt=Math.ceil(re.count/4),fe=Qt%A.width,X=Math.floor(Qt/A.width),Rt=Pt,Lt=1;o.pixelStorei(o.UNPACK_SKIP_PIXELS,fe),o.pixelStorei(o.UNPACK_SKIP_ROWS,X),i.texSubImage2D(o.TEXTURE_2D,0,fe,X,Rt,Lt,it,_t,A.data)}O.clearUpdateRanges(),o.pixelStorei(o.UNPACK_ROW_LENGTH,Ct),o.pixelStorei(o.UNPACK_SKIP_PIXELS,Kt),o.pixelStorei(o.UNPACK_SKIP_ROWS,Jt)}}function ft(O,A,it){let _t=o.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(_t=o.TEXTURE_2D_ARRAY),A.isData3DTexture&&(_t=o.TEXTURE_3D);const Mt=ie(O,A),mt=A.source;i.bindTexture(_t,O.__webglTexture,o.TEXTURE0+it);const Yt=r.get(mt);if(mt.version!==Yt.__version||Mt===!0){i.activeTexture(o.TEXTURE0+it);const Ct=Oe.getPrimaries(Oe.workingColorSpace),Kt=A.colorSpace===mr?null:Oe.getPrimaries(A.colorSpace),Jt=A.colorSpace===mr||Ct===Kt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,A.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,A.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Jt);let At=D(A.image,!1,l.maxTextureSize);At=We(A,At);const zt=c.convert(A.format,A.colorSpace),re=c.convert(A.type);let Qt=U(A.internalFormat,zt,re,A.colorSpace,A.isVideoTexture);Ft(_t,A);let Pt;const fe=A.mipmaps,X=A.isVideoTexture!==!0,Rt=Yt.__version===void 0||Mt===!0,Lt=mt.dataReady,qt=F(A,At);if(A.isDepthTexture)Qt=b(A.format===Hl,A.type),Rt&&(X?i.texStorage2D(o.TEXTURE_2D,1,Qt,At.width,At.height):i.texImage2D(o.TEXTURE_2D,0,Qt,At.width,At.height,0,zt,re,null));else if(A.isDataTexture)if(fe.length>0){X&&Rt&&i.texStorage2D(o.TEXTURE_2D,qt,Qt,fe[0].width,fe[0].height);for(let Et=0,St=fe.length;Et<St;Et++)Pt=fe[Et],X?Lt&&i.texSubImage2D(o.TEXTURE_2D,Et,0,0,Pt.width,Pt.height,zt,re,Pt.data):i.texImage2D(o.TEXTURE_2D,Et,Qt,Pt.width,Pt.height,0,zt,re,Pt.data);A.generateMipmaps=!1}else X?(Rt&&i.texStorage2D(o.TEXTURE_2D,qt,Qt,At.width,At.height),Lt&&V(A,At,zt,re)):i.texImage2D(o.TEXTURE_2D,0,Qt,At.width,At.height,0,zt,re,At.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){X&&Rt&&i.texStorage3D(o.TEXTURE_2D_ARRAY,qt,Qt,fe[0].width,fe[0].height,At.depth);for(let Et=0,St=fe.length;Et<St;Et++)if(Pt=fe[Et],A.format!==Vi)if(zt!==null)if(X){if(Lt)if(A.layerUpdates.size>0){const Zt=Mx(Pt.width,Pt.height,A.format,A.type);for(const ce of A.layerUpdates){const Xe=Pt.data.subarray(ce*Zt/Pt.data.BYTES_PER_ELEMENT,(ce+1)*Zt/Pt.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Et,0,0,ce,Pt.width,Pt.height,1,zt,Xe)}A.clearLayerUpdates()}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Et,0,0,0,Pt.width,Pt.height,At.depth,zt,Pt.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,Et,Qt,Pt.width,Pt.height,At.depth,0,Pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else X?Lt&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,Et,0,0,0,Pt.width,Pt.height,At.depth,zt,re,Pt.data):i.texImage3D(o.TEXTURE_2D_ARRAY,Et,Qt,Pt.width,Pt.height,At.depth,0,zt,re,Pt.data)}else{X&&Rt&&i.texStorage2D(o.TEXTURE_2D,qt,Qt,fe[0].width,fe[0].height);for(let Et=0,St=fe.length;Et<St;Et++)Pt=fe[Et],A.format!==Vi?zt!==null?X?Lt&&i.compressedTexSubImage2D(o.TEXTURE_2D,Et,0,0,Pt.width,Pt.height,zt,Pt.data):i.compressedTexImage2D(o.TEXTURE_2D,Et,Qt,Pt.width,Pt.height,0,Pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):X?Lt&&i.texSubImage2D(o.TEXTURE_2D,Et,0,0,Pt.width,Pt.height,zt,re,Pt.data):i.texImage2D(o.TEXTURE_2D,Et,Qt,Pt.width,Pt.height,0,zt,re,Pt.data)}else if(A.isDataArrayTexture)if(X){if(Rt&&i.texStorage3D(o.TEXTURE_2D_ARRAY,qt,Qt,At.width,At.height,At.depth),Lt)if(A.layerUpdates.size>0){const Et=Mx(At.width,At.height,A.format,A.type);for(const St of A.layerUpdates){const Zt=At.data.subarray(St*Et/At.data.BYTES_PER_ELEMENT,(St+1)*Et/At.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,St,At.width,At.height,1,zt,re,Zt)}A.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,At.width,At.height,At.depth,zt,re,At.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,Qt,At.width,At.height,At.depth,0,zt,re,At.data);else if(A.isData3DTexture)X?(Rt&&i.texStorage3D(o.TEXTURE_3D,qt,Qt,At.width,At.height,At.depth),Lt&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,At.width,At.height,At.depth,zt,re,At.data)):i.texImage3D(o.TEXTURE_3D,0,Qt,At.width,At.height,At.depth,0,zt,re,At.data);else if(A.isFramebufferTexture){if(Rt)if(X)i.texStorage2D(o.TEXTURE_2D,qt,Qt,At.width,At.height);else{let Et=At.width,St=At.height;for(let Zt=0;Zt<qt;Zt++)i.texImage2D(o.TEXTURE_2D,Zt,Qt,Et,St,0,zt,re,null),Et>>=1,St>>=1}}else if(fe.length>0){if(X&&Rt){const Et=Ze(fe[0]);i.texStorage2D(o.TEXTURE_2D,qt,Qt,Et.width,Et.height)}for(let Et=0,St=fe.length;Et<St;Et++)Pt=fe[Et],X?Lt&&i.texSubImage2D(o.TEXTURE_2D,Et,0,0,zt,re,Pt):i.texImage2D(o.TEXTURE_2D,Et,Qt,zt,re,Pt);A.generateMipmaps=!1}else if(X){if(Rt){const Et=Ze(At);i.texStorage2D(o.TEXTURE_2D,qt,Qt,Et.width,Et.height)}Lt&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,zt,re,At)}else i.texImage2D(o.TEXTURE_2D,0,Qt,zt,re,At);M(A)&&S(_t),Yt.__version=mt.version,A.onUpdate&&A.onUpdate(A)}O.__version=A.version}function ct(O,A,it){if(A.image.length!==6)return;const _t=ie(O,A),Mt=A.source;i.bindTexture(o.TEXTURE_CUBE_MAP,O.__webglTexture,o.TEXTURE0+it);const mt=r.get(Mt);if(Mt.version!==mt.__version||_t===!0){i.activeTexture(o.TEXTURE0+it);const Yt=Oe.getPrimaries(Oe.workingColorSpace),Ct=A.colorSpace===mr?null:Oe.getPrimaries(A.colorSpace),Kt=A.colorSpace===mr||Yt===Ct?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,A.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,A.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Kt);const Jt=A.isCompressedTexture||A.image[0].isCompressedTexture,At=A.image[0]&&A.image[0].isDataTexture,zt=[];for(let St=0;St<6;St++)!Jt&&!At?zt[St]=D(A.image[St],!0,l.maxCubemapSize):zt[St]=At?A.image[St].image:A.image[St],zt[St]=We(A,zt[St]);const re=zt[0],Qt=c.convert(A.format,A.colorSpace),Pt=c.convert(A.type),fe=U(A.internalFormat,Qt,Pt,A.colorSpace),X=A.isVideoTexture!==!0,Rt=mt.__version===void 0||_t===!0,Lt=Mt.dataReady;let qt=F(A,re);Ft(o.TEXTURE_CUBE_MAP,A);let Et;if(Jt){X&&Rt&&i.texStorage2D(o.TEXTURE_CUBE_MAP,qt,fe,re.width,re.height);for(let St=0;St<6;St++){Et=zt[St].mipmaps;for(let Zt=0;Zt<Et.length;Zt++){const ce=Et[Zt];A.format!==Vi?Qt!==null?X?Lt&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,Zt,0,0,ce.width,ce.height,Qt,ce.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,Zt,fe,ce.width,ce.height,0,ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):X?Lt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,Zt,0,0,ce.width,ce.height,Qt,Pt,ce.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,Zt,fe,ce.width,ce.height,0,Qt,Pt,ce.data)}}}else{if(Et=A.mipmaps,X&&Rt){Et.length>0&&qt++;const St=Ze(zt[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,qt,fe,St.width,St.height)}for(let St=0;St<6;St++)if(At){X?Lt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,zt[St].width,zt[St].height,Qt,Pt,zt[St].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,fe,zt[St].width,zt[St].height,0,Qt,Pt,zt[St].data);for(let Zt=0;Zt<Et.length;Zt++){const Xe=Et[Zt].image[St].image;X?Lt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,Zt+1,0,0,Xe.width,Xe.height,Qt,Pt,Xe.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,Zt+1,fe,Xe.width,Xe.height,0,Qt,Pt,Xe.data)}}else{X?Lt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,Qt,Pt,zt[St]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,fe,Qt,Pt,zt[St]);for(let Zt=0;Zt<Et.length;Zt++){const ce=Et[Zt];X?Lt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,Zt+1,0,0,Qt,Pt,ce.image[St]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,Zt+1,fe,Qt,Pt,ce.image[St])}}}M(A)&&S(o.TEXTURE_CUBE_MAP),mt.__version=Mt.version,A.onUpdate&&A.onUpdate(A)}O.__version=A.version}function Dt(O,A,it,_t,Mt,mt){const Yt=c.convert(it.format,it.colorSpace),Ct=c.convert(it.type),Kt=U(it.internalFormat,Yt,Ct,it.colorSpace),Jt=r.get(A),At=r.get(it);if(At.__renderTarget=A,!Jt.__hasExternalTextures){const zt=Math.max(1,A.width>>mt),re=Math.max(1,A.height>>mt);Mt===o.TEXTURE_3D||Mt===o.TEXTURE_2D_ARRAY?i.texImage3D(Mt,mt,Kt,zt,re,A.depth,0,Yt,Ct,null):i.texImage2D(Mt,mt,Kt,zt,re,0,Yt,Ct,null)}i.bindFramebuffer(o.FRAMEBUFFER,O),Gt(A)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,_t,Mt,At.__webglTexture,0,ae(A)):(Mt===o.TEXTURE_2D||Mt>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&Mt<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,_t,Mt,At.__webglTexture,mt),i.bindFramebuffer(o.FRAMEBUFFER,null)}function Ut(O,A,it){if(o.bindRenderbuffer(o.RENDERBUFFER,O),A.depthBuffer){const _t=A.depthTexture,Mt=_t&&_t.isDepthTexture?_t.type:null,mt=b(A.stencilBuffer,Mt),Yt=A.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Ct=ae(A);Gt(A)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Ct,mt,A.width,A.height):it?o.renderbufferStorageMultisample(o.RENDERBUFFER,Ct,mt,A.width,A.height):o.renderbufferStorage(o.RENDERBUFFER,mt,A.width,A.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Yt,o.RENDERBUFFER,O)}else{const _t=A.textures;for(let Mt=0;Mt<_t.length;Mt++){const mt=_t[Mt],Yt=c.convert(mt.format,mt.colorSpace),Ct=c.convert(mt.type),Kt=U(mt.internalFormat,Yt,Ct,mt.colorSpace),Jt=ae(A);it&&Gt(A)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,Jt,Kt,A.width,A.height):Gt(A)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Jt,Kt,A.width,A.height):o.renderbufferStorage(o.RENDERBUFFER,Kt,A.width,A.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function xt(O,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(o.FRAMEBUFFER,O),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const _t=r.get(A.depthTexture);_t.__renderTarget=A,(!_t.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),pt(A.depthTexture,0);const Mt=_t.__webglTexture,mt=ae(A);if(A.depthTexture.format===Fl)Gt(A)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,Mt,0,mt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,Mt,0);else if(A.depthTexture.format===Hl)Gt(A)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,Mt,0,mt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,Mt,0);else throw new Error("Unknown depthTexture format")}function ht(O){const A=r.get(O),it=O.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==O.depthTexture){const _t=O.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),_t){const Mt=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,_t.removeEventListener("dispose",Mt)};_t.addEventListener("dispose",Mt),A.__depthDisposeCallback=Mt}A.__boundDepthTexture=_t}if(O.depthTexture&&!A.__autoAllocateDepthBuffer){if(it)throw new Error("target.depthTexture not supported in Cube render targets");const _t=O.texture.mipmaps;_t&&_t.length>0?xt(A.__webglFramebuffer[0],O):xt(A.__webglFramebuffer,O)}else if(it){A.__webglDepthbuffer=[];for(let _t=0;_t<6;_t++)if(i.bindFramebuffer(o.FRAMEBUFFER,A.__webglFramebuffer[_t]),A.__webglDepthbuffer[_t]===void 0)A.__webglDepthbuffer[_t]=o.createRenderbuffer(),Ut(A.__webglDepthbuffer[_t],O,!1);else{const Mt=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,mt=A.__webglDepthbuffer[_t];o.bindRenderbuffer(o.RENDERBUFFER,mt),o.framebufferRenderbuffer(o.FRAMEBUFFER,Mt,o.RENDERBUFFER,mt)}}else{const _t=O.texture.mipmaps;if(_t&&_t.length>0?i.bindFramebuffer(o.FRAMEBUFFER,A.__webglFramebuffer[0]):i.bindFramebuffer(o.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=o.createRenderbuffer(),Ut(A.__webglDepthbuffer,O,!1);else{const Mt=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,mt=A.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,mt),o.framebufferRenderbuffer(o.FRAMEBUFFER,Mt,o.RENDERBUFFER,mt)}}i.bindFramebuffer(o.FRAMEBUFFER,null)}function Tt(O,A,it){const _t=r.get(O);A!==void 0&&Dt(_t.__webglFramebuffer,O,O.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),it!==void 0&&ht(O)}function G(O){const A=O.texture,it=r.get(O),_t=r.get(A);O.addEventListener("dispose",N);const Mt=O.textures,mt=O.isWebGLCubeRenderTarget===!0,Yt=Mt.length>1;if(Yt||(_t.__webglTexture===void 0&&(_t.__webglTexture=o.createTexture()),_t.__version=A.version,h.memory.textures++),mt){it.__webglFramebuffer=[];for(let Ct=0;Ct<6;Ct++)if(A.mipmaps&&A.mipmaps.length>0){it.__webglFramebuffer[Ct]=[];for(let Kt=0;Kt<A.mipmaps.length;Kt++)it.__webglFramebuffer[Ct][Kt]=o.createFramebuffer()}else it.__webglFramebuffer[Ct]=o.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){it.__webglFramebuffer=[];for(let Ct=0;Ct<A.mipmaps.length;Ct++)it.__webglFramebuffer[Ct]=o.createFramebuffer()}else it.__webglFramebuffer=o.createFramebuffer();if(Yt)for(let Ct=0,Kt=Mt.length;Ct<Kt;Ct++){const Jt=r.get(Mt[Ct]);Jt.__webglTexture===void 0&&(Jt.__webglTexture=o.createTexture(),h.memory.textures++)}if(O.samples>0&&Gt(O)===!1){it.__webglMultisampledFramebuffer=o.createFramebuffer(),it.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,it.__webglMultisampledFramebuffer);for(let Ct=0;Ct<Mt.length;Ct++){const Kt=Mt[Ct];it.__webglColorRenderbuffer[Ct]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,it.__webglColorRenderbuffer[Ct]);const Jt=c.convert(Kt.format,Kt.colorSpace),At=c.convert(Kt.type),zt=U(Kt.internalFormat,Jt,At,Kt.colorSpace,O.isXRRenderTarget===!0),re=ae(O);o.renderbufferStorageMultisample(o.RENDERBUFFER,re,zt,O.width,O.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ct,o.RENDERBUFFER,it.__webglColorRenderbuffer[Ct])}o.bindRenderbuffer(o.RENDERBUFFER,null),O.depthBuffer&&(it.__webglDepthRenderbuffer=o.createRenderbuffer(),Ut(it.__webglDepthRenderbuffer,O,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(mt){i.bindTexture(o.TEXTURE_CUBE_MAP,_t.__webglTexture),Ft(o.TEXTURE_CUBE_MAP,A);for(let Ct=0;Ct<6;Ct++)if(A.mipmaps&&A.mipmaps.length>0)for(let Kt=0;Kt<A.mipmaps.length;Kt++)Dt(it.__webglFramebuffer[Ct][Kt],O,A,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Kt);else Dt(it.__webglFramebuffer[Ct],O,A,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0);M(A)&&S(o.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(Yt){for(let Ct=0,Kt=Mt.length;Ct<Kt;Ct++){const Jt=Mt[Ct],At=r.get(Jt);let zt=o.TEXTURE_2D;(O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(zt=O.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(zt,At.__webglTexture),Ft(zt,Jt),Dt(it.__webglFramebuffer,O,Jt,o.COLOR_ATTACHMENT0+Ct,zt,0),M(Jt)&&S(zt)}i.unbindTexture()}else{let Ct=o.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(Ct=O.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(Ct,_t.__webglTexture),Ft(Ct,A),A.mipmaps&&A.mipmaps.length>0)for(let Kt=0;Kt<A.mipmaps.length;Kt++)Dt(it.__webglFramebuffer[Kt],O,A,o.COLOR_ATTACHMENT0,Ct,Kt);else Dt(it.__webglFramebuffer,O,A,o.COLOR_ATTACHMENT0,Ct,0);M(A)&&S(Ct),i.unbindTexture()}O.depthBuffer&&ht(O)}function ve(O){const A=O.textures;for(let it=0,_t=A.length;it<_t;it++){const Mt=A[it];if(M(Mt)){const mt=L(O),Yt=r.get(Mt).__webglTexture;i.bindTexture(mt,Yt),S(mt),i.unbindTexture()}}}const kt=[],oe=[];function Ht(O){if(O.samples>0){if(Gt(O)===!1){const A=O.textures,it=O.width,_t=O.height;let Mt=o.COLOR_BUFFER_BIT;const mt=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Yt=r.get(O),Ct=A.length>1;if(Ct)for(let Jt=0;Jt<A.length;Jt++)i.bindFramebuffer(o.FRAMEBUFFER,Yt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Jt,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,Yt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Jt,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,Yt.__webglMultisampledFramebuffer);const Kt=O.texture.mipmaps;Kt&&Kt.length>0?i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Yt.__webglFramebuffer[0]):i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Yt.__webglFramebuffer);for(let Jt=0;Jt<A.length;Jt++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(Mt|=o.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(Mt|=o.STENCIL_BUFFER_BIT)),Ct){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Yt.__webglColorRenderbuffer[Jt]);const At=r.get(A[Jt]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,At,0)}o.blitFramebuffer(0,0,it,_t,0,0,it,_t,Mt,o.NEAREST),m===!0&&(kt.length=0,oe.length=0,kt.push(o.COLOR_ATTACHMENT0+Jt),O.depthBuffer&&O.resolveDepthBuffer===!1&&(kt.push(mt),oe.push(mt),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,oe)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,kt))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),Ct)for(let Jt=0;Jt<A.length;Jt++){i.bindFramebuffer(o.FRAMEBUFFER,Yt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Jt,o.RENDERBUFFER,Yt.__webglColorRenderbuffer[Jt]);const At=r.get(A[Jt]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,Yt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Jt,o.TEXTURE_2D,At,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Yt.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.resolveDepthBuffer===!1&&m){const A=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[A])}}}function ae(O){return Math.min(l.maxSamples,O.samples)}function Gt(O){const A=r.get(O);return O.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function ue(O){const A=h.render.frame;_.get(O)!==A&&(_.set(O,A),O.update())}function We(O,A){const it=O.colorSpace,_t=O.format,Mt=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||it!==Eo&&it!==mr&&(Oe.getTransfer(it)===Ye?(_t!==Vi||Mt!==oa)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",it)),A}function Ze(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(p.width=O.naturalWidth||O.width,p.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(p.width=O.displayWidth,p.height=O.displayHeight):(p.width=O.width,p.height=O.height),p}this.allocateTextureUnit=st,this.resetTextureUnits=nt,this.setTexture2D=pt,this.setTexture2DArray=q,this.setTexture3D=rt,this.setTextureCube=Z,this.rebindTextures=Tt,this.setupRenderTarget=G,this.updateRenderTargetMipmap=ve,this.updateMultisampleRenderTarget=Ht,this.setupDepthRenderbuffer=ht,this.setupFrameBufferTexture=Dt,this.useMultisampledRTT=Gt}function iC(o,e){function i(r,l=mr){let c;const h=Oe.getTransfer(l);if(r===oa)return o.UNSIGNED_BYTE;if(r===fm)return o.UNSIGNED_SHORT_4_4_4_4;if(r===hm)return o.UNSIGNED_SHORT_5_5_5_1;if(r===aS)return o.UNSIGNED_INT_5_9_9_9_REV;if(r===nS)return o.BYTE;if(r===iS)return o.SHORT;if(r===Il)return o.UNSIGNED_SHORT;if(r===cm)return o.INT;if(r===rs)return o.UNSIGNED_INT;if(r===aa)return o.FLOAT;if(r===kl)return o.HALF_FLOAT;if(r===rS)return o.ALPHA;if(r===sS)return o.RGB;if(r===Vi)return o.RGBA;if(r===Fl)return o.DEPTH_COMPONENT;if(r===Hl)return o.DEPTH_STENCIL;if(r===dm)return o.RED;if(r===pm)return o.RED_INTEGER;if(r===oS)return o.RG;if(r===mm)return o.RG_INTEGER;if(r===gm)return o.RGBA_INTEGER;if(r===Xc||r===qc||r===Yc||r===Wc)if(h===Ye)if(c=e.get("WEBGL_compressed_texture_s3tc_srgb"),c!==null){if(r===Xc)return c.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===qc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Yc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Wc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(c=e.get("WEBGL_compressed_texture_s3tc"),c!==null){if(r===Xc)return c.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===qc)return c.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Yc)return c.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Wc)return c.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Op||r===zp||r===Pp||r===Ip)if(c=e.get("WEBGL_compressed_texture_pvrtc"),c!==null){if(r===Op)return c.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===zp)return c.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Pp)return c.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Ip)return c.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Bp||r===Fp||r===Hp)if(c=e.get("WEBGL_compressed_texture_etc"),c!==null){if(r===Bp||r===Fp)return h===Ye?c.COMPRESSED_SRGB8_ETC2:c.COMPRESSED_RGB8_ETC2;if(r===Hp)return h===Ye?c.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:c.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Gp||r===Vp||r===kp||r===Xp||r===qp||r===Yp||r===Wp||r===jp||r===Zp||r===Kp||r===Qp||r===Jp||r===$p||r===tm)if(c=e.get("WEBGL_compressed_texture_astc"),c!==null){if(r===Gp)return h===Ye?c.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:c.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Vp)return h===Ye?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:c.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===kp)return h===Ye?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:c.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Xp)return h===Ye?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:c.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===qp)return h===Ye?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:c.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Yp)return h===Ye?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:c.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Wp)return h===Ye?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:c.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===jp)return h===Ye?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:c.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Zp)return h===Ye?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:c.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Kp)return h===Ye?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:c.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Qp)return h===Ye?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:c.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Jp)return h===Ye?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:c.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===$p)return h===Ye?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:c.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===tm)return h===Ye?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:c.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===jc||r===em||r===nm)if(c=e.get("EXT_texture_compression_bptc"),c!==null){if(r===jc)return h===Ye?c.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:c.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===em)return c.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===nm)return c.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===lS||r===im||r===am||r===rm)if(c=e.get("EXT_texture_compression_rgtc"),c!==null){if(r===jc)return c.COMPRESSED_RED_RGTC1_EXT;if(r===im)return c.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===am)return c.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===rm)return c.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Bl?o.UNSIGNED_INT_24_8:o[r]!==void 0?o[r]:null}return{convert:i}}class US extends Hn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}}const aC=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,rC=`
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

}`;class sC{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i){if(this.texture===null){const r=new US(e.texture);(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,r=new xr({vertexShader:aC,fragmentShader:rC,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new Fn(new af(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class oC extends bo{constructor(e,i){super();const r=this;let l=null,c=1,h=null,d="local-floor",m=1,p=null,_=null,g=null,x=null,y=null,T=null;const D=new sC,M={},S=i.getContextAttributes();let L=null,U=null;const b=[],F=[],z=new de;let N=null;const P=new Ri;P.viewport=new ln;const R=new Ri;R.viewport=new ln;const C=[P,R],I=new CT;let nt=null,st=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let ft=b[V];return ft===void 0&&(ft=new lp,b[V]=ft),ft.getTargetRaySpace()},this.getControllerGrip=function(V){let ft=b[V];return ft===void 0&&(ft=new lp,b[V]=ft),ft.getGripSpace()},this.getHand=function(V){let ft=b[V];return ft===void 0&&(ft=new lp,b[V]=ft),ft.getHandSpace()};function dt(V){const ft=F.indexOf(V.inputSource);if(ft===-1)return;const ct=b[ft];ct!==void 0&&(ct.update(V.inputSource,V.frame,p||h),ct.dispatchEvent({type:V.type,data:V.inputSource}))}function pt(){l.removeEventListener("select",dt),l.removeEventListener("selectstart",dt),l.removeEventListener("selectend",dt),l.removeEventListener("squeeze",dt),l.removeEventListener("squeezestart",dt),l.removeEventListener("squeezeend",dt),l.removeEventListener("end",pt),l.removeEventListener("inputsourceschange",q);for(let V=0;V<b.length;V++){const ft=F[V];ft!==null&&(F[V]=null,b[V].disconnect(ft))}nt=null,st=null,D.reset();for(const V in M)delete M[V];e.setRenderTarget(L),y=null,x=null,g=null,l=null,U=null,H.stop(),r.isPresenting=!1,e.setPixelRatio(N),e.setSize(z.width,z.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){c=V,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){d=V,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return p||h},this.setReferenceSpace=function(V){p=V},this.getBaseLayer=function(){return x!==null?x:y},this.getBinding=function(){return g},this.getFrame=function(){return T},this.getSession=function(){return l},this.setSession=async function(V){if(l=V,l!==null){if(L=e.getRenderTarget(),l.addEventListener("select",dt),l.addEventListener("selectstart",dt),l.addEventListener("selectend",dt),l.addEventListener("squeeze",dt),l.addEventListener("squeezestart",dt),l.addEventListener("squeezeend",dt),l.addEventListener("end",pt),l.addEventListener("inputsourceschange",q),S.xrCompatible!==!0&&await i.makeXRCompatible(),N=e.getPixelRatio(),e.getSize(z),typeof XRWebGLBinding<"u"&&(g=new XRWebGLBinding(l,i)),g!==null&&"createProjectionLayer"in XRWebGLBinding.prototype){let ct=null,Dt=null,Ut=null;S.depth&&(Ut=S.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,ct=S.stencil?Hl:Fl,Dt=S.stencil?Bl:rs);const xt={colorFormat:i.RGBA8,depthFormat:Ut,scaleFactor:c};x=g.createProjectionLayer(xt),l.updateRenderState({layers:[x]}),e.setPixelRatio(1),e.setSize(x.textureWidth,x.textureHeight,!1),U=new ss(x.textureWidth,x.textureHeight,{format:Vi,type:oa,depthTexture:new ES(x.textureWidth,x.textureHeight,Dt,void 0,void 0,void 0,void 0,void 0,void 0,ct),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1})}else{const ct={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:c};y=new XRWebGLLayer(l,i,ct),l.updateRenderState({baseLayer:y}),e.setPixelRatio(1),e.setSize(y.framebufferWidth,y.framebufferHeight,!1),U=new ss(y.framebufferWidth,y.framebufferHeight,{format:Vi,type:oa,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:y.ignoreDepthValues===!1,resolveStencilBuffer:y.ignoreDepthValues===!1})}U.isXRRenderTarget=!0,this.setFoveation(m),p=null,h=await l.requestReferenceSpace(d),H.setContext(l),H.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return D.getDepthTexture()};function q(V){for(let ft=0;ft<V.removed.length;ft++){const ct=V.removed[ft],Dt=F.indexOf(ct);Dt>=0&&(F[Dt]=null,b[Dt].disconnect(ct))}for(let ft=0;ft<V.added.length;ft++){const ct=V.added[ft];let Dt=F.indexOf(ct);if(Dt===-1){for(let xt=0;xt<b.length;xt++)if(xt>=F.length){F.push(ct),Dt=xt;break}else if(F[xt]===null){F[xt]=ct,Dt=xt;break}if(Dt===-1)break}const Ut=b[Dt];Ut&&Ut.connect(ct)}}const rt=new $,Z=new $;function tt(V,ft,ct){rt.setFromMatrixPosition(ft.matrixWorld),Z.setFromMatrixPosition(ct.matrixWorld);const Dt=rt.distanceTo(Z),Ut=ft.projectionMatrix.elements,xt=ct.projectionMatrix.elements,ht=Ut[14]/(Ut[10]-1),Tt=Ut[14]/(Ut[10]+1),G=(Ut[9]+1)/Ut[5],ve=(Ut[9]-1)/Ut[5],kt=(Ut[8]-1)/Ut[0],oe=(xt[8]+1)/xt[0],Ht=ht*kt,ae=ht*oe,Gt=Dt/(-kt+oe),ue=Gt*-kt;if(ft.matrixWorld.decompose(V.position,V.quaternion,V.scale),V.translateX(ue),V.translateZ(Gt),V.matrixWorld.compose(V.position,V.quaternion,V.scale),V.matrixWorldInverse.copy(V.matrixWorld).invert(),Ut[10]===-1)V.projectionMatrix.copy(ft.projectionMatrix),V.projectionMatrixInverse.copy(ft.projectionMatrixInverse);else{const We=ht+Gt,Ze=Tt+Gt,O=Ht-ue,A=ae+(Dt-ue),it=G*Tt/Ze*We,_t=ve*Tt/Ze*We;V.projectionMatrix.makePerspective(O,A,it,_t,We,Ze),V.projectionMatrixInverse.copy(V.projectionMatrix).invert()}}function ot(V,ft){ft===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(ft.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(l===null)return;let ft=V.near,ct=V.far;D.texture!==null&&(D.depthNear>0&&(ft=D.depthNear),D.depthFar>0&&(ct=D.depthFar)),I.near=R.near=P.near=ft,I.far=R.far=P.far=ct,(nt!==I.near||st!==I.far)&&(l.updateRenderState({depthNear:I.near,depthFar:I.far}),nt=I.near,st=I.far),I.layers.mask=V.layers.mask|6,P.layers.mask=I.layers.mask&3,R.layers.mask=I.layers.mask&5;const Dt=V.parent,Ut=I.cameras;ot(I,Dt);for(let xt=0;xt<Ut.length;xt++)ot(Ut[xt],Dt);Ut.length===2?tt(I,P,R):I.projectionMatrix.copy(P.projectionMatrix),wt(V,I,Dt)};function wt(V,ft,ct){ct===null?V.matrix.copy(ft.matrixWorld):(V.matrix.copy(ct.matrixWorld),V.matrix.invert(),V.matrix.multiply(ft.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(ft.projectionMatrix),V.projectionMatrixInverse.copy(ft.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=Gl*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(x===null&&y===null))return m},this.setFoveation=function(V){m=V,x!==null&&(x.fixedFoveation=V),y!==null&&y.fixedFoveation!==void 0&&(y.fixedFoveation=V)},this.hasDepthSensing=function(){return D.texture!==null},this.getDepthSensingMesh=function(){return D.getMesh(I)},this.getCameraTexture=function(V){return M[V]};let Ft=null;function ie(V,ft){if(_=ft.getViewerPose(p||h),T=ft,_!==null){const ct=_.views;y!==null&&(e.setRenderTargetFramebuffer(U,y.framebuffer),e.setRenderTarget(U));let Dt=!1;ct.length!==I.cameras.length&&(I.cameras.length=0,Dt=!0);for(let Tt=0;Tt<ct.length;Tt++){const G=ct[Tt];let ve=null;if(y!==null)ve=y.getViewport(G);else{const oe=g.getViewSubImage(x,G);ve=oe.viewport,Tt===0&&(e.setRenderTargetTextures(U,oe.colorTexture,oe.depthStencilTexture),e.setRenderTarget(U))}let kt=C[Tt];kt===void 0&&(kt=new Ri,kt.layers.enable(Tt),kt.viewport=new ln,C[Tt]=kt),kt.matrix.fromArray(G.transform.matrix),kt.matrix.decompose(kt.position,kt.quaternion,kt.scale),kt.projectionMatrix.fromArray(G.projectionMatrix),kt.projectionMatrixInverse.copy(kt.projectionMatrix).invert(),kt.viewport.set(ve.x,ve.y,ve.width,ve.height),Tt===0&&(I.matrix.copy(kt.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Dt===!0&&I.cameras.push(kt)}const Ut=l.enabledFeatures;if(Ut&&Ut.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&g){const Tt=g.getDepthInformation(ct[0]);Tt&&Tt.isValid&&Tt.texture&&D.init(Tt,l.renderState)}if(Ut&&Ut.includes("camera-access")&&(e.state.unbindTexture(),g))for(let Tt=0;Tt<ct.length;Tt++){const G=ct[Tt].camera;if(G){let ve=M[G];ve||(ve=new US,M[G]=ve);const kt=g.getCameraImage(G);ve.sourceTexture=kt}}}for(let ct=0;ct<b.length;ct++){const Dt=F[ct],Ut=b[ct];Dt!==null&&Ut!==void 0&&Ut.update(Dt,ft,p||h)}Ft&&Ft(V,ft),ft.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:ft}),T=null}const H=new AS;H.setAnimationLoop(ie),this.setAnimationLoop=function(V){Ft=V},this.dispose=function(){}}}const Kr=new la,lC=new tn;function uC(o,e){function i(M,S){M.matrixAutoUpdate===!0&&M.updateMatrix(),S.value.copy(M.matrix)}function r(M,S){S.color.getRGB(M.fogColor.value,_S(o)),S.isFog?(M.fogNear.value=S.near,M.fogFar.value=S.far):S.isFogExp2&&(M.fogDensity.value=S.density)}function l(M,S,L,U,b){S.isMeshBasicMaterial||S.isMeshLambertMaterial?c(M,S):S.isMeshToonMaterial?(c(M,S),g(M,S)):S.isMeshPhongMaterial?(c(M,S),_(M,S)):S.isMeshStandardMaterial?(c(M,S),x(M,S),S.isMeshPhysicalMaterial&&y(M,S,b)):S.isMeshMatcapMaterial?(c(M,S),T(M,S)):S.isMeshDepthMaterial?c(M,S):S.isMeshDistanceMaterial?(c(M,S),D(M,S)):S.isMeshNormalMaterial?c(M,S):S.isLineBasicMaterial?(h(M,S),S.isLineDashedMaterial&&d(M,S)):S.isPointsMaterial?m(M,S,L,U):S.isSpriteMaterial?p(M,S):S.isShadowMaterial?(M.color.value.copy(S.color),M.opacity.value=S.opacity):S.isShaderMaterial&&(S.uniformsNeedUpdate=!1)}function c(M,S){M.opacity.value=S.opacity,S.color&&M.diffuse.value.copy(S.color),S.emissive&&M.emissive.value.copy(S.emissive).multiplyScalar(S.emissiveIntensity),S.map&&(M.map.value=S.map,i(S.map,M.mapTransform)),S.alphaMap&&(M.alphaMap.value=S.alphaMap,i(S.alphaMap,M.alphaMapTransform)),S.bumpMap&&(M.bumpMap.value=S.bumpMap,i(S.bumpMap,M.bumpMapTransform),M.bumpScale.value=S.bumpScale,S.side===ei&&(M.bumpScale.value*=-1)),S.normalMap&&(M.normalMap.value=S.normalMap,i(S.normalMap,M.normalMapTransform),M.normalScale.value.copy(S.normalScale),S.side===ei&&M.normalScale.value.negate()),S.displacementMap&&(M.displacementMap.value=S.displacementMap,i(S.displacementMap,M.displacementMapTransform),M.displacementScale.value=S.displacementScale,M.displacementBias.value=S.displacementBias),S.emissiveMap&&(M.emissiveMap.value=S.emissiveMap,i(S.emissiveMap,M.emissiveMapTransform)),S.specularMap&&(M.specularMap.value=S.specularMap,i(S.specularMap,M.specularMapTransform)),S.alphaTest>0&&(M.alphaTest.value=S.alphaTest);const L=e.get(S),U=L.envMap,b=L.envMapRotation;U&&(M.envMap.value=U,Kr.copy(b),Kr.x*=-1,Kr.y*=-1,Kr.z*=-1,U.isCubeTexture&&U.isRenderTargetTexture===!1&&(Kr.y*=-1,Kr.z*=-1),M.envMapRotation.value.setFromMatrix4(lC.makeRotationFromEuler(Kr)),M.flipEnvMap.value=U.isCubeTexture&&U.isRenderTargetTexture===!1?-1:1,M.reflectivity.value=S.reflectivity,M.ior.value=S.ior,M.refractionRatio.value=S.refractionRatio),S.lightMap&&(M.lightMap.value=S.lightMap,M.lightMapIntensity.value=S.lightMapIntensity,i(S.lightMap,M.lightMapTransform)),S.aoMap&&(M.aoMap.value=S.aoMap,M.aoMapIntensity.value=S.aoMapIntensity,i(S.aoMap,M.aoMapTransform))}function h(M,S){M.diffuse.value.copy(S.color),M.opacity.value=S.opacity,S.map&&(M.map.value=S.map,i(S.map,M.mapTransform))}function d(M,S){M.dashSize.value=S.dashSize,M.totalSize.value=S.dashSize+S.gapSize,M.scale.value=S.scale}function m(M,S,L,U){M.diffuse.value.copy(S.color),M.opacity.value=S.opacity,M.size.value=S.size*L,M.scale.value=U*.5,S.map&&(M.map.value=S.map,i(S.map,M.uvTransform)),S.alphaMap&&(M.alphaMap.value=S.alphaMap,i(S.alphaMap,M.alphaMapTransform)),S.alphaTest>0&&(M.alphaTest.value=S.alphaTest)}function p(M,S){M.diffuse.value.copy(S.color),M.opacity.value=S.opacity,M.rotation.value=S.rotation,S.map&&(M.map.value=S.map,i(S.map,M.mapTransform)),S.alphaMap&&(M.alphaMap.value=S.alphaMap,i(S.alphaMap,M.alphaMapTransform)),S.alphaTest>0&&(M.alphaTest.value=S.alphaTest)}function _(M,S){M.specular.value.copy(S.specular),M.shininess.value=Math.max(S.shininess,1e-4)}function g(M,S){S.gradientMap&&(M.gradientMap.value=S.gradientMap)}function x(M,S){M.metalness.value=S.metalness,S.metalnessMap&&(M.metalnessMap.value=S.metalnessMap,i(S.metalnessMap,M.metalnessMapTransform)),M.roughness.value=S.roughness,S.roughnessMap&&(M.roughnessMap.value=S.roughnessMap,i(S.roughnessMap,M.roughnessMapTransform)),S.envMap&&(M.envMapIntensity.value=S.envMapIntensity)}function y(M,S,L){M.ior.value=S.ior,S.sheen>0&&(M.sheenColor.value.copy(S.sheenColor).multiplyScalar(S.sheen),M.sheenRoughness.value=S.sheenRoughness,S.sheenColorMap&&(M.sheenColorMap.value=S.sheenColorMap,i(S.sheenColorMap,M.sheenColorMapTransform)),S.sheenRoughnessMap&&(M.sheenRoughnessMap.value=S.sheenRoughnessMap,i(S.sheenRoughnessMap,M.sheenRoughnessMapTransform))),S.clearcoat>0&&(M.clearcoat.value=S.clearcoat,M.clearcoatRoughness.value=S.clearcoatRoughness,S.clearcoatMap&&(M.clearcoatMap.value=S.clearcoatMap,i(S.clearcoatMap,M.clearcoatMapTransform)),S.clearcoatRoughnessMap&&(M.clearcoatRoughnessMap.value=S.clearcoatRoughnessMap,i(S.clearcoatRoughnessMap,M.clearcoatRoughnessMapTransform)),S.clearcoatNormalMap&&(M.clearcoatNormalMap.value=S.clearcoatNormalMap,i(S.clearcoatNormalMap,M.clearcoatNormalMapTransform),M.clearcoatNormalScale.value.copy(S.clearcoatNormalScale),S.side===ei&&M.clearcoatNormalScale.value.negate())),S.dispersion>0&&(M.dispersion.value=S.dispersion),S.iridescence>0&&(M.iridescence.value=S.iridescence,M.iridescenceIOR.value=S.iridescenceIOR,M.iridescenceThicknessMinimum.value=S.iridescenceThicknessRange[0],M.iridescenceThicknessMaximum.value=S.iridescenceThicknessRange[1],S.iridescenceMap&&(M.iridescenceMap.value=S.iridescenceMap,i(S.iridescenceMap,M.iridescenceMapTransform)),S.iridescenceThicknessMap&&(M.iridescenceThicknessMap.value=S.iridescenceThicknessMap,i(S.iridescenceThicknessMap,M.iridescenceThicknessMapTransform))),S.transmission>0&&(M.transmission.value=S.transmission,M.transmissionSamplerMap.value=L.texture,M.transmissionSamplerSize.value.set(L.width,L.height),S.transmissionMap&&(M.transmissionMap.value=S.transmissionMap,i(S.transmissionMap,M.transmissionMapTransform)),M.thickness.value=S.thickness,S.thicknessMap&&(M.thicknessMap.value=S.thicknessMap,i(S.thicknessMap,M.thicknessMapTransform)),M.attenuationDistance.value=S.attenuationDistance,M.attenuationColor.value.copy(S.attenuationColor)),S.anisotropy>0&&(M.anisotropyVector.value.set(S.anisotropy*Math.cos(S.anisotropyRotation),S.anisotropy*Math.sin(S.anisotropyRotation)),S.anisotropyMap&&(M.anisotropyMap.value=S.anisotropyMap,i(S.anisotropyMap,M.anisotropyMapTransform))),M.specularIntensity.value=S.specularIntensity,M.specularColor.value.copy(S.specularColor),S.specularColorMap&&(M.specularColorMap.value=S.specularColorMap,i(S.specularColorMap,M.specularColorMapTransform)),S.specularIntensityMap&&(M.specularIntensityMap.value=S.specularIntensityMap,i(S.specularIntensityMap,M.specularIntensityMapTransform))}function T(M,S){S.matcap&&(M.matcap.value=S.matcap)}function D(M,S){const L=e.get(S).light;M.referencePosition.value.setFromMatrixPosition(L.matrixWorld),M.nearDistance.value=L.shadow.camera.near,M.farDistance.value=L.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:l}}function cC(o,e,i,r){let l={},c={},h=[];const d=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function m(L,U){const b=U.program;r.uniformBlockBinding(L,b)}function p(L,U){let b=l[L.id];b===void 0&&(T(L),b=_(L),l[L.id]=b,L.addEventListener("dispose",M));const F=U.program;r.updateUBOMapping(L,F);const z=e.render.frame;c[L.id]!==z&&(x(L),c[L.id]=z)}function _(L){const U=g();L.__bindingPointIndex=U;const b=o.createBuffer(),F=L.__size,z=L.usage;return o.bindBuffer(o.UNIFORM_BUFFER,b),o.bufferData(o.UNIFORM_BUFFER,F,z),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,U,b),b}function g(){for(let L=0;L<d;L++)if(h.indexOf(L)===-1)return h.push(L),L;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function x(L){const U=l[L.id],b=L.uniforms,F=L.__cache;o.bindBuffer(o.UNIFORM_BUFFER,U);for(let z=0,N=b.length;z<N;z++){const P=Array.isArray(b[z])?b[z]:[b[z]];for(let R=0,C=P.length;R<C;R++){const I=P[R];if(y(I,z,R,F)===!0){const nt=I.__offset,st=Array.isArray(I.value)?I.value:[I.value];let dt=0;for(let pt=0;pt<st.length;pt++){const q=st[pt],rt=D(q);typeof q=="number"||typeof q=="boolean"?(I.__data[0]=q,o.bufferSubData(o.UNIFORM_BUFFER,nt+dt,I.__data)):q.isMatrix3?(I.__data[0]=q.elements[0],I.__data[1]=q.elements[1],I.__data[2]=q.elements[2],I.__data[3]=0,I.__data[4]=q.elements[3],I.__data[5]=q.elements[4],I.__data[6]=q.elements[5],I.__data[7]=0,I.__data[8]=q.elements[6],I.__data[9]=q.elements[7],I.__data[10]=q.elements[8],I.__data[11]=0):(q.toArray(I.__data,dt),dt+=rt.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,nt,I.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function y(L,U,b,F){const z=L.value,N=U+"_"+b;if(F[N]===void 0)return typeof z=="number"||typeof z=="boolean"?F[N]=z:F[N]=z.clone(),!0;{const P=F[N];if(typeof z=="number"||typeof z=="boolean"){if(P!==z)return F[N]=z,!0}else if(P.equals(z)===!1)return P.copy(z),!0}return!1}function T(L){const U=L.uniforms;let b=0;const F=16;for(let N=0,P=U.length;N<P;N++){const R=Array.isArray(U[N])?U[N]:[U[N]];for(let C=0,I=R.length;C<I;C++){const nt=R[C],st=Array.isArray(nt.value)?nt.value:[nt.value];for(let dt=0,pt=st.length;dt<pt;dt++){const q=st[dt],rt=D(q),Z=b%F,tt=Z%rt.boundary,ot=Z+tt;b+=tt,ot!==0&&F-ot<rt.storage&&(b+=F-ot),nt.__data=new Float32Array(rt.storage/Float32Array.BYTES_PER_ELEMENT),nt.__offset=b,b+=rt.storage}}}const z=b%F;return z>0&&(b+=F-z),L.__size=b,L.__cache={},this}function D(L){const U={boundary:0,storage:0};return typeof L=="number"||typeof L=="boolean"?(U.boundary=4,U.storage=4):L.isVector2?(U.boundary=8,U.storage=8):L.isVector3||L.isColor?(U.boundary=16,U.storage=12):L.isVector4?(U.boundary=16,U.storage=16):L.isMatrix3?(U.boundary=48,U.storage=48):L.isMatrix4?(U.boundary=64,U.storage=64):L.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",L),U}function M(L){const U=L.target;U.removeEventListener("dispose",M);const b=h.indexOf(U.__bindingPointIndex);h.splice(b,1),o.deleteBuffer(l[U.id]),delete l[U.id],delete c[U.id]}function S(){for(const L in l)o.deleteBuffer(l[L]);h=[],l={},c={}}return{bind:m,update:p,dispose:S}}class fC{constructor(e={}){const{canvas:i=F1(),context:r=null,depth:l=!0,stencil:c=!1,alpha:h=!1,antialias:d=!1,premultipliedAlpha:m=!0,preserveDrawingBuffer:p=!1,powerPreference:_="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:x=!1}=e;this.isWebGLRenderer=!0;let y;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");y=r.getContextAttributes().alpha}else y=h;const T=new Uint32Array(4),D=new Int32Array(4);let M=null,S=null;const L=[],U=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=_r,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const b=this;let F=!1;this._outputColorSpace=$n;let z=0,N=0,P=null,R=-1,C=null;const I=new ln,nt=new ln;let st=null;const dt=new we(0);let pt=0,q=i.width,rt=i.height,Z=1,tt=null,ot=null;const wt=new ln(0,0,q,rt),Ft=new ln(0,0,q,rt);let ie=!1;const H=new Sm;let V=!1,ft=!1;const ct=new tn,Dt=new $,Ut=new ln,xt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ht=!1;function Tt(){return P===null?Z:1}let G=r;function ve(w,K){return i.getContext(w,K)}try{const w={alpha:!0,depth:l,stencil:c,antialias:d,premultipliedAlpha:m,preserveDrawingBuffer:p,powerPreference:_,failIfMajorPerformanceCaveat:g};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${um}`),i.addEventListener("webglcontextlost",Lt,!1),i.addEventListener("webglcontextrestored",qt,!1),i.addEventListener("webglcontextcreationerror",Et,!1),G===null){const K="webgl2";if(G=ve(K,w),G===null)throw ve(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let kt,oe,Ht,ae,Gt,ue,We,Ze,O,A,it,_t,Mt,mt,Yt,Ct,Kt,Jt,At,zt,re,Qt,Pt,fe;function X(){kt=new yR(G),kt.init(),Qt=new iC(G,kt),oe=new pR(G,kt,e,Qt),Ht=new eC(G,kt),oe.reversedDepthBuffer&&x&&Ht.buffers.depth.setReversed(!0),ae=new TR(G),Gt=new V2,ue=new nC(G,kt,Ht,Gt,oe,Qt,ae),We=new gR(b),Ze=new SR(b),O=new DT(G),Pt=new hR(G,O),A=new MR(G,O,ae,Pt),it=new AR(G,A,O,ae),At=new bR(G,oe,ue),Ct=new mR(Gt),_t=new G2(b,We,Ze,kt,oe,Pt,Ct),Mt=new uC(b,Gt),mt=new X2,Yt=new K2(kt),Jt=new fR(b,We,Ze,Ht,it,y,m),Kt=new $2(b,it,oe),fe=new cC(G,ae,oe,Ht),zt=new dR(G,kt,ae),re=new ER(G,kt,ae),ae.programs=_t.programs,b.capabilities=oe,b.extensions=kt,b.properties=Gt,b.renderLists=mt,b.shadowMap=Kt,b.state=Ht,b.info=ae}X();const Rt=new oC(b,G);this.xr=Rt,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){const w=kt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=kt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(w){w!==void 0&&(Z=w,this.setSize(q,rt,!1))},this.getSize=function(w){return w.set(q,rt)},this.setSize=function(w,K,lt=!0){if(Rt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=w,rt=K,i.width=Math.floor(w*Z),i.height=Math.floor(K*Z),lt===!0&&(i.style.width=w+"px",i.style.height=K+"px"),this.setViewport(0,0,w,K)},this.getDrawingBufferSize=function(w){return w.set(q*Z,rt*Z).floor()},this.setDrawingBufferSize=function(w,K,lt){q=w,rt=K,Z=lt,i.width=Math.floor(w*lt),i.height=Math.floor(K*lt),this.setViewport(0,0,w,K)},this.getCurrentViewport=function(w){return w.copy(I)},this.getViewport=function(w){return w.copy(wt)},this.setViewport=function(w,K,lt,ut){w.isVector4?wt.set(w.x,w.y,w.z,w.w):wt.set(w,K,lt,ut),Ht.viewport(I.copy(wt).multiplyScalar(Z).round())},this.getScissor=function(w){return w.copy(Ft)},this.setScissor=function(w,K,lt,ut){w.isVector4?Ft.set(w.x,w.y,w.z,w.w):Ft.set(w,K,lt,ut),Ht.scissor(nt.copy(Ft).multiplyScalar(Z).round())},this.getScissorTest=function(){return ie},this.setScissorTest=function(w){Ht.setScissorTest(ie=w)},this.setOpaqueSort=function(w){tt=w},this.setTransparentSort=function(w){ot=w},this.getClearColor=function(w){return w.copy(Jt.getClearColor())},this.setClearColor=function(){Jt.setClearColor(...arguments)},this.getClearAlpha=function(){return Jt.getClearAlpha()},this.setClearAlpha=function(){Jt.setClearAlpha(...arguments)},this.clear=function(w=!0,K=!0,lt=!0){let ut=0;if(w){let Q=!1;if(P!==null){const bt=P.texture.format;Q=bt===gm||bt===mm||bt===pm}if(Q){const bt=P.texture.type,It=bt===oa||bt===rs||bt===Il||bt===Bl||bt===fm||bt===hm,Vt=Jt.getClearColor(),Nt=Jt.getClearAlpha(),Wt=Vt.r,ne=Vt.g,te=Vt.b;It?(T[0]=Wt,T[1]=ne,T[2]=te,T[3]=Nt,G.clearBufferuiv(G.COLOR,0,T)):(D[0]=Wt,D[1]=ne,D[2]=te,D[3]=Nt,G.clearBufferiv(G.COLOR,0,D))}else ut|=G.COLOR_BUFFER_BIT}K&&(ut|=G.DEPTH_BUFFER_BIT),lt&&(ut|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G.clear(ut)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",Lt,!1),i.removeEventListener("webglcontextrestored",qt,!1),i.removeEventListener("webglcontextcreationerror",Et,!1),Jt.dispose(),mt.dispose(),Yt.dispose(),Gt.dispose(),We.dispose(),Ze.dispose(),it.dispose(),Pt.dispose(),fe.dispose(),_t.dispose(),Rt.dispose(),Rt.removeEventListener("sessionstart",_n),Rt.removeEventListener("sessionend",On),ua.stop()};function Lt(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),F=!0}function qt(){console.log("THREE.WebGLRenderer: Context Restored."),F=!1;const w=ae.autoReset,K=Kt.enabled,lt=Kt.autoUpdate,ut=Kt.needsUpdate,Q=Kt.type;X(),ae.autoReset=w,Kt.enabled=K,Kt.autoUpdate=lt,Kt.needsUpdate=ut,Kt.type=Q}function Et(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function St(w){const K=w.target;K.removeEventListener("dispose",St),Zt(K)}function Zt(w){ce(w),Gt.remove(w)}function ce(w){const K=Gt.get(w).programs;K!==void 0&&(K.forEach(function(lt){_t.releaseProgram(lt)}),w.isShaderMaterial&&_t.releaseShaderCache(w))}this.renderBufferDirect=function(w,K,lt,ut,Q,bt){K===null&&(K=xt);const It=Q.isMesh&&Q.matrixWorld.determinant()<0,Vt=Wl(w,K,lt,ut,Q);Ht.setMaterial(ut,It);let Nt=lt.index,Wt=1;if(ut.wireframe===!0){if(Nt=A.getWireframeAttribute(lt),Nt===void 0)return;Wt=2}const ne=lt.drawRange,te=lt.attributes.position;let ye=ne.start*Wt,Be=(ne.start+ne.count)*Wt;bt!==null&&(ye=Math.max(ye,bt.start*Wt),Be=Math.min(Be,(bt.start+bt.count)*Wt)),Nt!==null?(ye=Math.max(ye,0),Be=Math.min(Be,Nt.count)):te!=null&&(ye=Math.max(ye,0),Be=Math.min(Be,te.count));const $e=Be-ye;if($e<0||$e===1/0)return;Pt.setup(Q,ut,Vt,lt,Nt);let ze,Ue=zt;if(Nt!==null&&(ze=O.get(Nt),Ue=re,Ue.setIndex(ze)),Q.isMesh)ut.wireframe===!0?(Ht.setLineWidth(ut.wireframeLinewidth*Tt()),Ue.setMode(G.LINES)):Ue.setMode(G.TRIANGLES);else if(Q.isLine){let ee=ut.linewidth;ee===void 0&&(ee=1),Ht.setLineWidth(ee*Tt()),Q.isLineSegments?Ue.setMode(G.LINES):Q.isLineLoop?Ue.setMode(G.LINE_LOOP):Ue.setMode(G.LINE_STRIP)}else Q.isPoints?Ue.setMode(G.POINTS):Q.isSprite&&Ue.setMode(G.TRIANGLES);if(Q.isBatchedMesh)if(Q._multiDrawInstances!==null)vo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ue.renderMultiDrawInstances(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount,Q._multiDrawInstances);else if(kt.get("WEBGL_multi_draw"))Ue.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{const ee=Q._multiDrawStarts,Pe=Q._multiDrawCounts,xe=Q._multiDrawCount,vn=Nt?O.get(Nt).bytesPerElement:1,ni=Gt.get(ut).currentProgram.getUniforms();for(let Ne=0;Ne<xe;Ne++)ni.setValue(G,"_gl_DrawID",Ne),Ue.render(ee[Ne]/vn,Pe[Ne])}else if(Q.isInstancedMesh)Ue.renderInstances(ye,$e,Q.count);else if(lt.isInstancedBufferGeometry){const ee=lt._maxInstanceCount!==void 0?lt._maxInstanceCount:1/0,Pe=Math.min(lt.instanceCount,ee);Ue.renderInstances(ye,$e,Pe)}else Ue.render(ye,$e)};function Xe(w,K,lt){w.transparent===!0&&w.side===Ua&&w.forceSinglePass===!1?(w.side=ei,w.needsUpdate=!0,mi(w,K,lt),w.side=vr,w.needsUpdate=!0,mi(w,K,lt),w.side=Ua):mi(w,K,lt)}this.compile=function(w,K,lt=null){lt===null&&(lt=w),S=Yt.get(lt),S.init(K),U.push(S),lt.traverseVisible(function(Q){Q.isLight&&Q.layers.test(K.layers)&&(S.pushLight(Q),Q.castShadow&&S.pushShadow(Q))}),w!==lt&&w.traverseVisible(function(Q){Q.isLight&&Q.layers.test(K.layers)&&(S.pushLight(Q),Q.castShadow&&S.pushShadow(Q))}),S.setupLights();const ut=new Set;return w.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;const bt=Q.material;if(bt)if(Array.isArray(bt))for(let It=0;It<bt.length;It++){const Vt=bt[It];Xe(Vt,lt,Q),ut.add(Vt)}else Xe(bt,lt,Q),ut.add(bt)}),S=U.pop(),ut},this.compileAsync=function(w,K,lt=null){const ut=this.compile(w,K,lt);return new Promise(Q=>{function bt(){if(ut.forEach(function(It){Gt.get(It).currentProgram.isReady()&&ut.delete(It)}),ut.size===0){Q(w);return}setTimeout(bt,10)}kt.get("KHR_parallel_shader_compile")!==null?bt():setTimeout(bt,10)})};let Te=null;function nn(w){Te&&Te(w)}function _n(){ua.stop()}function On(){ua.start()}const ua=new AS;ua.setAnimationLoop(nn),typeof self<"u"&&ua.setContext(self),this.setAnimationLoop=function(w){Te=w,Rt.setAnimationLoop(w),w===null?ua.stop():ua.start()},Rt.addEventListener("sessionstart",_n),Rt.addEventListener("sessionend",On),this.render=function(w,K){if(K!==void 0&&K.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),Rt.enabled===!0&&Rt.isPresenting===!0&&(Rt.cameraAutoUpdate===!0&&Rt.updateCamera(K),K=Rt.getCamera()),w.isScene===!0&&w.onBeforeRender(b,w,K,P),S=Yt.get(w,U.length),S.init(K),U.push(S),ct.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),H.setFromProjectionMatrix(ct,ra,K.reversedDepth),ft=this.localClippingEnabled,V=Ct.init(this.clippingPlanes,ft),M=mt.get(w,L.length),M.init(),L.push(M),Rt.enabled===!0&&Rt.isPresenting===!0){const bt=b.xr.getDepthSensingMesh();bt!==null&&wo(bt,K,-1/0,b.sortObjects)}wo(w,K,0,b.sortObjects),M.finish(),b.sortObjects===!0&&M.sort(tt,ot),ht=Rt.enabled===!1||Rt.isPresenting===!1||Rt.hasDepthSensing()===!1,ht&&Jt.addToRenderList(M,w),this.info.render.frame++,V===!0&&Ct.beginShadows();const lt=S.state.shadowsArray;Kt.render(lt,w,K),V===!0&&Ct.endShadows(),this.info.autoReset===!0&&this.info.reset();const ut=M.opaque,Q=M.transmissive;if(S.setupLights(),K.isArrayCamera){const bt=K.cameras;if(Q.length>0)for(let It=0,Vt=bt.length;It<Vt;It++){const Nt=bt[It];yr(ut,Q,w,Nt)}ht&&Jt.render(w);for(let It=0,Vt=bt.length;It<Vt;It++){const Nt=bt[It];Yl(M,w,Nt,Nt.viewport)}}else Q.length>0&&yr(ut,Q,w,K),ht&&Jt.render(w),Yl(M,w,K);P!==null&&N===0&&(ue.updateMultisampleRenderTarget(P),ue.updateRenderTargetMipmap(P)),w.isScene===!0&&w.onAfterRender(b,w,K),Pt.resetDefaultState(),R=-1,C=null,U.pop(),U.length>0?(S=U[U.length-1],V===!0&&Ct.setGlobalState(b.clippingPlanes,S.state.camera)):S=null,L.pop(),L.length>0?M=L[L.length-1]:M=null};function wo(w,K,lt,ut){if(w.visible===!1)return;if(w.layers.test(K.layers)){if(w.isGroup)lt=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(K);else if(w.isLight)S.pushLight(w),w.castShadow&&S.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||H.intersectsSprite(w)){ut&&Ut.setFromMatrixPosition(w.matrixWorld).applyMatrix4(ct);const It=it.update(w),Vt=w.material;Vt.visible&&M.push(w,It,Vt,lt,Ut.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||H.intersectsObject(w))){const It=it.update(w),Vt=w.material;if(ut&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ut.copy(w.boundingSphere.center)):(It.boundingSphere===null&&It.computeBoundingSphere(),Ut.copy(It.boundingSphere.center)),Ut.applyMatrix4(w.matrixWorld).applyMatrix4(ct)),Array.isArray(Vt)){const Nt=It.groups;for(let Wt=0,ne=Nt.length;Wt<ne;Wt++){const te=Nt[Wt],ye=Vt[te.materialIndex];ye&&ye.visible&&M.push(w,It,ye,lt,Ut.z,te)}}else Vt.visible&&M.push(w,It,Vt,lt,Ut.z,null)}}const bt=w.children;for(let It=0,Vt=bt.length;It<Vt;It++)wo(bt[It],K,lt,ut)}function Yl(w,K,lt,ut){const Q=w.opaque,bt=w.transmissive,It=w.transparent;S.setupLightsView(lt),V===!0&&Ct.setGlobalState(b.clippingPlanes,lt),ut&&Ht.viewport(I.copy(ut)),Q.length>0&&ca(Q,K,lt),bt.length>0&&ca(bt,K,lt),It.length>0&&ca(It,K,lt),Ht.buffers.depth.setTest(!0),Ht.buffers.depth.setMask(!0),Ht.buffers.color.setMask(!0),Ht.setPolygonOffset(!1)}function yr(w,K,lt,ut){if((lt.isScene===!0?lt.overrideMaterial:null)!==null)return;S.state.transmissionRenderTarget[ut.id]===void 0&&(S.state.transmissionRenderTarget[ut.id]=new ss(1,1,{generateMipmaps:!0,type:kt.has("EXT_color_buffer_half_float")||kt.has("EXT_color_buffer_float")?kl:oa,minFilter:ns,samples:4,stencilBuffer:c,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Oe.workingColorSpace}));const bt=S.state.transmissionRenderTarget[ut.id],It=ut.viewport||I;bt.setSize(It.z*b.transmissionResolutionScale,It.w*b.transmissionResolutionScale);const Vt=b.getRenderTarget(),Nt=b.getActiveCubeFace(),Wt=b.getActiveMipmapLevel();b.setRenderTarget(bt),b.getClearColor(dt),pt=b.getClearAlpha(),pt<1&&b.setClearColor(16777215,.5),b.clear(),ht&&Jt.render(lt);const ne=b.toneMapping;b.toneMapping=_r;const te=ut.viewport;if(ut.viewport!==void 0&&(ut.viewport=void 0),S.setupLightsView(ut),V===!0&&Ct.setGlobalState(b.clippingPlanes,ut),ca(w,lt,ut),ue.updateMultisampleRenderTarget(bt),ue.updateRenderTargetMipmap(bt),kt.has("WEBGL_multisampled_render_to_texture")===!1){let ye=!1;for(let Be=0,$e=K.length;Be<$e;Be++){const ze=K[Be],Ue=ze.object,ee=ze.geometry,Pe=ze.material,xe=ze.group;if(Pe.side===Ua&&Ue.layers.test(ut.layers)){const vn=Pe.side;Pe.side=ei,Pe.needsUpdate=!0,Mr(Ue,lt,ut,ee,Pe,xe),Pe.side=vn,Pe.needsUpdate=!0,ye=!0}}ye===!0&&(ue.updateMultisampleRenderTarget(bt),ue.updateRenderTargetMipmap(bt))}b.setRenderTarget(Vt,Nt,Wt),b.setClearColor(dt,pt),te!==void 0&&(ut.viewport=te),b.toneMapping=ne}function ca(w,K,lt){const ut=K.isScene===!0?K.overrideMaterial:null;for(let Q=0,bt=w.length;Q<bt;Q++){const It=w[Q],Vt=It.object,Nt=It.geometry,Wt=It.group;let ne=It.material;ne.allowOverride===!0&&ut!==null&&(ne=ut),Vt.layers.test(lt.layers)&&Mr(Vt,K,lt,Nt,ne,Wt)}}function Mr(w,K,lt,ut,Q,bt){w.onBeforeRender(b,K,lt,ut,Q,bt),w.modelViewMatrix.multiplyMatrices(lt.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),Q.onBeforeRender(b,K,lt,ut,w,bt),Q.transparent===!0&&Q.side===Ua&&Q.forceSinglePass===!1?(Q.side=ei,Q.needsUpdate=!0,b.renderBufferDirect(lt,K,ut,Q,w,bt),Q.side=vr,Q.needsUpdate=!0,b.renderBufferDirect(lt,K,ut,Q,w,bt),Q.side=Ua):b.renderBufferDirect(lt,K,ut,Q,w,bt),w.onAfterRender(b,K,lt,ut,Q,bt)}function mi(w,K,lt){K.isScene!==!0&&(K=xt);const ut=Gt.get(w),Q=S.state.lights,bt=S.state.shadowsArray,It=Q.state.version,Vt=_t.getParameters(w,Q.state,bt,K,lt),Nt=_t.getProgramCacheKey(Vt);let Wt=ut.programs;ut.environment=w.isMeshStandardMaterial?K.environment:null,ut.fog=K.fog,ut.envMap=(w.isMeshStandardMaterial?Ze:We).get(w.envMap||ut.environment),ut.envMapRotation=ut.environment!==null&&w.envMap===null?K.environmentRotation:w.envMapRotation,Wt===void 0&&(w.addEventListener("dispose",St),Wt=new Map,ut.programs=Wt);let ne=Wt.get(Nt);if(ne!==void 0){if(ut.currentProgram===ne&&ut.lightsStateVersion===It)return Oa(w,Vt),ne}else Vt.uniforms=_t.getUniforms(w),w.onBeforeCompile(Vt,b),ne=_t.acquireProgram(Vt,Nt),Wt.set(Nt,ne),ut.uniforms=Vt.uniforms;const te=ut.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(te.clippingPlanes=Ct.uniform),Oa(w,Vt),ut.needsLights=jl(w),ut.lightsStateVersion=It,ut.needsLights&&(te.ambientLightColor.value=Q.state.ambient,te.lightProbe.value=Q.state.probe,te.directionalLights.value=Q.state.directional,te.directionalLightShadows.value=Q.state.directionalShadow,te.spotLights.value=Q.state.spot,te.spotLightShadows.value=Q.state.spotShadow,te.rectAreaLights.value=Q.state.rectArea,te.ltc_1.value=Q.state.rectAreaLTC1,te.ltc_2.value=Q.state.rectAreaLTC2,te.pointLights.value=Q.state.point,te.pointLightShadows.value=Q.state.pointShadow,te.hemisphereLights.value=Q.state.hemi,te.directionalShadowMap.value=Q.state.directionalShadowMap,te.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,te.spotShadowMap.value=Q.state.spotShadowMap,te.spotLightMatrix.value=Q.state.spotLightMatrix,te.spotLightMap.value=Q.state.spotLightMap,te.pointShadowMap.value=Q.state.pointShadowMap,te.pointShadowMatrix.value=Q.state.pointShadowMatrix),ut.currentProgram=ne,ut.uniformsList=null,ne}function Er(w){if(w.uniformsList===null){const K=w.currentProgram.getUniforms();w.uniformsList=Zc.seqWithValue(K.seq,w.uniforms)}return w.uniformsList}function Oa(w,K){const lt=Gt.get(w);lt.outputColorSpace=K.outputColorSpace,lt.batching=K.batching,lt.batchingColor=K.batchingColor,lt.instancing=K.instancing,lt.instancingColor=K.instancingColor,lt.instancingMorph=K.instancingMorph,lt.skinning=K.skinning,lt.morphTargets=K.morphTargets,lt.morphNormals=K.morphNormals,lt.morphColors=K.morphColors,lt.morphTargetsCount=K.morphTargetsCount,lt.numClippingPlanes=K.numClippingPlanes,lt.numIntersection=K.numClipIntersection,lt.vertexAlphas=K.vertexAlphas,lt.vertexTangents=K.vertexTangents,lt.toneMapping=K.toneMapping}function Wl(w,K,lt,ut,Q){K.isScene!==!0&&(K=xt),ue.resetTextureUnits();const bt=K.fog,It=ut.isMeshStandardMaterial?K.environment:null,Vt=P===null?b.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Eo,Nt=(ut.isMeshStandardMaterial?Ze:We).get(ut.envMap||It),Wt=ut.vertexColors===!0&&!!lt.attributes.color&&lt.attributes.color.itemSize===4,ne=!!lt.attributes.tangent&&(!!ut.normalMap||ut.anisotropy>0),te=!!lt.morphAttributes.position,ye=!!lt.morphAttributes.normal,Be=!!lt.morphAttributes.color;let $e=_r;ut.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&($e=b.toneMapping);const ze=lt.morphAttributes.position||lt.morphAttributes.normal||lt.morphAttributes.color,Ue=ze!==void 0?ze.length:0,ee=Gt.get(ut),Pe=S.state.lights;if(V===!0&&(ft===!0||w!==C)){const rn=w===C&&ut.id===R;Ct.setState(ut,w,rn)}let xe=!1;ut.version===ee.__version?(ee.needsLights&&ee.lightsStateVersion!==Pe.state.version||ee.outputColorSpace!==Vt||Q.isBatchedMesh&&ee.batching===!1||!Q.isBatchedMesh&&ee.batching===!0||Q.isBatchedMesh&&ee.batchingColor===!0&&Q.colorTexture===null||Q.isBatchedMesh&&ee.batchingColor===!1&&Q.colorTexture!==null||Q.isInstancedMesh&&ee.instancing===!1||!Q.isInstancedMesh&&ee.instancing===!0||Q.isSkinnedMesh&&ee.skinning===!1||!Q.isSkinnedMesh&&ee.skinning===!0||Q.isInstancedMesh&&ee.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&ee.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&ee.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&ee.instancingMorph===!1&&Q.morphTexture!==null||ee.envMap!==Nt||ut.fog===!0&&ee.fog!==bt||ee.numClippingPlanes!==void 0&&(ee.numClippingPlanes!==Ct.numPlanes||ee.numIntersection!==Ct.numIntersection)||ee.vertexAlphas!==Wt||ee.vertexTangents!==ne||ee.morphTargets!==te||ee.morphNormals!==ye||ee.morphColors!==Be||ee.toneMapping!==$e||ee.morphTargetsCount!==Ue)&&(xe=!0):(xe=!0,ee.__version=ut.version);let vn=ee.currentProgram;xe===!0&&(vn=mi(ut,K,Q));let ni=!1,Ne=!1,za=!1;const Ke=vn.getUniforms(),Gn=ee.uniforms;if(Ht.useProgram(vn.program)&&(ni=!0,Ne=!0,za=!0),ut.id!==R&&(R=ut.id,Ne=!0),ni||C!==w){Ht.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Ke.setValue(G,"projectionMatrix",w.projectionMatrix),Ke.setValue(G,"viewMatrix",w.matrixWorldInverse);const zn=Ke.map.cameraPosition;zn!==void 0&&zn.setValue(G,Dt.setFromMatrixPosition(w.matrixWorld)),oe.logarithmicDepthBuffer&&Ke.setValue(G,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(ut.isMeshPhongMaterial||ut.isMeshToonMaterial||ut.isMeshLambertMaterial||ut.isMeshBasicMaterial||ut.isMeshStandardMaterial||ut.isShaderMaterial)&&Ke.setValue(G,"isOrthographic",w.isOrthographicCamera===!0),C!==w&&(C=w,Ne=!0,za=!0)}if(Q.isSkinnedMesh){Ke.setOptional(G,Q,"bindMatrix"),Ke.setOptional(G,Q,"bindMatrixInverse");const rn=Q.skeleton;rn&&(rn.boneTexture===null&&rn.computeBoneTexture(),Ke.setValue(G,"boneTexture",rn.boneTexture,ue))}Q.isBatchedMesh&&(Ke.setOptional(G,Q,"batchingTexture"),Ke.setValue(G,"batchingTexture",Q._matricesTexture,ue),Ke.setOptional(G,Q,"batchingIdTexture"),Ke.setValue(G,"batchingIdTexture",Q._indirectTexture,ue),Ke.setOptional(G,Q,"batchingColorTexture"),Q._colorsTexture!==null&&Ke.setValue(G,"batchingColorTexture",Q._colorsTexture,ue));const cn=lt.morphAttributes;if((cn.position!==void 0||cn.normal!==void 0||cn.color!==void 0)&&At.update(Q,lt,vn),(Ne||ee.receiveShadow!==Q.receiveShadow)&&(ee.receiveShadow=Q.receiveShadow,Ke.setValue(G,"receiveShadow",Q.receiveShadow)),ut.isMeshGouraudMaterial&&ut.envMap!==null&&(Gn.envMap.value=Nt,Gn.flipEnvMap.value=Nt.isCubeTexture&&Nt.isRenderTargetTexture===!1?-1:1),ut.isMeshStandardMaterial&&ut.envMap===null&&K.environment!==null&&(Gn.envMapIntensity.value=K.environmentIntensity),Ne&&(Ke.setValue(G,"toneMappingExposure",b.toneMappingExposure),ee.needsLights&&sf(Gn,za),bt&&ut.fog===!0&&Mt.refreshFogUniforms(Gn,bt),Mt.refreshMaterialUniforms(Gn,ut,Z,rt,S.state.transmissionRenderTarget[w.id]),Zc.upload(G,Er(ee),Gn,ue)),ut.isShaderMaterial&&ut.uniformsNeedUpdate===!0&&(Zc.upload(G,Er(ee),Gn,ue),ut.uniformsNeedUpdate=!1),ut.isSpriteMaterial&&Ke.setValue(G,"center",Q.center),Ke.setValue(G,"modelViewMatrix",Q.modelViewMatrix),Ke.setValue(G,"normalMatrix",Q.normalMatrix),Ke.setValue(G,"modelMatrix",Q.matrixWorld),ut.isShaderMaterial||ut.isRawShaderMaterial){const rn=ut.uniformsGroups;for(let zn=0,us=rn.length;zn<us;zn++){const Xi=rn[zn];fe.update(Xi,vn),fe.bind(Xi,vn)}}return vn}function sf(w,K){w.ambientLightColor.needsUpdate=K,w.lightProbe.needsUpdate=K,w.directionalLights.needsUpdate=K,w.directionalLightShadows.needsUpdate=K,w.pointLights.needsUpdate=K,w.pointLightShadows.needsUpdate=K,w.spotLights.needsUpdate=K,w.spotLightShadows.needsUpdate=K,w.rectAreaLights.needsUpdate=K,w.hemisphereLights.needsUpdate=K}function jl(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(w,K,lt){const ut=Gt.get(w);ut.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,ut.__autoAllocateDepthBuffer===!1&&(ut.__useRenderToTexture=!1),Gt.get(w.texture).__webglTexture=K,Gt.get(w.depthTexture).__webglTexture=ut.__autoAllocateDepthBuffer?void 0:lt,ut.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,K){const lt=Gt.get(w);lt.__webglFramebuffer=K,lt.__useDefaultFramebuffer=K===void 0};const Do=G.createFramebuffer();this.setRenderTarget=function(w,K=0,lt=0){P=w,z=K,N=lt;let ut=!0,Q=null,bt=!1,It=!1;if(w){const Nt=Gt.get(w);if(Nt.__useDefaultFramebuffer!==void 0)Ht.bindFramebuffer(G.FRAMEBUFFER,null),ut=!1;else if(Nt.__webglFramebuffer===void 0)ue.setupRenderTarget(w);else if(Nt.__hasExternalTextures)ue.rebindTextures(w,Gt.get(w.texture).__webglTexture,Gt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const te=w.depthTexture;if(Nt.__boundDepthTexture!==te){if(te!==null&&Gt.has(te)&&(w.width!==te.image.width||w.height!==te.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ue.setupDepthRenderbuffer(w)}}const Wt=w.texture;(Wt.isData3DTexture||Wt.isDataArrayTexture||Wt.isCompressedArrayTexture)&&(It=!0);const ne=Gt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(ne[K])?Q=ne[K][lt]:Q=ne[K],bt=!0):w.samples>0&&ue.useMultisampledRTT(w)===!1?Q=Gt.get(w).__webglMultisampledFramebuffer:Array.isArray(ne)?Q=ne[lt]:Q=ne,I.copy(w.viewport),nt.copy(w.scissor),st=w.scissorTest}else I.copy(wt).multiplyScalar(Z).floor(),nt.copy(Ft).multiplyScalar(Z).floor(),st=ie;if(lt!==0&&(Q=Do),Ht.bindFramebuffer(G.FRAMEBUFFER,Q)&&ut&&Ht.drawBuffers(w,Q),Ht.viewport(I),Ht.scissor(nt),Ht.setScissorTest(st),bt){const Nt=Gt.get(w.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+K,Nt.__webglTexture,lt)}else if(It){const Nt=K;for(let Wt=0;Wt<w.textures.length;Wt++){const ne=Gt.get(w.textures[Wt]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Wt,ne.__webglTexture,lt,Nt)}}else if(w!==null&&lt!==0){const Nt=Gt.get(w.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Nt.__webglTexture,lt)}R=-1},this.readRenderTargetPixels=function(w,K,lt,ut,Q,bt,It,Vt=0){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=Gt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&It!==void 0&&(Nt=Nt[It]),Nt){Ht.bindFramebuffer(G.FRAMEBUFFER,Nt);try{const Wt=w.textures[Vt],ne=Wt.format,te=Wt.type;if(!oe.textureFormatReadable(ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!oe.textureTypeReadable(te)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=w.width-ut&&lt>=0&&lt<=w.height-Q&&(w.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Vt),G.readPixels(K,lt,ut,Q,Qt.convert(ne),Qt.convert(te),bt))}finally{const Wt=P!==null?Gt.get(P).__webglFramebuffer:null;Ht.bindFramebuffer(G.FRAMEBUFFER,Wt)}}},this.readRenderTargetPixelsAsync=async function(w,K,lt,ut,Q,bt,It,Vt=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Nt=Gt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&It!==void 0&&(Nt=Nt[It]),Nt)if(K>=0&&K<=w.width-ut&&lt>=0&&lt<=w.height-Q){Ht.bindFramebuffer(G.FRAMEBUFFER,Nt);const Wt=w.textures[Vt],ne=Wt.format,te=Wt.type;if(!oe.textureFormatReadable(ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!oe.textureTypeReadable(te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ye=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,ye),G.bufferData(G.PIXEL_PACK_BUFFER,bt.byteLength,G.STREAM_READ),w.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Vt),G.readPixels(K,lt,ut,Q,Qt.convert(ne),Qt.convert(te),0);const Be=P!==null?Gt.get(P).__webglFramebuffer:null;Ht.bindFramebuffer(G.FRAMEBUFFER,Be);const $e=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await H1(G,$e,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,ye),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,bt),G.deleteBuffer(ye),G.deleteSync($e),bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,K=null,lt=0){const ut=Math.pow(2,-lt),Q=Math.floor(w.image.width*ut),bt=Math.floor(w.image.height*ut),It=K!==null?K.x:0,Vt=K!==null?K.y:0;ue.setTexture2D(w,0),G.copyTexSubImage2D(G.TEXTURE_2D,lt,0,0,It,Vt,Q,bt),Ht.unbindTexture()};const Tr=G.createFramebuffer(),of=G.createFramebuffer();this.copyTextureToTexture=function(w,K,lt=null,ut=null,Q=0,bt=null){bt===null&&(Q!==0?(vo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),bt=Q,Q=0):bt=0);let It,Vt,Nt,Wt,ne,te,ye,Be,$e;const ze=w.isCompressedTexture?w.mipmaps[bt]:w.image;if(lt!==null)It=lt.max.x-lt.min.x,Vt=lt.max.y-lt.min.y,Nt=lt.isBox3?lt.max.z-lt.min.z:1,Wt=lt.min.x,ne=lt.min.y,te=lt.isBox3?lt.min.z:0;else{const cn=Math.pow(2,-Q);It=Math.floor(ze.width*cn),Vt=Math.floor(ze.height*cn),w.isDataArrayTexture?Nt=ze.depth:w.isData3DTexture?Nt=Math.floor(ze.depth*cn):Nt=1,Wt=0,ne=0,te=0}ut!==null?(ye=ut.x,Be=ut.y,$e=ut.z):(ye=0,Be=0,$e=0);const Ue=Qt.convert(K.format),ee=Qt.convert(K.type);let Pe;K.isData3DTexture?(ue.setTexture3D(K,0),Pe=G.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(ue.setTexture2DArray(K,0),Pe=G.TEXTURE_2D_ARRAY):(ue.setTexture2D(K,0),Pe=G.TEXTURE_2D),G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,K.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,K.unpackAlignment);const xe=G.getParameter(G.UNPACK_ROW_LENGTH),vn=G.getParameter(G.UNPACK_IMAGE_HEIGHT),ni=G.getParameter(G.UNPACK_SKIP_PIXELS),Ne=G.getParameter(G.UNPACK_SKIP_ROWS),za=G.getParameter(G.UNPACK_SKIP_IMAGES);G.pixelStorei(G.UNPACK_ROW_LENGTH,ze.width),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,ze.height),G.pixelStorei(G.UNPACK_SKIP_PIXELS,Wt),G.pixelStorei(G.UNPACK_SKIP_ROWS,ne),G.pixelStorei(G.UNPACK_SKIP_IMAGES,te);const Ke=w.isDataArrayTexture||w.isData3DTexture,Gn=K.isDataArrayTexture||K.isData3DTexture;if(w.isDepthTexture){const cn=Gt.get(w),rn=Gt.get(K),zn=Gt.get(cn.__renderTarget),us=Gt.get(rn.__renderTarget);Ht.bindFramebuffer(G.READ_FRAMEBUFFER,zn.__webglFramebuffer),Ht.bindFramebuffer(G.DRAW_FRAMEBUFFER,us.__webglFramebuffer);for(let Xi=0;Xi<Nt;Xi++)Ke&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Gt.get(w).__webglTexture,Q,te+Xi),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Gt.get(K).__webglTexture,bt,$e+Xi)),G.blitFramebuffer(Wt,ne,It,Vt,ye,Be,It,Vt,G.DEPTH_BUFFER_BIT,G.NEAREST);Ht.bindFramebuffer(G.READ_FRAMEBUFFER,null),Ht.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(Q!==0||w.isRenderTargetTexture||Gt.has(w)){const cn=Gt.get(w),rn=Gt.get(K);Ht.bindFramebuffer(G.READ_FRAMEBUFFER,Tr),Ht.bindFramebuffer(G.DRAW_FRAMEBUFFER,of);for(let zn=0;zn<Nt;zn++)Ke?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,cn.__webglTexture,Q,te+zn):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,cn.__webglTexture,Q),Gn?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,rn.__webglTexture,bt,$e+zn):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,rn.__webglTexture,bt),Q!==0?G.blitFramebuffer(Wt,ne,It,Vt,ye,Be,It,Vt,G.COLOR_BUFFER_BIT,G.NEAREST):Gn?G.copyTexSubImage3D(Pe,bt,ye,Be,$e+zn,Wt,ne,It,Vt):G.copyTexSubImage2D(Pe,bt,ye,Be,Wt,ne,It,Vt);Ht.bindFramebuffer(G.READ_FRAMEBUFFER,null),Ht.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else Gn?w.isDataTexture||w.isData3DTexture?G.texSubImage3D(Pe,bt,ye,Be,$e,It,Vt,Nt,Ue,ee,ze.data):K.isCompressedArrayTexture?G.compressedTexSubImage3D(Pe,bt,ye,Be,$e,It,Vt,Nt,Ue,ze.data):G.texSubImage3D(Pe,bt,ye,Be,$e,It,Vt,Nt,Ue,ee,ze):w.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,bt,ye,Be,It,Vt,Ue,ee,ze.data):w.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,bt,ye,Be,ze.width,ze.height,Ue,ze.data):G.texSubImage2D(G.TEXTURE_2D,bt,ye,Be,It,Vt,Ue,ee,ze);G.pixelStorei(G.UNPACK_ROW_LENGTH,xe),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,vn),G.pixelStorei(G.UNPACK_SKIP_PIXELS,ni),G.pixelStorei(G.UNPACK_SKIP_ROWS,Ne),G.pixelStorei(G.UNPACK_SKIP_IMAGES,za),bt===0&&K.generateMipmaps&&G.generateMipmap(Pe),Ht.unbindTexture()},this.copyTextureToTexture3D=function(w,K,lt=null,ut=null,Q=0){return vo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,K,lt,ut,Q)},this.initRenderTarget=function(w){Gt.get(w).__webglFramebuffer===void 0&&ue.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?ue.setTextureCube(w,0):w.isData3DTexture?ue.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?ue.setTexture2DArray(w,0):ue.setTexture2D(w,0),Ht.unbindTexture()},this.resetState=function(){z=0,N=0,P=null,Ht.reset(),Pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ra}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorSpace=Oe._getDrawingBufferColorSpace(e),i.unpackColorSpace=Oe._getUnpackColorSpace()}}const NS=(o,e,i)=>Math.max(e,Math.min(i,o)),Wx=o=>(o=NS(o,0,1),o*o*(3-2*o));function hC(o,e,i=!0){const r=Math.floor(o.d/Ce),l=Ln(o.seed,r),c=Ln(o.seed,o.target),h=o.target*Ce+c.fork-o.d,d=o.d-r*Ce,m=NS((1-e)*1.1,0,.67),p=l&&!l.traffic&&!c.traffic&&o.lastPass>=r&&h>Math.max(10,o.speed*.95)?Wx((d-l.check)/3)*Wx((h-Math.max(10,o.speed*.95))/5):0,_=i?p:0,g=(l==null?void 0:l.stage.theme)??0,x=r%2===0?1:-1,y=sa(o),T={x:y*.22,y:18+m*10,z:17+m*7,lookX:y*.12,lookZ:-11-m*3,fov:55+m*9},D=g===0||g===2;return{x:T.x+_*x*(D?9:5),y:T.y-_*(D?4:6),z:T.z+_*1.5,lookX:T.lookX,lookY:_*.8,lookZ:T.lookZ+_*3,fov:T.fov-_*3,scenic:_,overview:h<Math.max(10,o.speed*.95)}}const Kc=[{sky:"#a9c9b0",fog:"#a9c9b0",earth:"#70956b",edge:"#506f54",grass:"#87ad6a",tree:["#426c49","#548557","#6f9d5c"],rock:"#8b9b87",water:"#608f8a"},{sky:"#d5c3a4",fog:"#d5c3a4",earth:"#a99c82",edge:"#827e70",grass:"#c5ac77",tree:["#756a54","#9b7950","#b29262"],rock:"#8e8274",water:"#909589"},{sky:"#b8d7e5",fog:"#b8d7e5",earth:"#e5eff0",edge:"#a3c0cc",grass:"#f5f7ed",tree:["#527e87","#668b91","#94b6b5"],rock:"#9db5c3",water:"#7cabbb"},{sky:"#27354f",fog:"#27354f",earth:"#434c60",edge:"#33384c",grass:"#52627a",tree:["#59738a","#4f6179","#766481"],rock:"#54617c",water:"#344d68"}],Ai=(o,e=0,i=0)=>{const r=Math.sin(o*127.13+e*311.77+i*74.21)*43758.5453;return r-Math.floor(r)},dC=o=>new we(o),Sr={box:new ls(1,1,1),cone:new Mm(1,1,6),cylinder:new Vl(1,1,1,10),rock:new Tm(1,0),sphere:new bm(1,10,8),wheel:new Vl(1,1,1,12)},vp=new Map;function wi(o,e=!1){const i=o+":"+e;return vp.has(i)||vp.set(i,e?new is({color:o}):new yT({color:o,roughness:.86,metalness:0})),vp.get(i)}function Co(o,e,i,r,l,c,h=1,d=1,m=1,p=0){const _=new Fn(e,i);return _.position.set(r,l,c),_.scale.set(h,d,m),_.rotation.y=p,o.add(_),_}const he=(o,e,i,r,l,c,h,d,m=0,p=!1)=>Co(o,Sr.box,wi(e,p),i,r,l,c,h,d,m),xp=(o,e,i,r,l,c,h,d=c)=>Co(o,Sr.cone,wi(e),i,r,l,c,h,d),as=(o,e,i,r,l,c,h,d=c)=>Co(o,Sr.cylinder,wi(e),i,r,l,c,h,d),Sp=(o,e,i,r,l,c,h,d=c)=>Co(o,Sr.rock,wi(e),i,r,l,c,h,d,Ai(i,l)*6);function Rm({body:o="#edac41",roof:e="#334a43",small:i=!1}={}){const r=new ki;he(r,"#293638",0,.38,0,1.65,.34,2.88),he(r,o,0,.91,-.2,1.52,.88,2.18),he(r,e,0,1.78,.53,1.64,.24,1.22),he(r,o,0,1.32,.53,1.49,.84,1.05),he(r,"#719eaa",0,1.43,-.02,1.16,.5,.06,0,!0);for(const l of[-1,1]){he(r,"#719eaa",l*.753,1.44,.54,.04,.47,.6,0,!0),he(r,"#f4d58d",l*.78,.92,-.2,.035,.12,2.16);for(const c of[-.93,.92]){const h=as(r,"#263037",l*.78,.36,c,.33,.24);h.rotation.z=Math.PI/2;const d=as(r,"#a49777",l*.92,.36,c,.16,.07);d.rotation.z=Math.PI/2}he(r,"#fdf2bd",l*.49,.83,-1.32,.28,.27,.075,0,!0),he(r,"#542b28",l*.5,.66,1.28,.22,.21,.05)}he(r,"#a25b2a",0,.47,-1.39,1.68,.26,.27),he(r,"#33413d",0,.91,-1.31,.68,.32,.08);for(let l=0;l<4;l++)he(r,"#7c998e",0,.81+l*.06,-1.36,.59,.023,.03);return as(r,e,0,1.55,-.79,.19,.48),as(r,e,0,1.82,-.79,.27,.11),i&&r.scale.setScalar(.88),r}function LS(){const o=new ki;he(o,"#29433e",0,.47,0,1.48,.36,2.42),he(o,"#a77942",0,.91,0,1.46,.76,2.26),he(o,"#dcb16a",0,1.34,0,1.55,.14,2.36);for(const e of[-1,1]){for(let i=0;i<5;i++)he(o,"#795832",e*.74,1.01,-.88+i*.44,.075,.65,.09);for(const i of[-.8,.8]){let r=as(o,"#283438",e*.77,.33,i,.28,.22);r.rotation.z=Math.PI/2}}return o}function Ul(o,e,i,r,l,c){const h=[],d=[];for(let _=0;_<e.length;_++){const g=e[_],x=e[Math.max(0,_-1)],y=e[Math.min(e.length-1,_+1)],T=y.x-x.x,D=y.z-x.z,M=Math.hypot(T,D)||1,S=-D/M,L=T/M;if(h.push(g.x+S*i*.5,r,g.z+L*i*.5,g.x-S*i*.5,r,g.z-L*i*.5),_){const U=_*2;d.push(U-2,U,U-1,U-1,U,U+1)}}const m=new pi;m.setAttribute("position",new gn(h,3)),m.setIndex(d),m.computeVertexNormals(),c.push(m);const p=new Fn(m,l);return o.add(p),p}function kc(o,e,i,r,l=0){const c=Math.max(2,Math.ceil((r-i)*3));return Array.from({length:c+1},(h,d)=>{const m=i+(r-i)*d/c;return{x:o?ti(m,e,o)+l:l,z:-m}})}function pC(o,e,i){const r=e?[[0,0,e.fork],[1,e.fork,e.end],[-1,e.fork,e.end],[0,e.end,Ce]].filter(([,m,p])=>p-m>.01):[[0,0,Ce]],l=[];for(const[m,p,_]of r){const g=kc(e,m,p,_);Ul(o,g,2.48,.055,wi("#676957"),i);for(const x of[-.68,.68])Ul(o,kc(e,m,p,_,x),.13,.255,wi("#c9d1cd"),i),Ul(o,kc(e,m,p,_,x),.19,.17,wi("#444e4c"),i);for(let x=p+.35;x<_;x+=.72){const y=e?ti(x,m,e):0,T=e?(ti(x+.05,m,e)-ti(x-.05,m,e))/.1:0;l.push({x:y,z:-x,angle:-Math.atan(T)})}}const c=new MS(Sr.box,wi("#8c6846"),l.length),h=new Sn;l.forEach((m,p)=>{h.position.set(m.x,.115,m.z),h.rotation.y=m.angle,h.scale.set(1.92,.14,.23),h.updateMatrix(),c.setMatrixAt(p,h.matrix)}),o.add(c);const d={};if(e)for(const m of[-1,1]){let p=Ul(o,kc(e,m,e.fork+.12,e.end-.12),.49,.286,wi("#ffe17a",!0),i);p.visible=!1,d[m]=p}return d}function mC(o,e,i,r){const l=e==="blocked"?"#ff6654":e==="timed"?"#ffcd64":"#7cf2a0",c=new ki;c.position.set(i,0,r),o.add(c),he(c,"#2e3e39",0,.16,0,.74,.32,.74),as(c,"#3e5050",0,1.05,0,.105,1.88),he(c,"#253637",0,2.04,0,.78,.96,.48);const h=Co(c,Sr.sphere,wi(l,!0),0,2.13,.25,.28,.28,.145);return he(c,l,0,1.75,.25,.48,.1,.065,0,!0),he(c,l,0,2.53,0,.69,.09,.44,0,!0),h}function gC(o,e,i){const r=(i==null?void 0:i.stage.theme)??0,l=Kc[r],c=r===2||r===0&&e>=4&&e%5===4;if(he(o,l.earth,0,-.54,-13,c?20:72,1,Ce+.1),c){he(o,l.water,0,-5.1,-13,72,.3,Ce+.1);for(const h of[-3,-13,-23])he(o,l.rock,-6,-2.6,h,2.2,4,2.8),he(o,l.rock,6,-2.6,h,2.2,4,2.8);for(const h of[-1,1]){he(o,"#9fafa6",h*9.55,.1,-13,.25,.75,Ce);for(let d=0;d<8;d++)he(o,"#c2c9bb",h*9.55,.65,-1.5-d*3.3,.25,.45,.25)}}for(const h of[-1,1])for(let d=0;d<8;d++){const m=-1-d*3.25+Ai(e,h,d)*1.2,p=h*(12+Ai(e,d,h)*17),_=2.3+Ai(e,d,8)*4;if(r===1){const g=["#a36047","#497c76","#b69b61","#7e8583"][Math.floor(Ai(e,d,h+9)*4)];he(o,g,p,.68,m,3.9,1.4,2.3);for(let x=0;x<4;x++)he(o,"#43534e",p-1.55+x*.97,.68,m+1.17,.065,1.2,.07);d%3===0&&he(o,"#c9b189",p,1.55,m,3.5,.65,2.1),d===3&&(he(o,"#516064",h*28,3,m,6,6,9),he(o,"#b9a970",h*28,6.1,m,6.8,.3,9.6))}else if(r===3){const g=l.tree[Math.floor(Ai(e,d,h+2)*3)];he(o,g,p,_/2,m,3.8,_,3),he(o,"#293a50",p,_+.08,m,4.1,.18,3.3);const x=d%2?"#f1a0ce":"#79e1d9";for(let y=1;y<_;y+=1.1)he(o,x,p,y,m+1.52,2.5,.15,.045,0,!0);d%3===0&&he(o,x,p,_+.35,m,2.2,.52,.1,0,!0)}else if(c)Sp(o,l.rock,p,-1.8,m,4.8,_*1.1,4.4),d%2===0&&(xp(o,l.tree[1],p,_*.8-1.4,m,1.55,3.6),xp(o,l.tree[0],p,_*.8+.1,m,1.1,2.4));else{as(o,"#82694e",p,.45,m,.19,.9);for(let g=0;g<3;g++){const x=_*(.38-g*.08);xp(o,l.tree[g],p,.85+_*(.26+g*.23),m,x,_*.68)}d%3===0&&Sp(o,l.rock,h*(10+Ai(e,d,3)*2),.08,m,.85,.6,1.2)}}if(e>=0&&e%4===2&&(r===1||r===3)){for(const h of[-1,1])he(o,l.edge,h*9.1,2.25,-23.8,1.1,4.5,1.3),he(o,l.rock,h*9.1,4.52,-23.8,1.4,.3,1.5);he(o,l.edge,0,4.68,-23.8,19.3,.42,.65);for(let h=0;h<10;h++)he(o,r===3?"#96e6d7":"#ecd19b",-8.6+h*1.9,4.72,-23.42,.65,.14,.08,0,!0)}for(const h of[-1,1]){Sp(o,l.edge,h*35,1,-14,12,7+Ai(e,h,17)*9,10);for(const d of[-3,-21])he(o,"#c9b99b",h*9.5,.49,d,.16,.98,.16),he(o,"#394e46",h*9.5,.97,d,.32,.14,.32)}}function _C(o){const e=new ki,r=Rm({body:["#c25545","#af4d43","#b75c4e","#9e4750"][o.stage.theme]});e.add(r);const l=[];for(let c=0;c<o.cars;c++){const h=LS();e.add(h),l.push(h)}return{group:e,engine:r,cars:l}}function vC(){const o=document.createElement("canvas");o.width=128,o.height=128;const e=new ST(o);e.colorSpace=$n;const i=new SS({map:e,transparent:!0,depthTest:!1}),r=new pT(i);r.scale.set(2.65,2.65,1),r.renderOrder=10;let l=-1;function c(h){const d=Math.round(h*90);if(d===l)return;l=d;const m=o.getContext("2d");m.clearRect(0,0,128,128),m.fillStyle="#273a39",m.beginPath(),m.arc(64,64,58,0,Math.PI*2),m.fill(),m.lineWidth=12;for(let _=0;_<60;_++){let g=_*Math.PI*2/60-Math.PI/2;m.strokeStyle=Math.abs(3.75*Math.cos((_+.5)*Math.PI*2/60))<=1.9?"#f77261":"#8cf09c",m.beginPath(),m.arc(64,64,45,g,g+Math.PI*2/60+.015),m.stroke()}const p=h*Math.PI*2-Math.PI/2;m.strokeStyle="#fff4cf",m.lineWidth=5,m.beginPath(),m.moveTo(64,64),m.lineTo(64+Math.cos(p)*34,64+Math.sin(p)*34),m.stroke(),m.fillStyle="#ffd16a",m.font="bold 19px Arial",m.textAlign="center",m.fillText("+4",64,90),e.needsUpdate=!0}return{sprite:r,update:c,dispose(){i.dispose(),e.dispose()}}}function xC(o){const e=new Map;for(const i of o.children){if(!i.isMesh||i.isInstancedMesh||!Object.values(Sr).includes(i.geometry))continue;const r=i.geometry.uuid+i.material.uuid;e.has(r)||e.set(r,[]),e.get(r).push(i)}for(const i of e.values()){if(i.length<2)continue;const r=new MS(i[0].geometry,i[0].material,i.length);i.forEach((l,c)=>{l.updateMatrix(),r.setMatrixAt(c,l.matrix),o.remove(l)}),o.add(r)}}function SC(o,e){const i=Ln(e,o),r=new ki,l=[],c=[];gC(r,o,i);const h=pC(r,i,l);let d=null,m=null,p=null;if(i){if(!i.traffic)for(const _ of[-1,1]){const g=i.fork+(i.check-i.fork)*.55,x=ti(g,_,i);mC(r,i.risk===_?"timed":i.hazard===_?"blocked":"clear",x+_*1.48,-g)}if(i.traffic&&i.traffic!=="exit"){const _=[],g=i.traffic==="enter"?10:2;for(let x=0;x<=20;x++)_.push({x:-3.65+7.3*x/20,z:-(g+8*x/20)});for(const x of[-.68,.68])Ul(r,_.map(y=>({x:y.x+x,z:y.z})),.11,.23,wi("#9ca8a1"),l)}if(i.risk){const _=ti(i.check,i.risk,i),g=-i.check;for(const x of[-.65,.65])he(r,"#a3b4af",_,.22,g+x,8.8,.14,.13);for(let x=0;x<10;x++)he(r,"#866b4e",_-4+x*.89,.12,g,.2,.11,1.9);d=Rm({body:"#d99350",small:!0}),d.rotation.y=Math.PI/2,d.position.set(_,0,g),r.add(d),m=vC(),m.sprite.position.set(_+i.risk*1.9,3.7,g+.3),r.add(m.sprite),c.push(m)}if(i.cargo){p=new ki,p.position.set(ti(i.check,i.cargo,i),1.35,-i.check),r.add(p);const _=Co(p,Sr.rock,wi("#f9d06f",!0),0,0,0,.6,.65,.6);_.rotation.z=.5}}return xC(r),{group:r,p:i,highlights:h,crossingTrain:d,forecast:m,cargo:p,dispose(){r.traverse(_=>{_.isInstancedMesh&&_.dispose()});for(const _ of l)_.dispose();for(const _ of c)_.dispose()}}}function yC(o,{cinematic:e=()=>!0,onFallback:i}={}){const r=document.createElement("canvas");r.className="world-canvas",r.setAttribute("aria-hidden","true");let l;try{l=new fC({canvas:r,antialias:!0,powerPreference:"high-performance",alpha:!1})}catch(tt){throw r.remove(),tt}o.before(r),l.setPixelRatio(Math.min(window.devicePixelRatio||1,1.6)),l.outputColorSpace=$n,l.toneMapping=tS,l.toneMappingExposure=1.17;const c=new hT,h=new Ri(58,1,.2,166);c.background=dC(Kc[0].sky),c.fog=new xm(Kc[0].fog,40,114);const d=new TT("#fff2dc","#4d6e75",2.1),m=new RT("#fff0cc",2.45);m.position.set(-15,28,16),c.add(d,m);const p=Rm(),_=LS();c.add(p,_);const g=new is({color:"#20352b",transparent:!0,opacity:.2,depthWrite:!1}),x=new ym(1,24),y=[new Fn(x,g),new Fn(x,g)];for(const tt of y)tt.rotation.x=-Math.PI/2,tt.scale.set(1.25,1.9,1),c.add(tt);const T=new Map,D=new Map;let M=null,S=1,L=!0,U=!1;const b=new $,F=new we,z=new $,N=new ki;c.add(N);const P=[],R=new ls(.15,.15,.15),C=[new is({color:"#ffd66e"}),new is({color:"#f8f4c1"}),new is({color:"#ff7257"})],I=window.matchMedia("(prefers-reduced-motion: reduce)");function nt(){const tt=o.clientWidth,ot=o.clientHeight;tt<1||ot<1||(S=tt/ot,h.aspect=S,h.updateProjectionMatrix(),l.setSize(tt,ot,!1))}const st=new ResizeObserver(nt);st.observe(o),nt();function dt(){for(const tt of T.values())c.remove(tt.group),tt.dispose();T.clear();for(const tt of D.values())c.remove(tt.group);D.clear()}function pt(){dt(),M=null,L=!0;for(const tt of P)N.remove(tt.mesh);P.length=0}function q(tt,ot,wt,Ft){if(U)return;M!==tt.seed&&(dt(),M=tt.seed,L=!0);const ie=Math.floor(tt.d/Ce);for(let xt=ie-1;xt<=ie+4;xt++)if(!T.has(xt)){const ht=SC(xt,M);T.set(xt,ht),c.add(ht.group)}for(const[xt,ht]of T){if(xt<ie-1||xt>ie+4){c.remove(ht.group),ht.dispose(),T.delete(xt);continue}if(ht.group.position.z=tt.d-xt*Ce,ht.p){const Tt=ht.p.traffic&&xt>=ie&&xt<=ie+1||xt===tt.target?tt.selection:xt===ie?tt.locks[xt]:0;for(const G of[-1,1])ht.highlights[G].visible=Tt===G;if(ht.crossingTrain){const{position:G}=Qc(ht.p,tt.time);ht.crossingTrain.position.x=ti(ht.p.check,ht.p.risk,ht.p)+G;const ve=Math.max(0,xt*Ce+ht.p.check-tt.d)/tt.speed;ht.forecast.update(Qc(ht.p,tt.time+ve).phase),ht.forecast.sprite.visible=xt===tt.target||xt===ie&&tt.lastPass<xt}ht.cargo&&(ht.cargo.visible=tt.lastPass<xt,ht.cargo.rotation.y=wt*1.5,ht.cargo.position.y=1.4+Math.sin(wt*3)*.13)}}const H=new Set;for(let xt=Math.max(0,ie-1);xt<=ie+4;xt++){let ve=function(kt,oe){const Ht=Ll(tt,oe,Tt.side),ae=Math.atan2(Ll(tt,oe+.1,Tt.side)-Ll(tt,oe-.1,Tt.side),.2);kt.position.set(Ht,.22,tt.d-oe),kt.rotation.y=Math.PI-ae};var Ut=ve;const ht=Ln(tt.seed,xt),Tt=Pl(tt,ht);if(!(Tt!=null&&Tt.active))continue;if(H.add(xt),!D.has(xt)){const kt=_C(ht);D.set(xt,kt),c.add(kt.group)}const G=D.get(xt);ve(G.engine,Tt.d),G.cars.forEach((kt,oe)=>ve(kt,Tt.d+(oe+1)*3.2))}for(const[xt,ht]of D)H.has(xt)||(c.remove(ht.group),D.delete(xt));function V(xt,ht,Tt){var kt;const G=sa(tt,ht),ve=Math.atan2(sa(tt,ht+.12)-sa(tt,ht-.12),.24);xt.position.set(G,.22,tt.d-ht),xt.rotation.y=-ve+((kt=Ln(tt.seed,Math.floor(tt.d/Ce)))!=null&&kt.traffic?(tt.lane-tt.selection)*.14:0),Tt.position.set(G,.08,tt.d-ht),Tt.rotation.z=ve}V(p,tt.d,y[0]),V(_,tt.d-3.3,y[1]);const ft=hC(tt,S,e()&&!I.matches),ct=L?1:1-Math.exp(-Math.max(0,Ft)*5);z.set(ft.x,ft.y,ft.z),h.position.lerp(z,ct),z.set(ft.lookX,ft.lookY,ft.lookZ),b.lerp(z,ct),h.lookAt(b),h.fov=L?ft.fov:B1.lerp(h.fov,ft.fov,ct),h.updateProjectionMatrix();const Dt=Kc[tt.stage%4];if(F.set(Dt.sky),c.background.lerp(F,L?1:Math.min(1,Ft*.85)),c.fog.color.copy(c.background),Ft>0)for(let xt=P.length-1;xt>=0;xt--){const ht=P[xt];ht.age+=Ft,ht.x+=ht.vx*Ft,ht.y+=ht.vy*Ft,ht.vy-=6*Ft,ht.z+=ht.vz*Ft,ht.mesh.position.set(ht.x,ht.y,tt.d-ht.z),ht.mesh.rotation.x+=Ft*4,ht.mesh.scale.setScalar(Math.max(.02,1-ht.age/ht.life)),ht.age>=ht.life&&(N.remove(ht.mesh),P.splice(xt,1))}L=!1,l.render(c,h)}function rt(tt,ot,wt,Ft,ie){for(let H=0;H<wt;H++){const V=new Fn(R,C[Ft==="crash"?2:H%2]);N.add(V),P.push({mesh:V,x:tt,z:ot,y:1.2,vx:(Ai(H,ie)-.5)*6,vz:(Ai(H,ie,7)-.5)*5,vy:2+Ai(H,ie,8)*5,age:0,life:.5+Ai(H,ie,3)*.6})}}const Z=tt=>{tt.preventDefault(),i==null||i()};return r.addEventListener("webglcontextlost",Z),{draw:q,reset:pt,burst:rt,dispose(){if(!U){U=!0,st.disconnect(),r.removeEventListener("webglcontextlost",Z),pt(),x.dispose(),g.dispose(),R.dispose();for(const tt of C)tt.dispose();l.dispose(),r.remove()}}}}function MC(o,{cinematic:e=()=>!0,onMode:i=()=>{}}={}){let r,l=!1;function c(){l||(r==null||r.dispose(),r=Qx(o),i("2D"))}try{r=yC(o,{cinematic:e,onFallback:c}),i("3D")}catch{c()}return{draw(...h){r.draw(...h)},reset(){r.reset()},burst(...h){r.burst(...h)},dispose(){l=!0,r==null||r.dispose()}}}function EC(){try{return localStorage.getItem("switchyard-camera")!=="steady"}catch{return!0}}function TC(){const o=pr.useRef(null),e=pr.useRef(null),i=pr.useRef(EC()),[r,l]=pr.useState(OE),[c,h]=pr.useState(i.current),[d,m]=pr.useState("3D");pr.useEffect(()=>{if(!o.current)return;const _=zE(o.current,l,{rendererFactory:g=>MC(g,{cinematic:()=>i.current,onMode:m})});return e.current=_,()=>{_.dispose(),e.current=null}},[]);function p(){const _=!i.current;i.current=_,h(_);try{localStorage.setItem("switchyard-camera",_?"cinematic":"steady")}catch{}}return{canvasRef:o,state:r,cinematic:c,rendererMode:d,toggleCamera:p,start:()=>{var _;return(_=e.current)==null?void 0:_.start()},menu:()=>{var _;return(_=e.current)==null?void 0:_.menu()},switchTrack:()=>{var _;return(_=e.current)==null?void 0:_.action()},pause:()=>{var _;return(_=e.current)==null?void 0:_.pause()},toggleSound:()=>{var _;return(_=e.current)==null?void 0:_.toggleSound()}}}function bC(){return yt.jsxs("svg",{viewBox:"0 0 28 28",width:"25",height:"25","aria-hidden":"true",children:[yt.jsx("path",{d:"M14 24V12Q14 8 6 4M14 12Q14 8 22 4",fill:"none",stroke:"currentColor",strokeWidth:"3.8",strokeLinecap:"round"}),yt.jsx("circle",{cx:"14",cy:"17",r:"2.5",fill:"#f4c965"})]})}function AC(){return yt.jsxs("svg",{viewBox:"0 0 64 64",width:"57",height:"57","aria-hidden":"true",children:[yt.jsx("path",{d:"M20 54 L44 54 M22 48 L42 48 M23 44H41M24 39H40",stroke:"#d2d5ac",strokeWidth:"3.7",strokeLinecap:"round"}),yt.jsx("rect",{x:"19",y:"12",width:"26",height:"31",rx:"8",fill:"#e4a83e",stroke:"#ffdc7f",strokeWidth:"2"}),yt.jsx("rect",{x:"24",y:"17",width:"16",height:"8",rx:"2",fill:"#b9e4dd"}),yt.jsx("path",{d:"M24 31H40",stroke:"#a85c29",strokeWidth:"3"}),yt.jsx("circle",{cx:"26",cy:"37",r:"3",fill:"#fff6bb"}),yt.jsx("circle",{cx:"38",cy:"37",r:"3",fill:"#fff6bb"})]})}function RC({state:o,pause:e,toggleSound:i,toggleCamera:r,cinematic:l,rendererMode:c}){const h=o.mode==="running";return yt.jsxs(yt.Fragment,{children:[yt.jsxs("div",{className:"hud",children:[yt.jsxs("div",{className:"wordmark",children:[yt.jsx("div",{className:"railmark",children:yt.jsx(bC,{})}),yt.jsxs("span",{children:["SWITCH",yt.jsx("span",{className:"mark-accent",children:"YARD"})]})]}),yt.jsxs("div",{className:"stats",children:[yt.jsxs("div",{className:"stat",children:[yt.jsx("span",{children:"SCORE"}),yt.jsx("strong",{children:o.score})]}),yt.jsxs("div",{className:"stat best",children:[yt.jsx("span",{children:"BEST"}),yt.jsx("strong",{children:o.best})]})]}),yt.jsxs("div",{className:"tools",children:[c==="3D"&&yt.jsx("button",{className:"icon-button camera-button","aria-label":l?"Use steady camera":"Use cinematic camera",title:l?"Cinematic camera on":"Steady camera",onClick:r,"aria-pressed":l,children:yt.jsxs("svg",{width:"19",height:"19",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round","aria-hidden":"true",children:[yt.jsx("rect",{x:"3",y:"6",width:"13",height:"12",rx:"2"}),yt.jsx("path",{d:"m16 10 5-3v10l-5-3"})]})}),yt.jsx("button",{className:"icon-button",id:"sound","aria-label":o.sound?"Mute sound":"Enable sound",title:o.sound?"Mute sound":"Enable sound",onClick:i,children:o.sound?"♪":"×"}),yt.jsx("button",{className:"icon-button",id:"pause","aria-label":o.mode==="paused"?"Resume game":"Pause game",title:"Pause or resume",disabled:!h&&o.mode!=="paused",onClick:e,children:o.mode==="paused"?"▶":"Ⅱ"})]})]}),yt.jsxs("div",{id:"pace",className:"pace",title:"Progress to next whole speed multiplier",children:[yt.jsxs("strong",{className:"stage-name",children:[o.stage," · ",o.stageName.toUpperCase()]}),yt.jsx("span",{className:"pace-sep"}),yt.jsx("span",{children:"PACE"}),yt.jsx("div",{id:"paceTrack",children:yt.jsx("i",{id:"paceFill",style:{width:o.progress+"%"}})}),yt.jsx("b",{id:"paceValue",children:o.pace})]}),h&&yt.jsxs("div",{className:"next-signal","data-kind":o.kind,children:[yt.jsx("span",{className:"signal-dot"}),yt.jsx("span",{children:o.traffic?"TRAFFIC":"NEXT SWITCH"}),yt.jsx("strong",{children:o.nextSide})]})]})}function CC({onPlay:o,rendererMode:e}){return yt.jsx("section",{className:"overlay","aria-label":"Start game",children:yt.jsxs("div",{className:"start-card",children:[yt.jsx("div",{className:"mini-logo",children:yt.jsx(AC,{})}),yt.jsxs("h1",{children:["Switch",yt.jsx("span",{children:"yard."})]}),yt.jsxs("p",{children:["Dodge oncoming trains. ",yt.jsx("b",{className:"mode-label",children:e})]}),yt.jsxs("div",{className:"instruction",children:[yt.jsxs("div",{className:"signal-mini safe",children:[yt.jsx("i",{})," Clear track"]}),yt.jsxs("div",{className:"signal-mini danger",children:[yt.jsx("i",{})," Incoming train"]}),yt.jsxs("div",{className:"signal-mini timed",children:[yt.jsx("i",{})," Timed +4"]})]}),yt.jsx("button",{className:"primary",onClick:o,children:"Play"}),yt.jsx("p",{className:"sub",children:"Tap or swipe to dodge moving trains. At branching junctions, switch before the fork. Amber crossings offer +4 points."})]})})}function wC({resume:o,menu:e}){return yt.jsx("section",{className:"overlay","aria-label":"Paused",children:yt.jsxs("div",{className:"dialog",children:[yt.jsx("h2",{children:"Paused"}),yt.jsx("button",{className:"primary",onClick:o,children:"Resume"}),yt.jsx("button",{className:"secondary",onClick:e,children:"Main menu"})]})})}function DC({state:o,start:e,menu:i}){return yt.jsx("section",{className:"overlay","aria-label":"Run complete",children:yt.jsxs("div",{className:"dialog",children:[yt.jsx("span",{className:"over-tag",children:o.record?"NEW BEST!":"RUN COMPLETE"}),yt.jsx("h2",{children:o.reason}),yt.jsxs("div",{className:"final-stats",children:[yt.jsxs("div",{children:[yt.jsx("span",{children:"SCORE"}),yt.jsx("strong",{children:o.score})]}),yt.jsxs("div",{children:[yt.jsx("span",{children:"BEST"}),yt.jsx("strong",{children:o.best})]})]}),yt.jsxs("p",{className:"run-detail",children:["STAGE ",o.stage," · ",o.risky," TIMED ",o.risky===1?"PASS":"PASSES"]}),yt.jsx("button",{className:"primary",onClick:e,children:"Play again"}),yt.jsx("button",{className:"secondary",onClick:i,children:"Main menu"}),yt.jsx("small",{className:"sub",children:"Space also restarts the run."})]})})}function UC({onSwitch:o}){return yt.jsx("div",{className:"control",children:yt.jsxs("button",{className:"switch-button",onPointerDown:e=>{e.preventDefault(),o()},onClick:e=>{e.detail===0&&o()},children:[yt.jsxs("svg",{viewBox:"0 0 36 36",width:"34",height:"34","aria-hidden":"true",children:[yt.jsx("path",{d:"M18 30V14Q18 9 6 5M18 14Q18 9 30 5",stroke:"currentColor",fill:"none",strokeWidth:"4.5",strokeLinecap:"round"}),yt.jsx("circle",{cx:"18",cy:"21",r:"3",fill:"currentColor"})]}),yt.jsxs("span",{children:["SWITCH TRACK",yt.jsx("small",{children:"Tap, swipe or press Space"})]})]})})}function NC(){const{canvasRef:o,state:e,start:i,menu:r,switchTrack:l,pause:c,toggleSound:h,cinematic:d,rendererMode:m,toggleCamera:p}=TC(),_=pr.useRef(null);function g(y){y.preventDefault(),_.current={x:y.clientX,id:y.pointerId},y.currentTarget.setPointerCapture(y.pointerId)}function x(y){var D;if(((D=_.current)==null?void 0:D.id)!==y.pointerId)return;const T=y.clientX-_.current.x;if(_.current=null,Math.abs(T)>25){const M=T>0?"RIGHT":"LEFT";e.nextSide.startsWith(M)||l()}else l()}return yt.jsxs("main",{id:"game",className:e.mode,"data-renderer":m,"aria-label":"Switchyard endless railway arcade game",children:[yt.jsx("canvas",{ref:o,id:"track","aria-label":"Railway gameplay surface. Tap or swipe to switch tracks.",onPointerDown:g,onPointerUp:x,onPointerCancel:()=>{_.current=null}}),yt.jsx(RC,{state:e,pause:c,toggleSound:h,cinematic:d,toggleCamera:p,rendererMode:m}),e.mode==="ready"&&yt.jsx(CC,{onPlay:i,rendererMode:m}),e.tutorial&&yt.jsxs("div",{className:"tutorial",children:[yt.jsx("span",{children:"TAP OR SWIPE TO DODGE"}),yt.jsx("small",{children:"Move away from the approaching train."})]}),e.riskHint&&yt.jsxs("div",{className:"risk-hint",children:["AMBER CROSSING · +4 POINTS",yt.jsx("br",{}),yt.jsx("small",{children:"White needle = arrival; green arc = clear."})]}),yt.jsx("div",{className:"moment"+(e.feedback?" show":""),"aria-live":"polite",children:e.feedback}),e.mode==="running"&&yt.jsx(UC,{onSwitch:l}),e.mode==="paused"&&yt.jsx(wC,{resume:c,menu:r}),e.mode==="over"&&yt.jsx(DC,{state:e,start:i,menu:r})]})}TE.createRoot(document.getElementById("root")).render(yt.jsx(NC,{}));
