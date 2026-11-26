(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))s(l);new MutationObserver(l=>{for(const c of l)if(c.type==="childList")for(const h of c.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&s(h)}).observe(document,{childList:!0,subtree:!0});function i(l){const c={};return l.integrity&&(c.integrity=l.integrity),l.referrerPolicy&&(c.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?c.credentials="include":l.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function s(l){if(l.ep)return;l.ep=!0;const c=i(l);fetch(l.href,c)}})();var np={exports:{}},cu={};var Gv;function Ky(){if(Gv)return cu;Gv=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function i(s,l,c){var h=null;if(c!==void 0&&(h=""+c),l.key!==void 0&&(h=""+l.key),"key"in l){c={};for(var d in l)d!=="key"&&(c[d]=l[d])}else c=l;return l=c.ref,{$$typeof:o,type:s,key:h,ref:l!==void 0?l:null,props:c}}return cu.Fragment=e,cu.jsx=i,cu.jsxs=i,cu}var Vv;function Qy(){return Vv||(Vv=1,np.exports=Ky()),np.exports}var rn=Qy(),ip={exports:{}},we={};var Xv;function Jy(){if(Xv)return we;Xv=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),c=Symbol.for("react.consumer"),h=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),g=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),m=Symbol.for("react.activity"),_=Symbol.for("react.view_transition"),M=Symbol.iterator;function T(I){return I===null||typeof I!="object"?null:(I=M&&I[M]||I["@@iterator"],typeof I=="function"?I:null)}var C={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},y=Object.assign,S={};function P(I,mt,Dt){this.props=I,this.context=mt,this.refs=S,this.updater=Dt||C}P.prototype.isReactComponent={},P.prototype.setState=function(I,mt){if(typeof I!="object"&&typeof I!="function"&&I!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,I,mt,"setState")},P.prototype.forceUpdate=function(I){this.updater.enqueueForceUpdate(this,I,"forceUpdate")};function B(){}B.prototype=P.prototype;function w(I,mt,Dt){this.props=I,this.context=mt,this.refs=S,this.updater=Dt||C}var U=w.prototype=new B;U.constructor=w,y(U,P.prototype),U.isPureReactComponent=!0;var D=Array.isArray;function L(){}var b={H:null,A:null,T:null,S:null},N=Object.prototype.hasOwnProperty;function F(I,mt,Dt){var Z=Dt.ref;return{$$typeof:o,type:I,key:mt,ref:Z!==void 0?Z:null,props:Dt}}function V(I,mt){return F(I.type,mt,I.props)}function K(I){return typeof I=="object"&&I!==null&&I.$$typeof===o}function nt(I){var mt={"=":"=0",":":"=2"};return"$"+I.replace(/[=:]/g,function(Dt){return mt[Dt]})}var k=/\/+/g;function Q(I,mt){return typeof I=="object"&&I!==null&&I.key!=null?nt(""+I.key):mt.toString(36)}function W(I){switch(I.status){case"fulfilled":return I.value;case"rejected":throw I.reason;default:switch(typeof I.status=="string"?I.then(L,L):(I.status="pending",I.then(function(mt){I.status==="pending"&&(I.status="fulfilled",I.value=mt)},function(mt){I.status==="pending"&&(I.status="rejected",I.reason=mt)})),I.status){case"fulfilled":return I.value;case"rejected":throw I.reason}}throw I}function X(I,mt,Dt,Z,ct){var Rt=typeof I;(Rt==="undefined"||Rt==="boolean")&&(I=null);var Ct=!1;if(I===null)Ct=!0;else switch(Rt){case"bigint":case"string":case"number":Ct=!0;break;case"object":switch(I.$$typeof){case o:case e:Ct=!0;break;case v:return Ct=I._init,X(Ct(I._payload),mt,Dt,Z,ct)}}if(Ct)return ct=ct(I),Ct=Z===""?"."+Q(I,0):Z,D(ct)?(Dt="",Ct!=null&&(Dt=Ct.replace(k,"$&/")+"/"),X(ct,mt,Dt,"",function(dn){return dn})):ct!=null&&(K(ct)&&(ct=V(ct,Dt+(ct.key==null||I&&I.key===ct.key?"":(""+ct.key).replace(k,"$&/")+"/")+Ct)),mt.push(ct)),1;Ct=0;var gt=Z===""?".":Z+":";if(D(I))for(var Nt=0;Nt<I.length;Nt++)Z=I[Nt],Rt=gt+Q(Z,Nt),Ct+=X(Z,mt,Dt,Rt,ct);else if(Nt=T(I),typeof Nt=="function")for(I=Nt.call(I),Nt=0;!(Z=I.next()).done;)Z=Z.value,Rt=gt+Q(Z,Nt++),Ct+=X(Z,mt,Dt,Rt,ct);else if(Rt==="object"){if(typeof I.then=="function")return X(W(I),mt,Dt,Z,ct);throw mt=String(I),Error("Objects are not valid as a React child (found: "+(mt==="[object Object]"?"object with keys {"+Object.keys(I).join(", ")+"}":mt)+"). If you meant to render a collection of children, use an array instead.")}return Ct}function lt(I,mt,Dt){if(I==null)return I;var Z=[],ct=0;return X(I,Z,"","",function(Rt){return mt.call(Dt,Rt,ct++)}),Z}function et(I){if(I._status===-1){var mt=I._result,Dt=mt();Dt.then(function(Z){(I._status===0||I._status===-1)&&(I._status=1,I._result=Z,Dt.status===void 0&&(Dt.status="fulfilled",Dt.value=Z))},function(Z){(I._status===0||I._status===-1)&&(I._status=2,I._result=Z,Dt.status===void 0&&(Dt.status="rejected",Dt.reason=Z))}),I._status===-1&&(I._status=0,I._result=Dt)}if(I._status===1)return I._result.default;throw I._result}var dt=typeof reportError=="function"?reportError:function(I){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var mt=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof I=="object"&&I!==null&&typeof I.message=="string"?String(I.message):String(I),error:I});if(!window.dispatchEvent(mt))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",I);return}console.error(I)};function pt(I){var mt=b.T,Dt={};Dt.types=mt!==null?mt.types:null,b.T=Dt;try{var Z=I(),ct=b.S;ct!==null&&ct(Dt,Z),typeof Z=="object"&&Z!==null&&typeof Z.then=="function"&&Z.then(L,dt)}catch(Rt){dt(Rt)}finally{mt!==null&&Dt.types!==null&&(mt.types=Dt.types),b.T=mt}}function kt(I){var mt=b.T;if(mt!==null){var Dt=mt.types;Dt===null?mt.types=[I]:Dt.indexOf(I)===-1&&Dt.push(I)}else pt(kt.bind(null,I))}var Zt={map:lt,forEach:function(I,mt,Dt){lt(I,function(){mt.apply(this,arguments)},Dt)},count:function(I){var mt=0;return lt(I,function(){mt++}),mt},toArray:function(I){return lt(I,function(mt){return mt})||[]},only:function(I){if(!K(I))throw Error("React.Children.only expected to receive a single React element child.");return I}};return we.Activity=m,we.Children=Zt,we.Component=P,we.Fragment=i,we.Profiler=l,we.PureComponent=w,we.StrictMode=s,we.Suspense=g,we.ViewTransition=_,we.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=b,we.__COMPILER_RUNTIME={__proto__:null,c:function(I){return b.H.useMemoCache(I)}},we.addTransitionType=kt,we.cache=function(I){return function(){return I.apply(null,arguments)}},we.cacheSignal=function(){return null},we.cloneElement=function(I,mt,Dt){if(I==null)throw Error("The argument must be a React element, but you passed "+I+".");var Z=y({},I.props),ct=I.key;if(mt!=null)for(Rt in mt.key!==void 0&&(ct=""+mt.key),mt)!N.call(mt,Rt)||Rt==="key"||Rt==="__self"||Rt==="__source"||Rt==="ref"&&mt.ref===void 0||(Z[Rt]=mt[Rt]);var Rt=arguments.length-2;if(Rt===1)Z.children=Dt;else if(1<Rt){for(var Ct=Array(Rt),gt=0;gt<Rt;gt++)Ct[gt]=arguments[gt+2];Z.children=Ct}return F(I.type,ct,Z)},we.createContext=function(I){return I={$$typeof:h,_currentValue:I,_currentValue2:I,_threadCount:0,Provider:null,Consumer:null},I.Provider=I,I.Consumer={$$typeof:c,_context:I},I},we.createElement=function(I,mt,Dt){var Z,ct={},Rt=null;if(mt!=null)for(Z in mt.key!==void 0&&(Rt=""+mt.key),mt)N.call(mt,Z)&&Z!=="key"&&Z!=="__self"&&Z!=="__source"&&(ct[Z]=mt[Z]);var Ct=arguments.length-2;if(Ct===1)ct.children=Dt;else if(1<Ct){for(var gt=Array(Ct),Nt=0;Nt<Ct;Nt++)gt[Nt]=arguments[Nt+2];ct.children=gt}if(I&&I.defaultProps)for(Z in Ct=I.defaultProps,Ct)ct[Z]===void 0&&(ct[Z]=Ct[Z]);return F(I,Rt,ct)},we.createRef=function(){return{current:null}},we.forwardRef=function(I){return{$$typeof:d,render:I}},we.isValidElement=K,we.lazy=function(I){return{$$typeof:v,_payload:{_status:-1,_result:I},_init:et}},we.memo=function(I,mt){return{$$typeof:p,type:I,compare:mt===void 0?null:mt}},we.startTransition=pt,we.unstable_useCacheRefresh=function(){return b.H.useCacheRefresh()},we.use=function(I){return b.H.use(I)},we.useActionState=function(I,mt,Dt){return b.H.useActionState(I,mt,Dt)},we.useCallback=function(I,mt){return b.H.useCallback(I,mt)},we.useContext=function(I){return b.H.useContext(I)},we.useDebugValue=function(){},we.useDeferredValue=function(I,mt){return b.H.useDeferredValue(I,mt)},we.useEffect=function(I,mt){return b.H.useEffect(I,mt)},we.useEffectEvent=function(I){return b.H.useEffectEvent(I)},we.useId=function(){return b.H.useId()},we.useImperativeHandle=function(I,mt,Dt){return b.H.useImperativeHandle(I,mt,Dt)},we.useInsertionEffect=function(I,mt){return b.H.useInsertionEffect(I,mt)},we.useLayoutEffect=function(I,mt){return b.H.useLayoutEffect(I,mt)},we.useMemo=function(I,mt){return b.H.useMemo(I,mt)},we.useOptimistic=function(I,mt){return b.H.useOptimistic(I,mt)},we.useReducer=function(I,mt,Dt){return b.H.useReducer(I,mt,Dt)},we.useRef=function(I){return b.H.useRef(I)},we.useState=function(I){return b.H.useState(I)},we.useSyncExternalStore=function(I,mt,Dt){return b.H.useSyncExternalStore(I,mt,Dt)},we.useTransition=function(){return b.H.useTransition()},we.version="19.3.1",we}var kv;function Um(){return kv||(kv=1,ip.exports=Jy()),ip.exports}var wr=Um(),ap={exports:{}},fu={},sp={exports:{}},rp={};var Wv;function jy(){return Wv||(Wv=1,(function(o){function e(W,X){var lt=W.length;W.push(X);t:for(;0<lt;){var et=lt-1>>>1,dt=W[et];if(0<l(dt,X))W[et]=X,W[lt]=dt,lt=et;else break t}}function i(W){return W.length===0?null:W[0]}function s(W){if(W.length===0)return null;var X=W[0],lt=W.pop();if(lt!==X){W[0]=lt;t:for(var et=0,dt=W.length,pt=dt>>>1;et<pt;){var kt=2*(et+1)-1,Zt=W[kt],I=kt+1,mt=W[I];if(0>l(Zt,lt))I<dt&&0>l(mt,Zt)?(W[et]=mt,W[I]=lt,et=I):(W[et]=Zt,W[kt]=lt,et=kt);else if(I<dt&&0>l(mt,lt))W[et]=mt,W[I]=lt,et=I;else break t}}return X}function l(W,X){var lt=W.sortIndex-X.sortIndex;return lt!==0?lt:W.id-X.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var c=performance;o.unstable_now=function(){return c.now()}}else{var h=Date,d=h.now();o.unstable_now=function(){return h.now()-d}}var g=[],p=[],v=1,m=null,_=3,M=!1,T=!1,C=!1,y=!1,S=typeof setTimeout=="function"?setTimeout:null,P=typeof clearTimeout=="function"?clearTimeout:null,B=typeof setImmediate<"u"?setImmediate:null;function w(W){for(var X=i(p);X!==null;){if(X.callback===null)s(p);else if(X.startTime<=W)s(p),X.sortIndex=X.expirationTime,e(g,X);else break;X=i(p)}}function U(W){if(C=!1,w(W),!T)if(i(g)!==null)T=!0,D||(D=!0,K());else{var X=i(p);X!==null&&Q(U,X.startTime-W)}}var D=!1,L=-1,b=5,N=-1;function F(){return y?!0:!(o.unstable_now()-N<b)}function V(){if(y=!1,D){var W=o.unstable_now();N=W;var X=!0;try{t:{T=!1,C&&(C=!1,P(L),L=-1),M=!0;var lt=_;try{e:{for(w(W),m=i(g);m!==null&&!(m.expirationTime>W&&F());){var et=m.callback;if(typeof et=="function"){m.callback=null,_=m.priorityLevel;var dt=et(m.expirationTime<=W);if(W=o.unstable_now(),typeof dt=="function"){m.callback=dt,w(W),X=!0;break e}m===i(g)&&s(g),w(W)}else s(g);m=i(g)}if(m!==null)X=!0;else{var pt=i(p);pt!==null&&Q(U,pt.startTime-W),X=!1}}break t}finally{m=null,_=lt,M=!1}X=void 0}}finally{X?K():D=!1}}}var K;if(typeof B=="function")K=function(){B(V)};else if(typeof MessageChannel<"u"){var nt=new MessageChannel,k=nt.port2;nt.port1.onmessage=V,K=function(){k.postMessage(null)}}else K=function(){S(V,0)};function Q(W,X){L=S(function(){W(o.unstable_now())},X)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(W){W.callback=null},o.unstable_forceFrameRate=function(W){0>W||125<W?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):b=0<W?Math.floor(1e3/W):5},o.unstable_getCurrentPriorityLevel=function(){return _},o.unstable_next=function(W){switch(_){case 1:case 2:case 3:var X=3;break;default:X=_}var lt=_;_=X;try{return W()}finally{_=lt}},o.unstable_requestPaint=function(){y=!0},o.unstable_runWithPriority=function(W,X){switch(W){case 1:case 2:case 3:case 4:case 5:break;default:W=3}var lt=_;_=W;try{return X()}finally{_=lt}},o.unstable_scheduleCallback=function(W,X,lt){var et=o.unstable_now();switch(typeof lt=="object"&&lt!==null?(lt=lt.delay,lt=typeof lt=="number"&&0<lt?et+lt:et):lt=et,W){case 1:var dt=-1;break;case 2:dt=250;break;case 5:dt=1073741823;break;case 4:dt=1e4;break;default:dt=5e3}return dt=lt+dt,W={id:v++,callback:X,priorityLevel:W,startTime:lt,expirationTime:dt,sortIndex:-1},lt>et?(W.sortIndex=lt,e(p,W),i(g)===null&&W===i(p)&&(C?(P(L),L=-1):C=!0,Q(U,lt-et))):(W.sortIndex=dt,e(g,W),T||M||(T=!0,D||(D=!0,K()))),W},o.unstable_shouldYield=F,o.unstable_wrapCallback=function(W){var X=_;return function(){var lt=_;_=X;try{return W.apply(this,arguments)}finally{_=lt}}}})(rp)),rp}var qv;function $y(){return qv||(qv=1,sp.exports=jy()),sp.exports}var op={exports:{}},Ni={};var Yv;function tE(){if(Yv)return Ni;Yv=1;var o=Um();function e(v){var m="https://react.dev/errors/"+v;if(1<arguments.length){m+="?args[]="+encodeURIComponent(arguments[1]);for(var _=2;_<arguments.length;_++)m+="&args[]="+encodeURIComponent(arguments[_])}return"Minified React error #"+v+"; visit "+m+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var s={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal"),c=Symbol.for("react.recoverable"),h=Symbol.for("react.optimistic_key");function d(v,m,_){var M=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:M==null?null:M===h?h:""+M,children:v,containerInfo:m,implementation:_}}var g=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function p(v,m){if(v==="font")return"";if(typeof m=="string")return m==="use-credentials"?m:""}return Ni.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,Ni.browser=function(v){return{$$typeof:c,_reason:v}},Ni.createPortal=function(v,m){var _=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!m||m.nodeType!==1&&m.nodeType!==9&&m.nodeType!==11)throw Error(e(299));return d(v,m,null,_)},Ni.flushSync=function(v){var m=g.T,_=s.p;try{if(g.T=null,s.p=2,v)return v()}finally{g.T=m,s.p=_,s.d.f()}},Ni.preconnect=function(v,m){typeof v=="string"&&(m?(m=m.crossOrigin,m=typeof m=="string"?m==="use-credentials"?m:"":void 0):m=null,s.d.C(v,m))},Ni.prefetchDNS=function(v){typeof v=="string"&&s.d.D(v)},Ni.preinit=function(v,m){if(typeof v=="string"&&m&&typeof m.as=="string"){var _=m.as,M=p(_,m.crossOrigin),T=typeof m.integrity=="string"?m.integrity:void 0,C=typeof m.fetchPriority=="string"?m.fetchPriority:void 0;_==="style"?s.d.S(v,typeof m.precedence=="string"?m.precedence:void 0,{crossOrigin:M,integrity:T,fetchPriority:C}):_==="script"&&s.d.X(v,{crossOrigin:M,integrity:T,fetchPriority:C,nonce:typeof m.nonce=="string"?m.nonce:void 0})}},Ni.preinitModule=function(v,m){if(typeof v=="string")if(typeof m=="object"&&m!==null){if(m.as==null||m.as==="script"){var _=p(m.as,m.crossOrigin);s.d.M(v,{crossOrigin:_,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0})}}else m==null&&s.d.M(v)},Ni.preload=function(v,m){if(typeof v=="string"&&typeof m=="object"&&m!==null&&typeof m.as=="string"){var _=m.as,M=p(_,m.crossOrigin);s.d.L(v,_,{crossOrigin:M,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,type:typeof m.type=="string"?m.type:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0,referrerPolicy:typeof m.referrerPolicy=="string"?m.referrerPolicy:void 0,imageSrcSet:typeof m.imageSrcSet=="string"?m.imageSrcSet:void 0,imageSizes:typeof m.imageSizes=="string"?m.imageSizes:void 0,media:typeof m.media=="string"?m.media:void 0})}},Ni.preloadModule=function(v,m){if(typeof v=="string")if(m){var _=p(m.as,m.crossOrigin);s.d.m(v,{as:typeof m.as=="string"&&m.as!=="script"?m.as:void 0,crossOrigin:_,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0})}else s.d.m(v)},Ni.requestFormReset=function(v){s.d.r(v)},Ni.unstable_batchedUpdates=function(v,m){return v(m)},Ni.useFormState=function(v,m,_){return g.H.useFormState(v,m,_)},Ni.useFormStatus=function(){return g.H.useHostTransitionStatus()},Ni.version="19.3.1",Ni}var Zv;function eE(){if(Zv)return op.exports;Zv=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),op.exports=tE(),op.exports}var Kv;function nE(){if(Kv)return fu;Kv=1;var o=$y(),e=Um(),i=eE();function s(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function c(t){for(var n=t,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(t=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?t:null}function h(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function d(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function g(t){if(c(t)!==t)throw Error(s(188))}function p(t){var n=t.alternate;if(!n){if(n=c(t),n===null)throw Error(s(188));return n!==t?null:t}for(var a=t,r=n;;){var u=a.return;if(u===null)break;var f=u.alternate;if(f===null){if(r=u.return,r!==null){a=r;continue}break}if(u.child===f.child){for(f=u.child;f;){if(f===a)return g(u),t;if(f===r)return g(u),n;f=f.sibling}throw Error(s(188))}if(a.return!==r.return)a=u,r=f;else{for(var x=!1,R=u.child;R;){if(R===a){x=!0,a=u,r=f;break}if(R===r){x=!0,r=u,a=f;break}R=R.sibling}if(!x){for(R=f.child;R;){if(R===a){x=!0,a=f,r=u;break}if(R===r){x=!0,r=f,a=u;break}R=R.sibling}if(!x)throw Error(s(189))}}if(a.alternate!==r)throw Error(s(190))}if(a.tag!==3)throw Error(s(188));return a.stateNode.current===a?t:n}function v(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=v(t),n!==null)return n;t=t.sibling}return null}function m(t,n,a,r,u,f){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&a(t,r,u,f)||(t.tag!==22||t.memoizedState===null)&&(n||t.tag!==5&&t.tag!==27)&&m(t.child,n,a,r,u,f))return!0;t=t.sibling}return!1}function _(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function M(t){var n=!1;for(t=t.return;t!==null&&(t.tag===4&&(n=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return n}function T(t){var n=[null,null],a=_(t);return a===null||C(n,t,a.child,{foundSelf:!1}),n}function C(t,n,a,r){for(;a!==null;){if(a===n)r.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(r.foundSelf)return t[1]=a,!0;t[0]=a}else if((a.tag!==22||a.memoizedState===null)&&C(t,n,a.child,r))return!0;a=a.sibling}return!1}function y(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(s(559))}}var S=null,P=null;function B(t,n,a){return t===a?!0:t===n?(S=t,!0):!1}function w(t,n,a){return t===a?(P=t,!1):t===n?(P!==null&&(S=t),!0):!1}function U(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function D(t,n,a){for(var r=0,u=t;u;u=a(u))r++;u=0;for(var f=n;f;f=a(f))u++;for(;0<r-u;)t=a(t),r--;for(;0<u-r;)n=a(n),u--;for(;r--;){if(t===n||n!==null&&t===n.alternate)return t;t=a(t),n=a(n)}return null}var L=Object.assign,b=Symbol.for("react.element"),N=Symbol.for("react.transitional.element"),F=Symbol.for("react.portal"),V=Symbol.for("react.fragment"),K=Symbol.for("react.strict_mode"),nt=Symbol.for("react.profiler"),k=Symbol.for("react.consumer"),Q=Symbol.for("react.context"),W=Symbol.for("react.forward_ref"),X=Symbol.for("react.suspense"),lt=Symbol.for("react.suspense_list"),et=Symbol.for("react.memo"),dt=Symbol.for("react.lazy"),pt=Symbol.for("react.activity"),kt=Symbol.for("react.legacy_hidden"),Zt=Symbol.for("react.memo_cache_sentinel"),I=Symbol.for("react.view_transition"),mt=Symbol.for("react.recoverable"),Dt=Symbol.iterator;function Z(t){return t===null||typeof t!="object"?null:(t=Dt&&t[Dt]||t["@@iterator"],typeof t=="function"?t:null)}var ct=Symbol.for("react.client.reference");function Rt(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===ct?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case V:return"Fragment";case nt:return"Profiler";case K:return"StrictMode";case X:return"Suspense";case lt:return"SuspenseList";case pt:return"Activity";case I:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case F:return"Portal";case Q:return t.displayName||"Context";case k:return(t._context.displayName||"Context")+".Consumer";case W:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case et:return n=t.displayName||null,n!==null?n:Rt(t.type)||"Memo";case dt:n=t._payload,t=t._init;try{return Rt(t(n))}catch{}}return null}var Ct=Array.isArray,gt=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Nt=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,dn={pending:!1,data:null,method:null,action:null},Se=[],Le=-1;function ke(t){return{current:t}}function fe(t){0>Le||(t.current=Se[Le],Se[Le]=null,Le--)}function me(t,n){Le++,Se[Le]=t.current,t.current=n}var en=ke(null),Yn=ke(null),ln=ke(null),un=ke(null);function Y(t,n){switch(me(ln,n),me(Yn,t),me(en,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?Q_(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=Q_(n),t=J_(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}fe(en),me(en,t)}function vn(){fe(en),fe(Yn),fe(ln)}function He(t){var n=t.memoizedState;n!==null&&(Yo._currentValue=n.memoizedState,me(un,t)),n=en.current;var a=J_(n,t.type);n!==a&&(me(Yn,t),me(en,a))}function O(t){Yn.current===t&&(fe(en),fe(Yn)),un.current===t&&(fe(un),Yo._currentValue=dn)}var E,tt;function rt(t){if(E===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);E=n&&n[1]||"",tt=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+E+t+tt}var _t=!1;function wt(t,n){if(!t||_t)return"";_t=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(n){var Tt=function(){throw Error()};if(Object.defineProperty(Tt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(Tt,[])}catch(Vt){var J=Vt}Reflect.construct(t,[],Tt)}else{try{Tt.call()}catch(Vt){J=Vt}Tt=!1;try{var ut=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),Tt=!0,new t}finally{Tt&&(ut!==void 0?Object.defineProperty(t.prototype,"props",ut):delete t.prototype.props)}}}else{try{throw Error()}catch(Vt){J=Vt}(Tt=t())&&typeof Tt.catch=="function"&&Tt.catch(function(){})}}catch(Vt){if(Vt&&J&&typeof Vt.stack=="string")return[Vt.stack,J.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var u=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");u&&u.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var f=r.DetermineComponentFrameRoot(),x=f[0],R=f[1];if(x&&R){var z=x.split(`
`),$=R.split(`
`);for(u=r=0;r<z.length&&!z[r].includes("DetermineComponentFrameRoot");)r++;for(;u<$.length&&!$[u].includes("DetermineComponentFrameRoot");)u++;if(r===z.length||u===$.length)for(r=z.length-1,u=$.length-1;1<=r&&0<=u&&z[r]!==$[u];)u--;for(;1<=r&&0<=u;r--,u--)if(z[r]!==$[u]){if(r!==1||u!==1)do if(r--,u--,0>u||z[r]!==$[u]){var ht=`
`+z[r].replace(" at new "," at ");return t.displayName&&ht.includes("<anonymous>")&&(ht=ht.replace("<anonymous>",t.displayName)),ht}while(1<=r&&0<=u);break}}}finally{_t=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?rt(a):""}function zt(t,n){switch(t.tag){case 26:case 27:case 5:return rt(t.type);case 16:return rt("Lazy");case 13:return t.child!==n&&n!==null?rt("Suspense Fallback"):rt("Suspense");case 19:return rt("SuspenseList");case 0:case 15:return wt(t.type,!1);case 11:return wt(t.type.render,!1);case 1:return wt(t.type,!0);case 31:return rt("Activity");case 30:return rt("ViewTransition");default:return""}}function vt(t){try{var n="",a=null;do n+=zt(t,a),a=t,t=t.return;while(t);return n}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var Et=Object.prototype.hasOwnProperty,Ot=o.unstable_scheduleCallback,ee=o.unstable_cancelCallback,Ht=o.unstable_shouldYield,Ft=o.unstable_requestPaint,Kt=o.unstable_now,ge=o.unstable_getCurrentPriorityLevel,Ae=o.unstable_ImmediatePriority,q=o.unstable_UserBlockingPriority,Lt=o.unstable_NormalPriority,St=o.unstable_LowPriority,Pt=o.unstable_IdlePriority,qt=o.log,At=o.unstable_setDisableYieldValue,oe=null,Wt=null;function ze(t){if(typeof qt=="function"&&At(t),Wt&&typeof Wt.setStrictMode=="function")try{Wt.setStrictMode(oe,t)}catch{}}var Re=Math.clz32?Math.clz32:Ml,Oi=Math.log,Xi=Math.LN2;function Ml(t){return t>>>=0,t===0?32:31-(Oi(t)/Xi|0)|0}var Ja=256,ys=262144,ki=4194304;function ma(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function Es(t,n,a){var r=t.pendingLanes;if(r===0)return 0;var u=0,f=t.suspendedLanes,x=t.pingedLanes;t=t.warmLanes;var R=r&134217727;return R!==0?(r=R&~f,r!==0?u=ma(r):(x&=R,x!==0?u=ma(x):a||(a=R&~t,a!==0&&(u=ma(a))))):(R=r&~f,R!==0?u=ma(R):x!==0?u=ma(x):a||(a=r&~t,a!==0&&(u=ma(a)))),u===0?0:n!==0&&n!==u&&(n&f)===0&&(f=u&-u,a=n&-n,f>=a||f===32&&(a&4194048)!==0)?n:u}function ai(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function ga(t,n){(n&8)!==0&&(n|=n&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=n;0<a;){var r=31-Re(a),u=1<<r;n|=t[r],a&=~u}return n}function Ks(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Nr(){var t=ki;return ki<<=1,(ki&62914560)===0&&(ki=4194304),t}function ja(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function yi(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function Lr(t,n,a,r,u,f){var x=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var R=t.entanglements,z=t.expirationTimes,$=t.hiddenUpdates;for(a=x&~a;0<a;){var ht=31-Re(a),Tt=1<<ht;R[ht]=0,z[ht]=-1;var J=$[ht];if(J!==null)for($[ht]=null,ht=0;ht<J.length;ht++){var ut=J[ht];ut!==null&&(ut.lane&=-536870913)}a&=~Tt}r!==0&&bs(t,r,0),f!==0&&u===0&&t.tag!==0&&(t.suspendedLanes|=f&~(x&~n))}function bs(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var r=31-Re(n);t.entangledLanes|=n,t.entanglements[r]=t.entanglements[r]|1073741824|a&261930}function Qs(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var r=31-Re(a),u=1<<r;u&n|t[r]&n&&(t[r]|=n),a&=~u}}function Or(t,n){var a=n&-n;return a=(a&42)!==0?1:Ts(a),(a&(t.suspendedLanes|n))!==0?0:a}function Ts(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function Js(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function js(){var t=Nt.p;return t!==0?t:(t=window.event,t===void 0?32:Ov(t.type))}function aa(t,n){var a=Nt.p;try{return Nt.p=t,n()}finally{Nt.p=a}}var Ei=Math.random().toString(36).slice(2),A="__reactFiber$"+Ei,H="__reactProps$"+Ei,ft="__reactContainer$"+Ei,ot="__reactEvents$"+Ei,at="__reactListeners$"+Ei,Xt="__reactHandles$"+Ei,Qt="__reactResources$"+Ei,It="__reactMarker$"+Ei,te="__reactLoad$"+Ei;function ne(t){delete t[A],delete t[H],delete t[at],delete t[Xt]}function Me(t){var n;if(n=t[A])return n;for(var a=t.parentNode;a;){if(n=a[ft]||a[A]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=pv(t);t!==null;){if(a=t[A])return a;t=pv(t)}return n}t=a,a=t.parentNode}return null}function xe(t){if(t=t[A]||t[ft]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function Jt(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(s(33))}function We(t){var n=t[Qt];return n||(n=t[Qt]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function ve(t){t[It]=!0}function qe(t){t[te]=void 0}var je=new Set,Zn={};function Bt(t,n){En(t,n),En(t+"Capture",n)}function En(t,n){for(Zn[t]=n,t=0;t<n.length;t++)je.add(n[t])}var Ie=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Qn={},si={};function Pi(t){return Et.call(si,t)?!0:Et.call(Qn,t)?!1:Ie.test(t)?si[t]=!0:(Qn[t]=!0,!1)}var Oe=!1;function cn(){var t=Oe;return Oe=!1,t}function bn(t,n,a){if(Pi(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var r=n.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,a)}}function bi(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,a)}}function Ye(t,n,a,r){if(r===null)t.removeAttribute(a);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,r)}}function Gn(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Jn(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function Wi(t,n,a){var r=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var u=r.get,f=r.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return u.call(this)},set:function(x){a=""+x,f.call(this,x)}}),Object.defineProperty(t,n,{enumerable:r.enumerable}),{getValue:function(){return a},setValue:function(x){a=""+x},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function qi(t){if(!t._valueTracker){var n=Jn(t)?"checked":"value";t._valueTracker=Wi(t,n,""+t[n])}}function yl(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),r="";return t&&(r=Jn(t)?t.checked?"true":"false":t.value),t=r,t!==a?(n.setValue(t),!0):!1}var Lu=/[\n"\\]/g;function Yi(t){return t.replace(Lu,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function ie(t,n,a,r,u,f,x,R){t.name="",x!=null&&typeof x!="function"&&typeof x!="symbol"&&typeof x!="boolean"?t.type=x:t.removeAttribute("type"),n!=null?x==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+Gn(n)):t.value!==""+Gn(n)&&(t.value=""+Gn(n)):x!=="submit"&&x!=="reset"||t.removeAttribute("value"),n!=null?x==="number"&&t.value==n?_a(t,Gn(t.value)):_a(t,Gn(n)):a!=null?_a(t,Gn(a)):r!=null&&t.removeAttribute("value"),u==null&&f!=null&&(t.defaultChecked=!!f),u!=null&&(t.checked=u&&typeof u!="function"&&typeof u!="symbol"),R!=null&&typeof R!="function"&&typeof R!="symbol"&&typeof R!="boolean"?t.name=""+Gn(R):t.removeAttribute("name")}function El(t,n,a,r,u,f,x,R){if(f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"&&(t.type=f),n!=null||a!=null){if(!(f!=="submit"&&f!=="reset"||n!=null)){qi(t);return}a=a!=null?""+Gn(a):"",n=n!=null?""+Gn(n):a,R||n===t.value||(t.value=n),t.defaultValue=n}r=r??u,r=typeof r!="function"&&typeof r!="symbol"&&!!r,t.checked=R?t.checked:!!r,t.defaultChecked=!!r,x!=null&&typeof x!="function"&&typeof x!="symbol"&&typeof x!="boolean"&&(t.name=x),qi(t)}function _a(t,n){t.defaultValue!==""+n&&(t.defaultValue=""+n)}function $a(t,n,a,r){if(t=t.options,n){n={};for(var u=0;u<a.length;u++)n["$"+a[u]]=!0;for(a=0;a<t.length;a++)u=n.hasOwnProperty("$"+t[a].value),t[a].selected!==u&&(t[a].selected=u),u&&r&&(t[a].defaultSelected=!0)}else{for(a=""+Gn(a),n=null,u=0;u<t.length;u++){if(t[u].value===a){t[u].selected=!0,r&&(t[u].defaultSelected=!0);return}n!==null||t[u].disabled||(n=t[u])}n!==null&&(n.selected=!0)}}function Ou(t,n,a){if(n!=null&&(n=""+Gn(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+Gn(a):""}function bl(t,n,a,r){if(n==null){if(r!=null){if(a!=null)throw Error(s(92));if(Ct(r)){if(1<r.length)throw Error(s(93));r=r[0]}a=r}a==null&&(a=""),n=a}a=Gn(n),t.defaultValue=a,r=t.textContent,r===a&&r!==""&&r!==null&&(t.value=r),qi(t)}function As(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var Pu=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function zu(t,n,a){var r=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?r?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":r?t.setProperty(n,a):typeof a!="number"||a===0||Pu.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function Tl(t,n,a){if(n!=null&&typeof n!="object")throw Error(s(62));if(t=t.style,a!=null){for(var r in a)!a.hasOwnProperty(r)||n!=null&&n.hasOwnProperty(r)||(r.indexOf("--")===0?t.setProperty(r,""):r==="float"?t.cssFloat="":t[r]="",Oe=!0);for(var u in n)r=n[u],n.hasOwnProperty(u)&&a[u]!==r&&(zu(t,u,r),Oe=!0)}else for(var f in n)n.hasOwnProperty(f)&&zu(t,f,n[f])}function bt(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Ut=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),ye=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function $t(t){return ye.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function ce(){}var Ee=null;function re(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var ue=null,_e=null;function gn(t){var n=xe(t);if(n&&(t=n.stateNode)){var a=t[H]||null;t:switch(t=n.stateNode,n.type){case"input":if(ie(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+Yi(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var r=a[n];if(r!==t&&r.form===t.form){var u=r[H]||null;if(!u)throw Error(s(90));ie(r,u.value,u.defaultValue,u.defaultValue,u.checked,u.defaultChecked,u.type,u.name)}}for(n=0;n<a.length;n++)r=a[n],r.form===t.form&&yl(r)}break t;case"textarea":Ou(t,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&$a(t,!!a.multiple,n,!1)}}}var fn=!1;function Tn(t,n,a){if(fn)return t(n,a);fn=!0;try{var r=t(n);return r}finally{if(fn=!1,(ue!==null||_e!==null)&&(Uc(),ue&&(n=ue,t=_e,_e=ue=null,gn(n),t)))for(n=0;n<t.length;n++)gn(t[n])}}function Je(t,n){var a=t.stateNode;if(a===null)return null;var r=a[H]||null;if(r===null)return null;a=r[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(t=t.type,r=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!r;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(s(231,n,typeof a));return a}var Ze=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Ke=!1;if(Ze)try{var pn={};Object.defineProperty(pn,"passive",{get:function(){Ke=!0}}),window.addEventListener("test",pn,pn),window.removeEventListener("test",pn,pn)}catch{Ke=!1}var Vn=null,sa=null,Zi=null;function zi(){if(Zi)return Zi;var t,n=sa,a=n.length,r,u="value"in Vn?Vn.value:Vn.textContent,f=u.length;for(t=0;t<a&&n[t]===u[t];t++);var x=a-t;for(r=1;r<=x&&n[a-r]===u[f-r];r++);return Zi=u.slice(t,1<r?1-r:void 0)}function Xn(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function Ki(){return!0}function gi(){return!1}function An(t){function n(a,r,u,f,x){this._reactName=a,this._targetInst=u,this.type=r,this.nativeEvent=f,this.target=x,this.currentTarget=null;for(var R in t)t.hasOwnProperty(R)&&(a=t[R],this[R]=a?a(f):f[R]);return this.isDefaultPrevented=(f.defaultPrevented!=null?f.defaultPrevented:f.returnValue===!1)?Ki:gi,this.isPropagationStopped=gi,this}return L(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Ki)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Ki)},persist:function(){},isPersistent:Ki}),n}var ra={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Ii=An(ra),ts=L({},ra,{view:0,detail:0}),Qi=An(ts),es,Gt,de,ae=L({},ts,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Sn,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==de&&(de&&t.type==="mousemove"?(es=t.screenX-de.screenX,Gt=t.screenY-de.screenY):Gt=es=0,de=t),es)},movementY:function(t){return"movementY"in t?t.movementY:Gt}}),he=An(ae),xn=L({},ae,{dataTransfer:0}),Ve=An(xn),Rn=L({},ts,{relatedTarget:0}),Dn=An(Rn),nn=L({},ra,{animationName:0,elapsedTime:0,pseudoElement:0}),xt=An(nn),Mt=L({},ra,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),Ge=An(Mt),De=L({},ra,{data:0}),Un=An(De),Ue={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Nn={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Cn={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Ce(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=Cn[t])?!!n[t]:!1}function Sn(){return Ce}var Ln=L({},ts,{key:function(t){if(t.key){var n=Ue[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=Xn(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?Nn[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Sn,charCode:function(t){return t.type==="keypress"?Xn(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Xn(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),qn=An(Ln),On=L({},ae,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),_i=An(On),Ti=L({},ra,{submitter:0}),Ai=An(Ti),BS=L({},ts,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Sn}),FS=An(BS),HS=L({},ra,{propertyName:0,elapsedTime:0,pseudoElement:0}),GS=An(HS),VS=L({},ae,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),XS=An(VS),kS=L({},ra,{newState:0,oldState:0,source:0}),WS=An(kS),qS=[9,13,27,32],Wf=Ze&&"CompositionEvent"in window,Al=null;Ze&&"documentMode"in document&&(Al=document.documentMode);var YS=Ze&&"TextEvent"in window&&!Al,Jm=Ze&&(!Wf||Al&&8<Al&&11>=Al),jm=" ",$m=!1;function t0(t,n){switch(t){case"keyup":return qS.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function e0(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var mo=!1;function ZS(t,n){switch(t){case"compositionend":return e0(n);case"keypress":return n.which!==32?null:($m=!0,jm);case"textInput":return t=n.data,t===jm&&$m?null:t;default:return null}}function KS(t,n){if(mo)return t==="compositionend"||!Wf&&t0(t,n)?(t=zi(),Zi=sa=Vn=null,mo=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Jm&&n.locale!=="ko"?null:n.data;default:return null}}var QS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function n0(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!QS[t.type]:n==="textarea"}function i0(t,n,a,r){ue?_e?_e.push(r):_e=[r]:ue=r,n=Ic(n,"onChange"),0<n.length&&(a=new Ii("onChange","change",null,a,r),t.push({event:a,listeners:n}))}var Rl=null,Cl=null;function JS(t){k_(t,0)}function Iu(t){var n=Jt(t);if(yl(n))return t}function a0(t,n){if(t==="change")return n}var s0=!1;if(Ze){var qf;if(Ze){var Yf="oninput"in document;if(!Yf){var r0=document.createElement("div");r0.setAttribute("oninput","return;"),Yf=typeof r0.oninput=="function"}qf=Yf}else qf=!1;s0=qf&&(!document.documentMode||9<document.documentMode)}function o0(){Rl&&(Rl.detachEvent("onpropertychange",l0),Cl=Rl=null)}function l0(t){if(t.propertyName==="value"&&Iu(Cl)){var n=[];i0(n,Cl,t,re(t)),Tn(JS,n)}}function jS(t,n,a){t==="focusin"?(o0(),Rl=n,Cl=a,Rl.attachEvent("onpropertychange",l0)):t==="focusout"&&o0()}function $S(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Iu(Cl)}function tM(t,n){if(t==="click")return Iu(n)}function eM(t,n){if(t==="input"||t==="change")return Iu(n)}function nM(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var va=typeof Object.is=="function"?Object.is:nM;function wl(t,n){if(va(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),r=Object.keys(n);if(a.length!==r.length)return!1;for(r=0;r<a.length;r++){var u=a[r];if(!Et.call(n,u)||!va(t[u],n[u]))return!1}return!0}function Zf(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function u0(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function c0(t,n){var a=u0(t);t=0;for(var r;a;){if(a.nodeType===3){if(r=t+a.textContent.length,t<=n&&r>=n)return{node:a,offset:n-t};t=r}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=u0(a)}}function f0(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?f0(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function h0(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=Zf(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=Zf(t.document)}return n}function Kf(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var iM=Ze&&"documentMode"in document&&11>=document.documentMode,go=null,Qf=null,Dl=null,Jf=!1;function d0(t,n,a){var r=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Jf||go==null||go!==Zf(r)||(r=go,"selectionStart"in r&&Kf(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Dl&&wl(Dl,r)||(Dl=r,r=Ic(Qf,"onSelect"),0<r.length&&(n=new Ii("onSelect","select",null,n,a),t.push({event:n,listeners:r}),n.target=go)))}function Pr(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var _o={animationend:Pr("Animation","AnimationEnd"),animationiteration:Pr("Animation","AnimationIteration"),animationstart:Pr("Animation","AnimationStart"),transitionrun:Pr("Transition","TransitionRun"),transitionstart:Pr("Transition","TransitionStart"),transitioncancel:Pr("Transition","TransitionCancel"),transitionend:Pr("Transition","TransitionEnd")},jf={},p0={};Ze&&(p0=document.createElement("div").style,"AnimationEvent"in window||(delete _o.animationend.animation,delete _o.animationiteration.animation,delete _o.animationstart.animation),"TransitionEvent"in window||delete _o.transitionend.transition);function zr(t){if(jf[t])return jf[t];if(!_o[t])return t;var n=_o[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in p0)return jf[t]=n[a];return t}var m0=zr("animationend"),g0=zr("animationiteration"),_0=zr("animationstart"),aM=zr("transitionrun"),sM=zr("transitionstart"),rM=zr("transitioncancel"),v0=zr("transitionend"),x0=new Map,$f="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");$f.push("scrollEnd");function Ha(t,n){x0.set(t,n),Bt(n,[t])}var oM=0;function Rs(t,n){if(t.name!=null&&t.name!=="auto")return t.name;if(n.autoName!==null)return n.autoName;t=ka.identifierPrefix;var a=oM++;return t="_"+t+"t_"+a.toString(32)+"_",n.autoName=t}function S0(t){if(t==null||typeof t=="string")return t;var n=null,a=Io;if(a!==null)for(var r=0;r<a.length;r++){var u=t[a[r]];if(u!=null){if(u==="none")return"none";n=n==null?u:n+(" "+u)}}return n??t.default}function Cs(t,n){return t=S0(t),n=S0(n),n==null?t==="auto"?null:t:n==="auto"?null:n}var Bu=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},Ca=[],vo=0,th=0;function Fu(){for(var t=vo,n=th=vo=0;n<t;){var a=Ca[n];Ca[n++]=null;var r=Ca[n];Ca[n++]=null;var u=Ca[n];Ca[n++]=null;var f=Ca[n];if(Ca[n++]=null,r!==null&&u!==null){var x=r.pending;x===null?u.next=u:(u.next=x.next,x.next=u),r.pending=u}f!==0&&M0(a,u,f)}}function Hu(t,n,a,r){Ca[vo++]=t,Ca[vo++]=n,Ca[vo++]=a,Ca[vo++]=r,th|=r,t.lanes|=r,t=t.alternate,t!==null&&(t.lanes|=r)}function eh(t,n,a,r){return Hu(t,n,a,r),Gu(t)}function Ir(t,n){return Hu(t,null,null,n),Gu(t)}function M0(t,n,a){t.lanes|=a;var r=t.alternate;r!==null&&(r.lanes|=a);for(var u=!1,f=t.return;f!==null;)f.childLanes|=a,r=f.alternate,r!==null&&(r.childLanes|=a),f.tag===22&&(t=f.stateNode,t===null||t._visibility&1||(u=!0)),t=f,f=f.return;return t.tag===3?(f=t.stateNode,u&&n!==null&&(u=31-Re(a),t=f.hiddenUpdates,r=t[u],r===null?t[u]=[n]:r.push(n),n.lane=a|536870912),f):null}function Gu(t){if(50<jl)throw jl=0,Dc=null,Error(s(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var xo={};function lM(t,n,a,r){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function oa(t,n,a,r){return new lM(t,n,a,r)}function nh(t){return t=t.prototype,!(!t||!t.isReactComponent)}function ws(t,n){var a=t.alternate;return a===null?(a=oa(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&1206910976,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function y0(t,n){t.flags&=1206910978;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function Vu(t,n,a,r,u,f){var x=0;if(r=t,typeof r=="function")nh(r)&&(x=1);else if(typeof r=="string")x=zy(t,a,en.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(r){case pt:return t=oa(31,a,n,u),t.elementType=pt,t.lanes=f,t;case V:return Br(a.children,u,f,n);case K:x=8,u|=24;break;case nt:return t=oa(12,a,n,u|2),t.elementType=nt,t.lanes=f,t;case X:return t=oa(13,a,n,u),t.elementType=X,t.lanes=f,t;case lt:return t=oa(19,a,n,u),t.elementType=lt,t.lanes=f,t;case kt:case I:return t=u|32,t=oa(30,a,n,t),t.elementType=I,t.lanes=f,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof r=="object"&&r!==null)switch(r.$$typeof){case Q:x=10;break t;case k:x=9;break t;case W:x=11;break t;case et:x=14;break t;case dt:x=16,r=null;break t}x=29,a=Error(s(130,t===null?"null":typeof t,"")),r=null}return n=oa(x,a,n,u),n.elementType=t,n.type=r,n.lanes=f,n}function Br(t,n,a,r){return t=oa(7,t,r,n),t.lanes=a,t}function ih(t,n,a){return t=oa(6,t,null,n),t.lanes=a,t}function E0(t){var n=oa(18,null,null,0);return n.stateNode=t,n}function ah(t,n,a){return n=oa(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var b0=new WeakMap;function wa(t,n){if(typeof t=="object"&&t!==null){var a=b0.get(t);return a!==void 0?a:(n={value:t,source:n,stack:vt(n)},b0.set(t,n),n)}return{value:t,source:n,stack:vt(n)}}var So=[],Mo=0,Xu=null,Ul=0,Da=[],Ua=0,$s=null,ns=1,is="";function Ds(t,n){So[Mo++]=Ul,So[Mo++]=Xu,Xu=t,Ul=n}function T0(t,n,a){Da[Ua++]=ns,Da[Ua++]=is,Da[Ua++]=$s,$s=t;var r=ns;t=is;var u=32-Re(r)-1;r&=~(1<<u),a+=1;var f=32-Re(n)+u;if(30<f){var x=u-u%5;f=(r&(1<<x)-1).toString(32),r>>=x,u-=x,ns=1<<32-Re(n)+u|a<<u|r,is=f+t}else ns=1<<f|a<<u|r,is=t}function ku(t){t.return!==null&&(Ds(t,1),T0(t,1,0))}function sh(t){for(;t===Xu;)Xu=So[--Mo],So[Mo]=null,Ul=So[--Mo],So[Mo]=null;for(;t===$s;)$s=Da[--Ua],Da[Ua]=null,is=Da[--Ua],Da[Ua]=null,ns=Da[--Ua],Da[Ua]=null}function A0(t,n){Da[Ua++]=ns,Da[Ua++]=is,Da[Ua++]=$s,ns=n.id,is=n.overflow,$s=t}var vi=null,kn=null,Qe=!1,tr=null,Na=!1,rh=Error(s(519));function er(t){var n=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Nl(wa(n,t)),rh}function R0(t){var n=t.stateNode,a=t.type,r=t.memoizedProps;switch(n[A]=t,n[H]=r,a){case"dialog":tn("cancel",n),tn("close",n);break;case"iframe":case"object":case"embed":tn("load",n);break;case"video":case"audio":for(a=0;a<tu.length;a++)tn(tu[a],n);break;case"source":tn("error",n);break;case"img":case"image":case"link":tn("error",n),tn("load",n);break;case"details":tn("toggle",n);break;case"input":tn("invalid",n),El(n,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":tn("invalid",n);break;case"textarea":tn("invalid",n),bl(n,r.value,r.defaultValue,r.children)}a=r.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||r.suppressHydrationWarning===!0||Z_(n.textContent,a)?(r.popover!=null&&(tn("beforetoggle",n),tn("toggle",n)),r.onScroll!=null&&tn("scroll",n),r.onScrollEnd!=null&&tn("scrollend",n),r.onClick!=null&&(n.onclick=ce),n=!0):n=!1,n||er(t,!0)}function Wu(t){for(vi=t.return;vi;)switch(vi.tag){case 5:case 31:case 13:Na=!1;return;case 27:case 3:Na=!0;return;default:vi=vi.return}}function yo(t){if(t!==vi)return!1;if(!Qe)return Wu(t),Qe=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||zd(t.type,t.memoizedProps)),a=!a),a&&kn&&er(t),Wu(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));kn=dv(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));kn=dv(t)}else n===27?(n=kn,_r(t.type)?(t=Wd,Wd=null,kn=t):kn=n):kn=vi?Oa(t.stateNode.nextSibling):null;return!0}function Fr(){kn=vi=null,Qe=!1}function oh(){var t=tr;return t!==null&&(ca===null?ca=t:ca.push.apply(ca,t),tr=null),t}function Nl(t){tr===null?tr=[t]:tr.push(t)}var lh=ke(null),Hr=null,Us=null;function nr(t,n,a){me(lh,n._currentValue),n._currentValue=a}function Ns(t){t._currentValue=lh.current,fe(lh)}function qu(t,n,a){for(;t!==null;){var r=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,r!==null&&(r.childLanes|=n)):r!==null&&(r.childLanes&n)!==n&&(r.childLanes|=n),t===a)break;t=t.return}}function uh(t,n,a,r){var u=t.child;for(u!==null&&(u.return=t);u!==null;){var f=u.dependencies;if(f!==null){var x=u.child;f=f.firstContext;t:for(;f!==null;){var R=f;f=u;for(var z=0;z<n.length;z++)if(R.context===n[z]){f.lanes|=a,R=f.alternate,R!==null&&(R.lanes|=a),qu(f.return,a,t),r||(x=null);break t}f=R.next}}else if(u.tag===18){if(x=u.return,x===null)throw Error(s(341));x.lanes|=a,f=x.alternate,f!==null&&(f.lanes|=a),qu(x,a,t),x=null}else u.tag===13&&u.memoizedState!==null&&u.memoizedState.dehydrated===null?(u.lanes|=a,x=u.alternate,x!==null&&(x.lanes|=a),qu(u.return,a,t),x=u.child,x=x!==null?x.sibling:null):x=u.child;if(x!==null)x.return=u;else for(x=u;x!==null;){if(x===t){x=null;break}if(u=x.sibling,u!==null){u.return=x.return,x=u;break}x=x.return}u=x}}function Gr(t,n,a,r){t=null;for(var u=n,f=!1;u!==null;){if(!f){if((u.flags&524288)!==0)f=!0;else if((u.flags&262144)!==0)break}if(u.tag===10){var x=u.alternate;if(x===null)throw Error(s(387));if(x=x.memoizedProps,x!==null){var R=u.type;va(u.pendingProps.value,x.value)||(t!==null?t.push(R):t=[R])}}else if(u===un.current){if(x=u.alternate,x===null)throw Error(s(387));x.memoizedState.memoizedState!==u.memoizedState.memoizedState&&(t!==null?t.push(Yo):t=[Yo])}u=u.return}return t!==null&&uh(n,t,a,r),n.flags|=262144,t!==null}function Yu(t){for(t=t.firstContext;t!==null;){if(!va(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Vr(t){Hr=t,Us=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Ri(t){return C0(Hr,t)}function Zu(t,n){return Hr===null&&Vr(t),C0(t,n)}function C0(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},Us===null){if(t===null)throw Error(s(308));Us=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else Us=Us.next=n;return a}var uM=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,r){t.push(r)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},cM=o.unstable_scheduleCallback,fM=o.unstable_NormalPriority,oi={$$typeof:Q,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function ch(){return{controller:new uM,data:new Map,refCount:0}}function Ll(t){t.refCount--,t.refCount===0&&cM(fM,function(){t.controller.abort()})}function w0(t,n){if((t.pendingLanes&4194048)!==0){var a=t.transitionTypes;for(a===null&&(a=t.transitionTypes=[]),t=0;t<n.length;t++){var r=n[t];a.indexOf(r)===-1&&a.push(r)}}}var Ol=null;function hM(t){var n=t.transitionTypes;return t.transitionTypes=null,n}var Pl=null,fh=0,Xr=0,Eo=null;function dM(t,n){if(Pl===null){var a=Pl=[];fh=0,Xr=Rd(),Eo={status:"pending",value:void 0,then:function(r){a.push(r)}}}return fh++,n.then(D0,D0),n}function D0(){if(--fh===0&&(Ol=null,Pl!==null)){Eo!==null&&(Eo.status="fulfilled");var t=Pl;Pl=null,Xr=0,Eo=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function pM(t,n){var a=[],r={status:"pending",value:null,reason:null,then:function(u){a.push(u)}};return t.then(function(){r.status="fulfilled",r.value=n;for(var u=0;u<a.length;u++)(0,a[u])(n)},function(u){for(r.status="rejected",r.reason=u,u=0;u<a.length;u++)(0,a[u])(void 0)}),r}var U0=gt.S;gt.S=function(t,n){if(E_=Kt(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&dM(t,n),Ol!==null)for(var a=Go;a!==null;)w0(a,Ol),a=a.next;if(a=t.types,a!==null){for(var r=Go;r!==null;)w0(r,a),r=r.next;if(Xr!==0){r=Ol,r===null&&(r=Ol=[]);for(var u=0;u<a.length;u++){var f=a[u];r.indexOf(f)===-1&&r.push(f)}}}U0!==null&&U0(t,n)};var kr=ke(null);function hh(){var t=kr.current;return t!==null?t:Hn.pooledCache}function Ku(t,n){n===null?me(kr,kr.current):me(kr,n.pool)}function N0(){var t=hh();return t===null?null:{parent:oi._currentValue,pool:t}}var bo=Error(s(460)),dh=Error(s(474)),Qu=Error(s(542)),Ju={then:function(){}};function L0(t){return t=t.status,t==="fulfilled"||t==="rejected"}function O0(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then(ce,ce),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,z0(t),t===void 0&&!("reason"in n)?Error(s(600)):t;default:if(typeof n.status=="string")n.then(ce,ce);else{if(t=Hn,t!==null&&100<t.shellSuspendCounter)throw Error(s(482));t=n,t.status="pending",t.then(function(r){if(n.status==="pending"){var u=n;u.status="fulfilled",u.value=r}},function(r){if(n.status==="pending"){var u=n;u.status="rejected",u.reason=r}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,z0(t),t}throw qr=n,bo}}function Wr(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(qr=a,bo):a}}var qr=null;function P0(){if(qr===null)throw Error(s(459));var t=qr;return qr=null,t}function z0(t){if(t===bo||t===Qu)throw Error(s(483))}var To=null,zl=0;function ju(t){var n=zl;return zl+=1,To===null&&(To=[]),O0(To,t,n)}function ir(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function $u(t,n){throw n.$$typeof===b?Error(s(525)):(t=Object.prototype.toString.call(n),Error(s(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function I0(t){function n(j,G){if(t){var st=j.deletions;st===null?(j.deletions=[G],j.flags|=16):st.push(G)}}function a(j,G){if(!t)return null;for(;G!==null;)n(j,G),G=G.sibling;return null}function r(j){for(var G=new Map;j!==null;)j.key===null?G.set(j.index,j):G.set(j.key,j),j=j.sibling;return G}function u(j,G){return j=ws(j,G),j.index=0,j.sibling=null,j}function f(j,G,st){return j.index=st,t?(st=j.alternate,st!==null?(st=st.index,st<G?(j.flags|=2,G):st):(j.flags|=134217730,G)):(j.flags|=1048576,G)}function x(j){return t&&j.alternate===null&&(j.flags|=134217730),j}function R(j,G,st,yt){return G===null||G.tag!==6?(G=ih(st,j.mode,yt),G.return=j,G):(G=u(G,st),G.return=j,G)}function z(j,G,st,yt){var se=st.type;return se===V?(j=ht(j,G,st.props.children,yt,st.key),ir(j,st),j):G!==null&&(G.elementType===se||typeof se=="object"&&se!==null&&se.$$typeof===dt&&Wr(se)===G.type)?(G=u(G,st.props),ir(G,st),G.return=j,G):(G=Vu(st.type,st.key,st.props,null,j.mode,yt),ir(G,st),G.return=j,G)}function $(j,G,st,yt){return G===null||G.tag!==4||G.stateNode.containerInfo!==st.containerInfo||G.stateNode.implementation!==st.implementation?(G=ah(st,j.mode,yt),G.return=j,G):(G=u(G,st.children||[]),G.return=j,G)}function ht(j,G,st,yt,se){return G===null||G.tag!==7?(G=Br(st,j.mode,yt,se),G.return=j,G):(G=u(G,st),G.return=j,G)}function Tt(j,G,st){if(typeof G=="string"&&G!==""||typeof G=="number"||typeof G=="bigint")return G=ih(""+G,j.mode,st),G.return=j,G;if(typeof G=="object"&&G!==null){switch(G.$$typeof){case N:return st=Vu(G.type,G.key,G.props,null,j.mode,st),ir(st,G),st.return=j,st;case F:return G=ah(G,j.mode,st),G.return=j,G;case dt:return G=Wr(G),Tt(j,G,st)}if(Ct(G)||Z(G))return G=Br(G,j.mode,st,null),G.return=j,G;if(typeof G.then=="function")return Tt(j,ju(G),st);if(G.$$typeof===Q)return Tt(j,Zu(j,G),st);$u(j,G)}return null}function J(j,G,st,yt){var se=G!==null?G.key:null;if(typeof st=="string"&&st!==""||typeof st=="number"||typeof st=="bigint")return se!==null?null:R(j,G,""+st,yt);if(typeof st=="object"&&st!==null){switch(st.$$typeof){case N:return st.key===se?z(j,G,st,yt):null;case F:return st.key===se?$(j,G,st,yt):null;case dt:return st=Wr(st),J(j,G,st,yt)}if(Ct(st)||Z(st))return se!==null?null:ht(j,G,st,yt,null);if(typeof st.then=="function")return J(j,G,ju(st),yt);if(st.$$typeof===Q)return J(j,G,Zu(j,st),yt);$u(j,st)}return null}function ut(j,G,st,yt,se){if(typeof yt=="string"&&yt!==""||typeof yt=="number"||typeof yt=="bigint")return j=j.get(st)||null,R(G,j,""+yt,se);if(typeof yt=="object"&&yt!==null){switch(yt.$$typeof){case N:return j=j.get(yt.key===null?st:yt.key)||null,z(G,j,yt,se);case F:return j=j.get(yt.key===null?st:yt.key)||null,$(G,j,yt,se);case dt:return yt=Wr(yt),ut(j,G,st,yt,se)}if(Ct(yt)||Z(yt))return j=j.get(st)||null,ht(G,j,yt,se,null);if(typeof yt.then=="function")return ut(j,G,st,ju(yt),se);if(yt.$$typeof===Q)return ut(j,G,st,Zu(G,yt),se);$u(G,yt)}return null}function Vt(j,G,st,yt){for(var se=null,sn=null,pe=G,be=G=0,ci=null;pe!==null&&be<st.length;be++){pe.index>be?(ci=pe,pe=null):ci=pe.sibling;var mn=J(j,pe,st[be],yt);if(mn===null){pe===null&&(pe=ci);break}t&&pe&&mn.alternate===null&&n(j,pe),G=f(mn,G,be),sn===null?se=mn:sn.sibling=mn,sn=mn,pe=ci}if(be===st.length)return a(j,pe),Qe&&Ds(j,be),se;if(pe===null){for(;be<st.length;be++)pe=Tt(j,st[be],yt),pe!==null&&(G=f(pe,G,be),sn===null?se=pe:sn.sibling=pe,sn=pe);return Qe&&Ds(j,be),se}for(pe=r(pe);be<st.length;be++)ci=ut(pe,j,be,st[be],yt),ci!==null&&(t&&(mn=ci.alternate,mn!==null&&pe.delete(mn.key===null?be:mn.key)),G=f(ci,G,be),sn===null?se=ci:sn.sibling=ci,sn=ci);return t&&pe.forEach(function(yr){return n(j,yr)}),Qe&&Ds(j,be),se}function le(j,G,st,yt){if(st==null)throw Error(s(151));for(var se=null,sn=null,pe=G,be=G=0,ci=null,mn=st.next();pe!==null&&!mn.done;be++,mn=st.next()){pe.index>be?(ci=pe,pe=null):ci=pe.sibling;var yr=J(j,pe,mn.value,yt);if(yr===null){pe===null&&(pe=ci);break}t&&pe&&yr.alternate===null&&n(j,pe),G=f(yr,G,be),sn===null?se=yr:sn.sibling=yr,sn=yr,pe=ci}if(mn.done)return a(j,pe),Qe&&Ds(j,be),se;if(pe===null){for(;!mn.done;be++,mn=st.next())mn=Tt(j,mn.value,yt),mn!==null&&(G=f(mn,G,be),sn===null?se=mn:sn.sibling=mn,sn=mn);return Qe&&Ds(j,be),se}for(pe=r(pe);!mn.done;be++,mn=st.next())mn=ut(pe,j,be,mn.value,yt),mn!==null&&(t&&(ci=mn.alternate,ci!==null&&pe.delete(ci.key===null?be:ci.key)),G=f(mn,G,be),sn===null?se=mn:sn.sibling=mn,sn=mn);return t&&pe.forEach(function(Zy){return n(j,Zy)}),Qe&&Ds(j,be),se}function Fe(j,G,st,yt){if(typeof st=="object"&&st!==null&&st.type===V&&st.key===null&&st.props.ref===void 0&&(st=st.props.children),typeof st=="object"&&st!==null){switch(st.$$typeof){case N:t:{for(var se=st.key;G!==null;){if(G.key===se){if(se=st.type,se===V){if(G.tag===7){a(j,G.sibling),yt=u(G,st.props.children),ir(yt,st),yt.return=j,j=yt;break t}}else if(G.elementType===se||typeof se=="object"&&se!==null&&se.$$typeof===dt&&Wr(se)===G.type){a(j,G.sibling),yt=u(G,st.props),ir(yt,st),yt.return=j,j=yt;break t}a(j,G);break}else n(j,G);G=G.sibling}st.type===V?(yt=Br(st.props.children,j.mode,yt,st.key),ir(yt,st),yt.return=j,j=yt):(yt=Vu(st.type,st.key,st.props,null,j.mode,yt),ir(yt,st),yt.return=j,j=yt)}return x(j);case F:t:{for(se=st.key;G!==null;){if(G.key===se)if(G.tag===4&&G.stateNode.containerInfo===st.containerInfo&&G.stateNode.implementation===st.implementation){a(j,G.sibling),yt=u(G,st.children||[]),yt.return=j,j=yt;break t}else{a(j,G);break}else n(j,G);G=G.sibling}yt=ah(st,j.mode,yt),yt.return=j,j=yt}return x(j);case dt:return st=Wr(st),Fe(j,G,st,yt)}if(Ct(st))return Vt(j,G,st,yt);if(Z(st)){if(se=Z(st),typeof se!="function")throw Error(s(150));return st=se.call(st),le(j,G,st,yt)}if(typeof st.then=="function")return Fe(j,G,ju(st),yt);if(st.$$typeof===Q)return Fe(j,G,Zu(j,st),yt);$u(j,st)}return typeof st=="string"&&st!==""||typeof st=="number"||typeof st=="bigint"?(st=""+st,G!==null&&G.tag===6?(a(j,G.sibling),yt=u(G,st),yt.return=j,j=yt):(a(j,G),yt=ih(st,j.mode,yt),yt.return=j,j=yt),x(j)):a(j,G)}return function(j,G,st,yt){try{zl=0;var se=Fe(j,G,st,yt);return To=null,se}catch(pe){if(pe===bo||pe===Qu)throw pe;var sn=oa(29,pe,null,j.mode);return sn.lanes=yt,sn.return=j,sn}}}var Yr=I0(!0),B0=I0(!1),ar=!1;function ph(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function mh(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function sr(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function rr(t,n,a){var r=t.updateQueue;if(r===null)return null;if(r=r.shared,(Mn&2)!==0){var u=r.pending;return u===null?n.next=n:(n.next=u.next,u.next=n),r.pending=n,n=Gu(t),M0(t,null,a),n}return Hu(t,r,n,a),Gu(t)}function Il(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,Qs(t,a)}}function gh(t,n){var a=t.updateQueue,r=t.alternate;if(r!==null&&(r=r.updateQueue,a===r)){var u=null,f=null;if(a=a.firstBaseUpdate,a!==null){do{var x={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};f===null?u=f=x:f=f.next=x,a=a.next}while(a!==null);f===null?u=f=n:f=f.next=n}else u=f=n;a={baseState:r.baseState,firstBaseUpdate:u,lastBaseUpdate:f,shared:r.shared,callbacks:r.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var _h=!1;function Bl(){if(_h){var t=Eo;if(t!==null)throw t}}function Fl(t,n,a,r){_h=!1;var u=t.updateQueue;ar=!1;var f=u.firstBaseUpdate,x=u.lastBaseUpdate,R=u.shared.pending;if(R!==null){u.shared.pending=null;var z=R,$=z.next;z.next=null,x===null?f=$:x.next=$,x=z;var ht=t.alternate;ht!==null&&(ht=ht.updateQueue,R=ht.lastBaseUpdate,R!==x&&(R===null?ht.firstBaseUpdate=$:R.next=$,ht.lastBaseUpdate=z))}if(f!==null){var Tt=u.baseState;x=0,ht=$=z=null,R=f;do{var J=R.lane&-536870913,ut=J!==R.lane;if(ut?(an&J)===J:(r&J)===J){J!==0&&J===Xr&&(_h=!0),ht!==null&&(ht=ht.next={lane:0,tag:R.tag,payload:R.payload,callback:null,next:null});t:{var Vt=t,le=R;J=n;var Fe=a;switch(le.tag){case 1:if(Vt=le.payload,typeof Vt=="function"){Tt=Vt.call(Fe,Tt,J);break t}Tt=Vt;break t;case 3:Vt.flags=Vt.flags&-65537|128;case 0:if(Vt=le.payload,J=typeof Vt=="function"?Vt.call(Fe,Tt,J):Vt,J==null)break t;Tt=L({},Tt,J);break t;case 2:ar=!0}}J=R.callback,J!==null&&(t.flags|=64,ut&&(t.flags|=8192),ut=u.callbacks,ut===null?u.callbacks=[J]:ut.push(J))}else ut={lane:J,tag:R.tag,payload:R.payload,callback:R.callback,next:null},ht===null?($=ht=ut,z=Tt):ht=ht.next=ut,x|=J;if(R=R.next,R===null){if(R=u.shared.pending,R===null)break;ut=R,R=ut.next,ut.next=null,u.lastBaseUpdate=ut,u.shared.pending=null}}while(!0);ht===null&&(z=Tt),u.baseState=z,u.firstBaseUpdate=$,u.lastBaseUpdate=ht,f===null&&(u.shared.lanes=0),dr|=x,t.lanes=x,t.memoizedState=Tt}}function F0(t,n){if(typeof t!="function")throw Error(s(191,t));t.call(n)}function H0(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)F0(a[t],n)}var or=ke(null),tc=ke(0);function G0(t,n){t=Is,me(tc,t),me(or,n),Is=t|n.baseLanes}function vh(){me(tc,Is),me(or,or.current)}function xh(){Is=tc.current,fe(or),fe(tc)}var Ci=ke(null),Bi=null;function lr(t){var n=t.alternate;me(wi,wi.current&1),me(Ci,t),Bi===null&&(n===null||or.current!==null||n.memoizedState!==null)&&(Bi=t)}function Sh(t){me(wi,wi.current),me(Ci,t),Bi===null&&(Bi=t)}function V0(t){t.tag===22?(me(wi,wi.current),me(Ci,t),Bi===null&&(Bi=t)):ur()}function ur(){me(wi,wi.current),me(Ci,Ci.current)}function xa(t){fe(Ci),Bi===t&&(Bi=null),fe(wi)}var wi=ke(0);function Hl(t,n){me(Ci,Ci.current),me(wi,n)}function Mh(t){fe(wi),fe(Ci),Bi===t&&(Bi=null)}function ec(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||Xd(a)||kd(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var Ls=0,Be=null,Fn=null,li=null,nc=!1,Ao=!1,Zr=!1,ic=0,Gl=0,Ro=null,mM=0;function ti(){throw Error(s(321))}function yh(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!va(t[a],n[a]))return!1;return!0}function Eh(t,n,a,r,u,f){return Ls=f,Be=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,gt.H=t===null||t.memoizedState===null?Tg:Ag,Zr=!1,f=a(r,u),Zr=!1,Ao&&(f=k0(n,a,r,u)),X0(t),f}function X0(t){gt.H=cc;var n=Fn!==null&&Fn.next!==null;if(Ls=0,li=Fn=Be=null,nc=!1,Gl=0,Ro=null,n)throw Error(s(300));t===null||ui||(t=t.dependencies,t!==null&&Yu(t)&&(ui=!0))}function k0(t,n,a,r){Be=t;var u=0;do{if(Ao&&(Ro=null),Gl=0,Ao=!1,25<=u)throw Error(s(301));if(u+=1,li=Fn=null,t.updateQueue!=null){var f=t.updateQueue;f.lastEffect=null,f.events=null,f.stores=null,f.memoCache!=null&&(f.memoCache.index=0)}gt.H=EM,f=n(a,r)}while(Ao);return f}function gM(){var t=gt.H,n=t.useState()[0];return n=typeof n.then=="function"?Vl(n):n,t=t.useState()[0],(Fn!==null?Fn.memoizedState:null)!==t&&(Be.flags|=1024),n}function bh(){var t=ic!==0;return ic=0,t}function Th(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function Ah(t){if(nc){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}nc=!1}Ls=0,li=Fn=Be=null,Ao=!1,Gl=ic=0,Ro=null}function Ji(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return li===null?Be.memoizedState=li=t:li=li.next=t,li}function ri(){if(Fn===null){var t=Be.alternate;t=t!==null?t.memoizedState:null}else t=Fn.next;var n=li===null?Be.memoizedState:li.next;if(n!==null)li=n,Fn=t;else{if(t===null)throw Be.alternate===null?Error(s(467)):Error(s(310));Fn=t,t={memoizedState:Fn.memoizedState,baseState:Fn.baseState,baseQueue:Fn.baseQueue,queue:Fn.queue,next:null},li===null?Be.memoizedState=li=t:li=li.next=t}return li}function ac(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Vl(t){var n=Gl;return Gl+=1,Ro===null&&(Ro=[]),t=O0(Ro,t,n),n=Be,(li===null?n.memoizedState:li.next)===null&&(n=n.alternate,gt.H=n===null||n.memoizedState===null?Tg:Ag),t}function sc(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return Vl(t);if(t.$$typeof===mt)return;if(t.$$typeof===Q)return Ri(t)}throw Error(s(438,String(t)))}function Rh(t){var n=null,a=Be.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var r=Be.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(n={data:r.data.map(function(u){return u.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=ac(),Be.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),r=0;r<t;r++)a[r]=Zt;return n.index++,a}function Os(t,n){return typeof n=="function"?n(t):n}function rc(t){var n=ri();return Ch(n,Fn,t)}function Ch(t,n,a){var r=t.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=a;var u=t.baseQueue,f=r.pending;if(f!==null){if(u!==null){var x=u.next;u.next=f.next,f.next=x}n.baseQueue=u=f,r.pending=null}if(f=t.baseState,u===null)t.memoizedState=f;else{n=u.next;var R=x=null,z=null,$=n,ht=!1;do{var Tt=$.lane&-536870913;if(Tt!==$.lane?(an&Tt)===Tt:(Ls&Tt)===Tt){var J=$.revertLane;if(J===0)z!==null&&(z=z.next={lane:0,revertLane:0,gesture:null,action:$.action,hasEagerState:$.hasEagerState,eagerState:$.eagerState,next:null}),Tt===Xr&&(ht=!0);else if((Ls&J)===J){$=$.next,J===Xr&&(ht=!0);continue}else Tt={lane:0,revertLane:$.revertLane,gesture:null,action:$.action,hasEagerState:$.hasEagerState,eagerState:$.eagerState,next:null},z===null?(R=z=Tt,x=f):z=z.next=Tt,Be.lanes|=J,dr|=J;Tt=$.action,Zr&&a(f,Tt),f=$.hasEagerState?$.eagerState:a(f,Tt)}else J={lane:Tt,revertLane:$.revertLane,gesture:$.gesture,action:$.action,hasEagerState:$.hasEagerState,eagerState:$.eagerState,next:null},z===null?(R=z=J,x=f):z=z.next=J,Be.lanes|=Tt,dr|=Tt;$=$.next}while($!==null&&$!==n);if(z===null?x=f:z.next=R,!va(f,t.memoizedState)&&(ui=!0,ht&&(a=Eo,a!==null)))throw a;t.memoizedState=f,t.baseState=x,t.baseQueue=z,r.lastRenderedState=f}return u===null&&(r.lanes=0),[t.memoizedState,r.dispatch]}function wh(t){var n=ri(),a=n.queue;if(a===null)throw Error(s(311));a.lastRenderedReducer=t;var r=a.dispatch,u=a.pending,f=n.memoizedState;if(u!==null){a.pending=null;var x=u=u.next;do f=t(f,x.action),x=x.next;while(x!==u);va(f,n.memoizedState)||(ui=!0),n.memoizedState=f,n.baseQueue===null&&(n.baseState=f),a.lastRenderedState=f}return[f,r]}function W0(t,n,a){var r=Be,u=ri(),f=Qe;if(f){if(a===void 0)throw Error(s(407));a=a()}else a=n();var x=!va((Fn||u).memoizedState,a);if(x&&(u.memoizedState=a,ui=!0),u=u.queue,Nh(Z0.bind(null,r,u,t),[t]),t=u.getSnapshot!==n||x||li!==null&&(li.memoizedState.tag&1)!==0,Co(t?9:8,{destroy:void 0},Y0.bind(null,r,u,a,n),null),t){if(r.flags|=2048,Hn===null)throw Error(s(349));f||(Ls&127)!==0||q0(r,n,a)}return a}function q0(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=Be.updateQueue,n===null?(n=ac(),Be.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function Y0(t,n,a,r){n.value=a,n.getSnapshot=r,K0(n)&&Q0(t)}function Z0(t,n,a){return a(function(){K0(n)&&Q0(t)})}function K0(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!va(t,a)}catch{return!0}}function Q0(t){var n=Ir(t,2);n!==null&&fa(n,t,2)}function Dh(t){var n=Ji();if(typeof t=="function"){var a=t;if(t=a(),Zr){ze(!0);try{a()}finally{ze(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Os,lastRenderedState:t},n}function J0(t,n,a,r){return t.baseState=a,Ch(t,Fn,typeof r=="function"?r:Os)}function _M(t,n,a,r,u){if(uc(t))throw Error(s(485));if(t=n.action,t!==null){var f={payload:u,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(x){f.listeners.push(x)}};gt.T!==null?a(!0):f.isTransition=!1,r(f),a=n.pending,a===null?(f.next=n.pending=f,j0(n,f)):(f.next=a.next,n.pending=a.next=f)}}function j0(t,n){var a=n.action,r=n.payload,u=t.state;if(n.isTransition){var f=gt.T,x={};x.types=f!==null?f.types:null,gt.T=x;try{var R=a(u,r),z=gt.S;z!==null&&z(x,R),$0(t,n,R)}catch($){Uh(t,n,$)}finally{f!==null&&x.types!==null&&(f.types=x.types),gt.T=f}}else try{f=a(u,r),$0(t,n,f)}catch($){Uh(t,n,$)}}function $0(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(r){tg(t,n,r)},function(r){return Uh(t,n,r)}):tg(t,n,a)}function tg(t,n,a){n.status="fulfilled",n.value=a,eg(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,j0(t,a)))}function Uh(t,n,a){var r=t.pending;if(t.pending=null,r!==null){r=r.next;do n.status="rejected",n.reason=a,eg(n),n=n.next;while(n!==r)}t.action=null}function eg(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function ng(t,n){return n}function ig(t,n){if(Qe){var a=Hn.formState;if(a!==null){t:{var r=Be;if(Qe){if(kn){e:{for(var u=kn,f=Na;u.nodeType!==8;){if(!f){u=null;break e}if(u=Oa(u.nextSibling),u===null){u=null;break e}}f=u.data,u=f==="F!"||f==="F"?u:null}if(u){kn=Oa(u.nextSibling),r=u.data==="F!";break t}}er(r)}r=!1}r&&(n=a[0])}}return a=Ji(),a.memoizedState=a.baseState=n,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ng,lastRenderedState:n},a.queue=r,a=yg.bind(null,Be,r),r.dispatch=a,r=Dh(!1),f=Ih.bind(null,Be,!1,r.queue),r=Ji(),u={state:n,dispatch:null,action:t,pending:null},r.queue=u,a=_M.bind(null,Be,u,f,a),u.dispatch=a,r.memoizedState=t,[n,a,!1]}function ag(t){var n=ri();return sg(n,Fn,t)}function sg(t,n,a){if(n=Ch(t,n,ng)[0],t=rc(Os)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var r=Vl(n)}catch(x){throw x===bo?Qu:x}else r=n;n=ri();var u=n.queue,f=u.dispatch;return a!==n.memoizedState&&(Be.flags|=2048,Co(9,{destroy:void 0},vM.bind(null,u,a),null)),[r,f,t]}function vM(t,n){t.action=n}function rg(t){var n=ri(),a=Fn;if(a!==null)return sg(n,a,t);ri(),n=n.memoizedState,a=ri();var r=a.queue.dispatch;return a.memoizedState=t,[n,r,!1]}function Co(t,n,a,r){return t={tag:t,create:a,deps:r,inst:n,next:null},n=Be.updateQueue,n===null&&(n=ac(),Be.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(r=a.next,a.next=t,t.next=r,n.lastEffect=t),t}function og(){return ri().memoizedState}function oc(t,n,a,r){var u=Ji();Be.flags|=t,u.memoizedState=Co(1|n,{destroy:void 0},a,r===void 0?null:r)}function lc(t,n,a,r){var u=ri();r=r===void 0?null:r;var f=u.memoizedState.inst;Fn!==null&&r!==null&&yh(r,Fn.memoizedState.deps)?u.memoizedState=Co(n,f,a,r):(Be.flags|=t,u.memoizedState=Co(1|n,f,a,r))}function lg(t,n){oc(8390656,8,t,n)}function Nh(t,n){lc(2048,8,t,n)}function xM(t){Be.flags|=4;var n=Be.updateQueue;if(n===null)n=ac(),Be.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function ug(t){var n=ri().memoizedState;return xM({ref:n,nextImpl:t}),function(){if((Mn&2)!==0)throw Error(s(440));return n.impl.apply(void 0,arguments)}}function cg(t,n){return lc(4,2,t,n)}function fg(t,n){return lc(4,4,t,n)}function hg(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function dg(t,n,a){a=a!=null?a.concat([t]):null,lc(4,4,hg.bind(null,n,t),a)}function Lh(){}function pg(t,n){var a=ri();n=n===void 0?null:n;var r=a.memoizedState;return n!==null&&yh(n,r[1])?r[0]:(a.memoizedState=[t,n],t)}function mg(t,n){var a=ri();n=n===void 0?null:n;var r=a.memoizedState;if(n!==null&&yh(n,r[1]))return r[0];if(r=t(),Zr){ze(!0);try{t()}finally{ze(!1)}}return a.memoizedState=[r,n],r}function Oh(t,n,a){return a===void 0||(Ls&1073741824)!==0&&(an&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=T_(),Be.lanes|=t,dr|=t,a)}function gg(t,n,a,r){return va(a,n)?a:or.current!==null?(t=Oh(t,a,r),va(t,n)||(ui=!0),t):(Ls&106)===0||(Ls&1073741824)!==0&&(an&261930)===0?(ui=!0,t.memoizedState=a):(t=T_(),Be.lanes|=t,dr|=t,n)}function _g(t,n,a,r,u){var f=Nt.p;Nt.p=f!==0&&8>f?f:8;var x=gt.T,R={};R.types=x!==null?x.types:null,gt.T=R,Ih(t,!1,n,a);try{var z=u(),$=gt.S;if($!==null&&$(R,z),z!==null&&typeof z=="object"&&typeof z.then=="function"){var ht=pM(z,r);Xl(t,n,ht,Ea(t))}else Xl(t,n,r,Ea(t))}catch(Tt){Xl(t,n,{then:function(){},status:"rejected",reason:Tt},Ea())}finally{Nt.p=f,x!==null&&R.types!==null&&(x.types=R.types),gt.T=x}}function SM(){}function Ph(t,n,a,r){if(t.tag!==5)throw Error(s(476));var u=vg(t).queue;_g(t,u,n,dn,a===null?SM:function(){return xg(t),a(r)})}function vg(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:dn,baseState:dn,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Os,lastRenderedState:dn},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Os,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function xg(t){var n=vg(t);n.next===null&&(n=t.alternate.memoizedState),Xl(t,n.next.queue,{},Ea())}function zh(){return Ri(Yo)}function Sg(){return ri().memoizedState}function Mg(){return ri().memoizedState}function MM(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=Ea();t=sr(a);var r=rr(n,t,a);r!==null&&(fa(r,n,a),Il(r,n,a)),n={cache:ch()},t.payload=n;return}n=n.return}}function yM(t,n,a){var r=Ea();a={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},uc(t)?Eg(n,a):(a=eh(t,n,a,r),a!==null&&(fa(a,t,r),bg(a,n,r)))}function yg(t,n,a){var r=Ea();Xl(t,n,a,r)}function Xl(t,n,a,r){var u={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(uc(t))Eg(n,u);else{var f=t.alternate;if(t.lanes===0&&(f===null||f.lanes===0)&&(f=n.lastRenderedReducer,f!==null))try{var x=n.lastRenderedState,R=f(x,a);if(u.hasEagerState=!0,u.eagerState=R,va(R,x))return Hu(t,n,u,0),Hn===null&&Fu(),!1}catch{}if(a=eh(t,n,u,r),a!==null)return fa(a,t,r),bg(a,n,r),!0}return!1}function Ih(t,n,a,r){if(r={lane:2,revertLane:Rd(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},uc(t)){if(n)throw Error(s(479))}else n=eh(t,a,r,2),n!==null&&fa(n,t,2)}function uc(t){var n=t.alternate;return t===Be||n!==null&&n===Be}function Eg(t,n){Ao=nc=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function bg(t,n,a){if((a&4194048)!==0){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,Qs(t,a)}}var cc={readContext:Ri,use:sc,useCallback:ti,useContext:ti,useEffect:ti,useImperativeHandle:ti,useLayoutEffect:ti,useInsertionEffect:ti,useMemo:ti,useReducer:ti,useRef:ti,useState:ti,useDebugValue:ti,useDeferredValue:ti,useTransition:ti,useSyncExternalStore:ti,useId:ti,useHostTransitionStatus:ti,useFormState:ti,useActionState:ti,useOptimistic:ti,useMemoCache:ti,useCacheRefresh:ti,useEffectEvent:ti},Tg={readContext:Ri,use:sc,useCallback:function(t,n){return Ji().memoizedState=[t,n===void 0?null:n],t},useContext:Ri,useEffect:lg,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,oc(4194308,4,hg.bind(null,n,t),a)},useLayoutEffect:function(t,n){return oc(4194308,4,t,n)},useInsertionEffect:function(t,n){oc(4,2,t,n)},useMemo:function(t,n){var a=Ji();n=n===void 0?null:n;var r=t();if(Zr){ze(!0);try{t()}finally{ze(!1)}}return a.memoizedState=[r,n],r},useReducer:function(t,n,a){var r=Ji();if(a!==void 0){var u=a(n);if(Zr){ze(!0);try{a(n)}finally{ze(!1)}}}else u=n;return r.memoizedState=r.baseState=u,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:u},r.queue=t,t=t.dispatch=yM.bind(null,Be,t),[r.memoizedState,t]},useRef:function(t){var n=Ji();return t={current:t},n.memoizedState=t},useState:function(t){t=Dh(t);var n=t.queue,a=yg.bind(null,Be,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:Lh,useDeferredValue:function(t,n){var a=Ji();return Oh(a,t,n)},useTransition:function(){var t=Dh(!1);return t=_g.bind(null,Be,t.queue,!0,!1),Ji().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var r=Be,u=Ji();if(Qe){if(a===void 0)throw Error(s(407));a=a()}else{if(a=n(),Hn===null)throw Error(s(349));(an&127)!==0||q0(r,n,a)}u.memoizedState=a;var f={value:a,getSnapshot:n};return u.queue=f,lg(Z0.bind(null,r,f,t),[t]),r.flags|=2048,Co(9,{destroy:void 0},Y0.bind(null,r,f,a,n),null),a},useId:function(){var t=Ji(),n=Hn.identifierPrefix;if(Qe){var a=is,r=ns;a=(r&~(1<<32-Re(r)-1)).toString(32)+a,n="_"+n+"R_"+a,a=ic++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=mM++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:zh,useFormState:ig,useActionState:ig,useOptimistic:function(t){var n=Ji();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=Ih.bind(null,Be,!0,a),a.dispatch=n,[t,n]},useMemoCache:Rh,useCacheRefresh:function(){return Ji().memoizedState=MM.bind(null,Be)},useEffectEvent:function(t){var n=Ji(),a={impl:t};return n.memoizedState=a,function(){if((Mn&2)!==0)throw Error(s(440));return a.impl.apply(void 0,arguments)}}},Ag={readContext:Ri,use:sc,useCallback:pg,useContext:Ri,useEffect:Nh,useImperativeHandle:dg,useInsertionEffect:cg,useLayoutEffect:fg,useMemo:mg,useReducer:rc,useRef:og,useState:function(){return rc(Os)},useDebugValue:Lh,useDeferredValue:function(t,n){var a=ri();return gg(a,Fn.memoizedState,t,n)},useTransition:function(){var t=rc(Os)[0],n=ri().memoizedState;return[typeof t=="boolean"?t:Vl(t),n]},useSyncExternalStore:W0,useId:Sg,useHostTransitionStatus:zh,useFormState:ag,useActionState:ag,useOptimistic:function(t,n){var a=ri();return J0(a,Fn,t,n)},useMemoCache:Rh,useCacheRefresh:Mg,useEffectEvent:ug},EM={readContext:Ri,use:sc,useCallback:pg,useContext:Ri,useEffect:Nh,useImperativeHandle:dg,useInsertionEffect:cg,useLayoutEffect:fg,useMemo:mg,useReducer:wh,useRef:og,useState:function(){return wh(Os)},useDebugValue:Lh,useDeferredValue:function(t,n){var a=ri();return Fn===null?Oh(a,t,n):gg(a,Fn.memoizedState,t,n)},useTransition:function(){var t=wh(Os)[0],n=ri().memoizedState;return[typeof t=="boolean"?t:Vl(t),n]},useSyncExternalStore:W0,useId:Sg,useHostTransitionStatus:zh,useFormState:rg,useActionState:rg,useOptimistic:function(t,n){var a=ri();return Fn!==null?J0(a,Fn,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:Rh,useCacheRefresh:Mg,useEffectEvent:ug};function Bh(t,n,a,r){n=t.memoizedState,a=a(r,n),a=a==null?n:L({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var Fh={enqueueSetState:function(t,n,a){t=t._reactInternals;var r=Ea(),u=sr(r);u.payload=n,a!=null&&(u.callback=a),n=rr(t,u,r),n!==null&&(fa(n,t,r),Il(n,t,r))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var r=Ea(),u=sr(r);u.tag=1,u.payload=n,a!=null&&(u.callback=a),n=rr(t,u,r),n!==null&&(fa(n,t,r),Il(n,t,r))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=Ea(),r=sr(a);r.tag=2,n!=null&&(r.callback=n),n=rr(t,r,a),n!==null&&(fa(n,t,a),Il(n,t,a))}};function Rg(t,n,a,r,u,f,x){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(r,f,x):n.prototype&&n.prototype.isPureReactComponent?!wl(a,r)||!wl(u,f):!0}function Cg(t,n,a,r){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,r),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,r),n.state!==t&&Fh.enqueueReplaceState(n,n.state,null)}function Kr(t,n){var a=n;if("ref"in n){a={};for(var r in n)r!=="ref"&&(a[r]=n[r])}if(t=t.defaultProps){a===n&&(a=L({},a));for(var u in t)a[u]===void 0&&(a[u]=t[u])}return a}function wg(t){Bu(t)}function Dg(t){console.error(t)}function Ug(t){Bu(t)}function fc(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(r){setTimeout(function(){throw r})}}function Ng(t,n,a){try{var r=t.onCaughtError;r(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(u){setTimeout(function(){throw u})}}function Hh(t,n,a){return a=sr(a),a.tag=3,a.payload={element:null},a.callback=function(){fc(t,n)},a}function Lg(t){return t=sr(t),t.tag=3,t}function Og(t,n,a,r){var u=a.type.getDerivedStateFromError;if(typeof u=="function"){var f=r.value;t.payload=function(){return u(f)},t.callback=function(){Ng(n,a,r)}}var x=a.stateNode;x!==null&&typeof x.componentDidCatch=="function"&&(t.callback=function(){Ng(n,a,r),typeof u!="function"&&(pr===null?pr=new Set([this]):pr.add(this));var R=r.stack;this.componentDidCatch(r.value,{componentStack:R!==null?R:""})})}function bM(t,n,a,r,u){if(a.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(n=a.alternate,n!==null&&Gr(n,a,u,!0),a=Ci.current,a!==null){switch(a.tag){case 31:case 13:case 19:return Bi===null?Nc():a.alternate===null&&ei===0&&(ei=3),a.flags&=-257,a.flags|=65536,a.lanes=u,r===Ju?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([r]):n.add(r),bd(t,r,u)),!1;case 22:return a.flags|=65536,r===Ju?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([r])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([r]):a.add(r)),bd(t,r,u)),!1}throw Error(s(435,a.tag))}return bd(t,r,u),Nc(),!1}if(Qe)return n=Ci.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=u,r!==rh&&(t=Error(s(422),{cause:r}),Nl(wa(t,a)))):(r!==rh&&(n=Error(s(423),{cause:r}),Nl(wa(n,a))),t=t.current.alternate,t.flags|=65536,u&=-u,t.lanes|=u,r=wa(r,a),u=Hh(t.stateNode,r,u),gh(t,u),ei!==4&&(ei=2)),!1;var f=Error(s(520),{cause:r});if(f=wa(f,a),Jl===null?Jl=[f]:Jl.push(f),ei!==4&&(ei=2),n===null)return!0;r=wa(r,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=u&-u,a.lanes|=t,t=Hh(a.stateNode,r,t),gh(a,t),!1;case 1:if(n=a.type,f=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||f!==null&&typeof f.componentDidCatch=="function"&&(pr===null||!pr.has(f))))return a.flags|=65536,u&=-u,a.lanes|=u,u=Lg(u),Og(u,t,a,r),gh(a,u),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var Gh=Error(s(461)),ui=!1;function di(t,n,a,r){n.child=t===null?B0(n,null,a,r):Yr(n,t.child,a,r)}function Pg(t,n,a,r,u){a=a.render;var f=n.ref;if("ref"in r){var x={};for(var R in r)R!=="ref"&&(x[R]=r[R])}else x=r;return Vr(n),r=Eh(t,n,a,x,f,u),R=bh(),t!==null&&!ui?(Th(t,n,u),Ps(t,n,u)):(Qe&&R&&ku(n),n.flags|=1,di(t,n,r,u),n.child)}function zg(t,n,a,r,u){if(t===null){var f=a.type;return typeof f=="function"&&!nh(f)&&f.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=f,Ig(t,n,f,r,u)):(t=Vu(a.type,null,r,n,n.mode,u),t.ref=n.ref,t.return=n,n.child=t)}if(f=t.child,!Kh(t,u)){var x=f.memoizedProps;if(a=a.compare,a=a!==null?a:wl,a(x,r)&&t.ref===n.ref)return Ps(t,n,u)}return n.flags|=1,t=ws(f,r),t.ref=n.ref,t.return=n,n.child=t}function Ig(t,n,a,r,u){if(t!==null){var f=t.memoizedProps;if(wl(f,r)&&t.ref===n.ref)if(ui=!1,n.pendingProps=r=f,Kh(t,u))(t.flags&131072)!==0&&(ui=!0);else return n.lanes=t.lanes,Ps(t,n,u)}return Vh(t,n,a,r,u)}function Bg(t,n,a,r){var u=r.children,f=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((n.flags&128)!==0){if(f=f!==null?f.baseLanes|a:a,t!==null){for(r=n.child=t.child,u=0;r!==null;)u=u|r.lanes|r.childLanes,r=r.sibling;r=u&~f}else r=0,n.child=null;return Fg(t,n,f,a,r)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&Ku(n,f!==null?f.cachePool:null),f!==null?G0(n,f):vh(),V0(n);else return r=n.lanes=536870912,Fg(t,n,f!==null?f.baseLanes|a:a,a,r)}else f!==null?(Ku(n,f.cachePool),G0(n,f),ur(),n.memoizedState=null):(t!==null&&Ku(n,null),vh(),ur());return di(t,n,u,a),n.child}function kl(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function Fg(t,n,a,r,u){var f=hh();return f=f===null?null:{parent:oi._currentValue,pool:f},n.memoizedState={baseLanes:a,cachePool:f},t!==null&&Ku(n,null),vh(),V0(n),t!==null&&Gr(t,n,r,!0),n.childLanes=u,null}function hc(t,n){return n=dc({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function Hg(t,n,a){return Yr(n,t.child,null,a),t=hc(n,n.pendingProps),t.flags|=2,xa(n),n.memoizedState=null,t}function TM(t,n,a){var r=n.pendingProps,u=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(Qe){if(r.mode==="hidden")return t=hc(n,r),n.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},kl(null,t);if(Sh(n),(t=kn)?(t=hv(t,Na),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:$s!==null?{id:ns,overflow:is}:null,retryLane:536870912,hydrationErrors:null},a=E0(t),a.return=n,n.child=a,vi=n,kn=null)):t=null,t===null)throw er(n);return n.lanes=536870912,null}return hc(n,r)}var f=t.memoizedState;if(f!==null){var x=f.dehydrated;if(Sh(n),u)if(n.flags&256)n.flags&=-257,n=Hg(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(s(558));else if(ui||Gr(t,n,a,!1),u=(a&t.childLanes)!==0,ui||u){if(or.current===null){if(r=Hn,r!==null&&(x=Or(r,a),x!==0&&x!==f.retryLane))throw f.retryLane=x,Ir(t,x),fa(r,t,x),Gh;Nc()}n=Hg(t,n,a)}else t=f.treeContext,kn=Oa(x.nextSibling),vi=n,Qe=!0,tr=null,Na=!1,t!==null&&A0(n,t),n=hc(n,r),n.flags|=134221824;return n}return t=ws(t.child,{mode:r.mode,children:r.children}),t.ref=n.ref,n.child=t,t.return=n,t}function wo(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(s(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function Vh(t,n,a,r,u){return Vr(n),a=Eh(t,n,a,r,void 0,u),r=bh(),t!==null&&!ui?(Th(t,n,u),Ps(t,n,u)):(Qe&&r&&ku(n),n.flags|=1,di(t,n,a,u),n.child)}function Gg(t,n,a,r,u,f){return Vr(n),n.updateQueue=null,a=k0(n,r,a,u),X0(t),r=bh(),t!==null&&!ui?(Th(t,n,f),Ps(t,n,f)):(Qe&&r&&ku(n),n.flags|=1,di(t,n,a,f),n.child)}function Vg(t,n,a,r,u){if(Vr(n),n.stateNode===null){var f=xo,x=a.contextType;typeof x=="object"&&x!==null&&(f=Ri(x)),f=new a(r,f),n.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,f.updater=Fh,n.stateNode=f,f._reactInternals=n,f=n.stateNode,f.props=r,f.state=n.memoizedState,f.refs={},ph(n),x=a.contextType,f.context=typeof x=="object"&&x!==null?Ri(x):xo,f.state=n.memoizedState,x=a.getDerivedStateFromProps,typeof x=="function"&&(Bh(n,a,x,r),f.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(x=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),x!==f.state&&Fh.enqueueReplaceState(f,f.state,null),Fl(n,r,f,u),Bl(),f.state=n.memoizedState),typeof f.componentDidMount=="function"&&(n.flags|=4194308),r=!0}else if(t===null){f=n.stateNode;var R=n.memoizedProps,z=Kr(a,R);f.props=z;var $=f.context,ht=a.contextType;x=xo,typeof ht=="object"&&ht!==null&&(x=Ri(ht));var Tt=a.getDerivedStateFromProps;ht=typeof Tt=="function"||typeof f.getSnapshotBeforeUpdate=="function",R=n.pendingProps!==R,ht||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(R||$!==x)&&Cg(n,f,r,x),ar=!1;var J=n.memoizedState;f.state=J,Fl(n,r,f,u),Bl(),$=n.memoizedState,R||J!==$||ar?(typeof Tt=="function"&&(Bh(n,a,Tt,r),$=n.memoizedState),(z=ar||Rg(n,a,z,r,J,$,x))?(ht||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount()),typeof f.componentDidMount=="function"&&(n.flags|=4194308)):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=$),f.props=r,f.state=$,f.context=x,r=z):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),r=!1)}else{f=n.stateNode,mh(t,n),x=n.memoizedProps,ht=Kr(a,x),f.props=ht,Tt=n.pendingProps,J=f.context,$=a.contextType,z=xo,typeof $=="object"&&$!==null&&(z=Ri($)),R=a.getDerivedStateFromProps,($=typeof R=="function"||typeof f.getSnapshotBeforeUpdate=="function")||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(x!==Tt||J!==z)&&Cg(n,f,r,z),ar=!1,J=n.memoizedState,f.state=J,Fl(n,r,f,u),Bl();var ut=n.memoizedState;x!==Tt||J!==ut||ar||t!==null&&t.dependencies!==null&&Yu(t.dependencies)?(typeof R=="function"&&(Bh(n,a,R,r),ut=n.memoizedState),(ht=ar||Rg(n,a,ht,r,J,ut,z)||t!==null&&t.dependencies!==null&&Yu(t.dependencies))?($||typeof f.UNSAFE_componentWillUpdate!="function"&&typeof f.componentWillUpdate!="function"||(typeof f.componentWillUpdate=="function"&&f.componentWillUpdate(r,ut,z),typeof f.UNSAFE_componentWillUpdate=="function"&&f.UNSAFE_componentWillUpdate(r,ut,z)),typeof f.componentDidUpdate=="function"&&(n.flags|=4),typeof f.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof f.componentDidUpdate!="function"||x===t.memoizedProps&&J===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||x===t.memoizedProps&&J===t.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=ut),f.props=r,f.state=ut,f.context=z,r=ht):(typeof f.componentDidUpdate!="function"||x===t.memoizedProps&&J===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||x===t.memoizedProps&&J===t.memoizedState||(n.flags|=1024),r=!1)}return f=r,wo(t,n),r=(n.flags&128)!==0,f||r?(f=n.stateNode,a=r&&typeof a.getDerivedStateFromError!="function"?null:f.render(),n.flags|=1,t!==null&&r?(n.child=Yr(n,t.child,null,u),n.child=Yr(n,null,a,u)):di(t,n,a,u),n.memoizedState=f.state,t=n.child):t=Ps(t,n,u),t}function Xg(t,n,a,r){return Fr(),n.flags|=256,di(t,n,a,r),n.child}var Xh={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function kh(t){return{baseLanes:t,cachePool:N0()}}function Wh(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=ya),t}function kg(t,n,a){var r=n.pendingProps,u=!1,f=(n.flags&128)!==0,x;if((x=f)||(x=t!==null&&t.memoizedState===null?!1:(wi.current&2)!==0),x&&(u=!0,n.flags&=-129),x=(n.flags&32)!==0,n.flags&=-33,t===null){if(Qe){if(u?lr(n):ur(),(t=kn)?(t=hv(t,Na),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:$s!==null?{id:ns,overflow:is}:null,retryLane:536870912,hydrationErrors:null},a=E0(t),a.return=n,n.child=a,vi=n,kn=null)):t=null,t===null)throw er(n);return kd(t)?n.lanes=32:n.lanes=536870912,null}return f=r.children,r=r.fallback,u?(ur(),u=n.mode,f=dc({mode:"hidden",children:f},u),r=Br(r,u,a,null),f.return=n,r.return=n,f.sibling=r,n.child=f,r=n.child,r.memoizedState=kh(a),r.childLanes=Wh(t,x,a),n.memoizedState=Xh,kl(null,r)):(lr(n),qh(n,f))}var R=t.memoizedState;if(R!==null){var z=R.dehydrated;if(z!==null)return AM(t,n,f,x,r,z,R,a)}return u?(ur(),u=r.fallback,f=n.mode,R=t.child,z=R.sibling,r=ws(R,{mode:"hidden",children:r.children}),r.subtreeFlags=R.subtreeFlags&1206910976,z!==null?u=ws(z,u):(u=Br(u,f,a,null),u.flags|=2),u.return=n,r.return=n,r.sibling=u,n.child=r,kl(null,r),r=n.child,u=t.child.memoizedState,u===null?u=kh(a):(f=u.cachePool,f!==null?(R=oi._currentValue,f=f.parent!==R?{parent:R,pool:R}:f):f=N0(),u={baseLanes:u.baseLanes|a,cachePool:f}),r.memoizedState=u,r.childLanes=Wh(t,x,a),n.memoizedState=Xh,kl(t.child,r)):(lr(n),a=t.child,t=a.sibling,a=ws(a,{mode:"visible",children:r.children}),a.return=n,a.sibling=null,t!==null&&(x=n.deletions,x===null?(n.deletions=[t],n.flags|=16):x.push(t)),n.child=a,n.memoizedState=null,a)}function qh(t,n){return n=dc({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function dc(t,n){return t=oa(22,t,null,n),t.lanes=0,t}function pc(t,n,a){return Yr(n,t.child,null,a),t=qh(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function AM(t,n,a,r,u,f,x,R){if(a)return n.flags&256?(lr(n),n.flags&=-257,pc(t,n,R)):n.memoizedState!==null?(ur(),n.child=t.child,n.flags|=128,null):(ur(),f=u.fallback,x=n.mode,u=dc({mode:"visible",children:u.children},x),f=Br(f,x,R,null),f.flags|=2,u.return=n,f.return=n,u.sibling=f,n.child=u,Yr(n,t.child,null,R),u=n.child,u.memoizedState=kh(R),u.childLanes=Wh(t,r,R),n.memoizedState=Xh,kl(null,u));if(lr(n),kd(f)){if(r=f.nextSibling&&f.nextSibling.dataset,r)var z=r.dgst;return r=z,r!==""&&(u=Error(s(419)),u.stack="",u.digest=r,Nl({value:u,source:null,stack:null})),pc(t,n,R)}if(ui||Gr(t,n,R,!1),r=(R&t.childLanes)!==0,ui||r){if(or.current!==null)return pc(t,n,R);if(r=Hn,r!==null&&(u=Or(r,R),u!==0&&u!==x.retryLane))throw x.retryLane=u,Ir(t,u),fa(r,t,u),Gh;return Xd(f)||Nc(),pc(t,n,R)}return Xd(f)?(n.flags|=192,n.child=t.child,null):(t=x.treeContext,kn=Oa(f.nextSibling),vi=n,Qe=!0,tr=null,Na=!1,t!==null&&A0(n,t),n=qh(n,u.children),n.flags|=134221824,n)}function Wg(t,n,a){t.lanes|=n;var r=t.alternate;r!==null&&(r.lanes|=n),qu(t.return,n,a)}function qg(t){for(var n=null;t!==null;){var a=t.alternate;a!==null&&ec(a)===null&&(n=t),t=t.sibling}return n}function mc(t,n,a,r,u,f){var x=t.memoizedState;x===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:a,tailMode:u,treeForkCount:f}:(x.isBackwards=n,x.rendering=null,x.renderingStartTime=0,x.last=r,x.tail=a,x.tailMode=u,x.treeForkCount=f)}function Yh(t){var n=t.child;for(t.child=null;n!==null;){var a=n.sibling;n.sibling=t.child,t.child=n,n=a}}function Zh(t,n,a){var r=n.pendingProps,u=r.revealOrder,f=r.tail;r=r.children;var x=wi.current;if(n.flags&128)return Hl(n,x),null;var R=(x&2)!==0;if(R?(x=x&1|2,n.flags|=128):x&=1,Hl(n,x),u==="backwards"&&t!==null?(Yh(t),di(t,n,r,a),Yh(t)):di(t,n,r,a),r=Qe?Ul:0,!R&&t!==null&&(t.flags&128)!==0)t:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Wg(t,a,n);else if(t.tag===19)Wg(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break t;for(;t.sibling===null;){if(t.return===null||t.return===n)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(u){case"backwards":a=qg(n.child),a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null,Yh(n)),mc(n,!0,u,null,f,r);break;case"unstable_legacy-backwards":for(a=null,u=n.child,n.child=null;u!==null;){if(t=u.alternate,t!==null&&ec(t)===null){n.child=u;break}t=u.sibling,u.sibling=a,a=u,u=t}mc(n,!0,a,null,f,r);break;case"together":mc(n,!1,null,null,void 0,r);break;case"independent":n.memoizedState=null;break;default:a=qg(n.child),a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null),mc(n,!1,u,a,f,r)}return n.child}function Yg(t,n,a){var r=n.pendingProps;return nr(n,n.type,r.value),di(t,n,r.children,a),n.child}function Ps(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),dr|=n.lanes,(a&n.childLanes)===0)if(t!==null){if(Gr(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(s(153));if(n.child!==null){for(t=n.child,a=ws(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=ws(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function Kh(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&Yu(t)))}function RM(t,n,a){switch(n.tag){case 3:Y(n,n.stateNode.containerInfo),nr(n,oi,t.memoizedState.cache),Fr();break;case 27:case 5:He(n);break;case 4:Y(n,n.stateNode.containerInfo);break;case 10:nr(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Sh(n),null;break;case 13:var r=n.memoizedState;if(r!==null){if(r.dehydrated!==null)return lr(n),n.flags|=128,null;r=Gr(t,n,a,!1);var u=n.child.childLanes;return r||(a&u)!==0?kg(t,n,a):(lr(n),t=Ps(t,n,a),t!==null?t.sibling:null)}lr(n);break;case 19:if(n.flags&128)return Zh(t,n,a);if(u=(t.flags&128)!==0,r=(a&n.childLanes)!==0,r||(Gr(t,n,a,!1),r=(a&n.childLanes)!==0),u){if(r)return Zh(t,n,a);n.flags|=128}if(u=n.memoizedState,u!==null&&(u.rendering=null,u.tail=null,u.lastEffect=null),Hl(n,wi.current),r)break;return null;case 22:return n.lanes=0,Bg(t,n,a,n.pendingProps);case 24:nr(n,oi,t.memoizedState.cache)}return Ps(t,n,a)}function Zg(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)ui=!0;else{if(!Kh(t,a)&&(n.flags&128)===0)return ui=!1,RM(t,n,a);ui=(t.flags&131072)!==0}else ui=!1,Qe&&(n.flags&1048576)!==0&&T0(n,Ul,n.index);switch(n.lanes=0,n.tag){case 16:t:{var r=n.pendingProps;if(t=Wr(n.elementType),n.type=t,typeof t=="function")nh(t)?(r=Kr(t,r),n.tag=1,n=Vg(null,n,t,r,a)):(n.tag=0,n=Vh(null,n,t,r,a));else{if(t!=null){var u=t.$$typeof;if(u===W){n.tag=11,n=Pg(null,n,t,r,a);break t}else if(u===et){n.tag=14,n=zg(null,n,t,r,a);break t}else if(u===Q){n.tag=10,n.type=t,n=Yg(null,n,a);break t}}throw n=Rt(t)||t,Error(s(306,n,""))}}return n;case 0:return Vh(t,n,n.type,n.pendingProps,a);case 1:return r=n.type,u=Kr(r,n.pendingProps),Vg(t,n,r,u,a);case 3:t:{if(Y(n,n.stateNode.containerInfo),t===null)throw Error(s(387));r=n.pendingProps;var f=n.memoizedState;u=f.element,mh(t,n),Fl(n,r,null,a);var x=n.memoizedState;if(r=x.cache,nr(n,oi,r),r!==f.cache&&uh(n,[oi],a,!0),Bl(),r=x.element,f.isDehydrated)if(f={element:r,isDehydrated:!1,cache:x.cache},n.updateQueue.baseState=f,n.memoizedState=f,n.flags&256){n=Xg(t,n,r,a);break t}else if(r!==u){u=wa(Error(s(424)),n),Nl(u),n=Xg(t,n,r,a);break t}else for(t=n.stateNode.containerInfo,t.nodeType===9?t=t.body:t=t.nodeName==="HTML"?t.ownerDocument.body:t,kn=Oa(t.firstChild),vi=n,Qe=!0,tr=null,Na=!0,a=B0(n,null,r,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling;else{if(Fr(),r===u){n=Ps(t,n,a);break t}di(t,n,r,a)}n=n.child}return n;case 26:return wo(t,n),t===null?(a=xv(n.type,null,n.pendingProps,null))?n.memoizedState=a:Qe||(n.stateNode=j_(n.type,n.pendingProps,ln.current,n)):n.memoizedState=xv(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return He(n),t===null&&Qe&&(r=n.stateNode=mv(n.type,n.pendingProps,ln.current),vi=n,Na=!0,u=kn,_r(n.type)?(Wd=u,kn=Oa(r.firstChild)):kn=u),di(t,n,n.pendingProps.children,a),wo(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&Qe&&((u=r=kn)&&(r=My(r,n.type,n.pendingProps,Na),r!==null?(n.stateNode=r,vi=n,kn=Oa(r.firstChild),Na=!1,u=!0):u=!1),u||er(n)),He(n),u=n.type,f=n.pendingProps,x=t!==null?t.memoizedProps:null,r=f.children,zd(u,f)?r=null:x!==null&&zd(u,x)&&(n.flags|=32),n.memoizedState!==null&&(u=Eh(t,n,gM,null,null,a),Yo._currentValue=u),wo(t,n),di(t,n,r,a),n.child;case 6:return t===null&&Qe&&((t=a=kn)&&(a=yy(a,n.pendingProps,Na),a!==null?(n.stateNode=a,vi=n,kn=null,t=!0):t=!1),t||er(n)),null;case 13:return kg(t,n,a);case 4:return Y(n,n.stateNode.containerInfo),r=n.pendingProps,t===null?n.child=Yr(n,null,r,a):di(t,n,r,a),n.child;case 11:return Pg(t,n,n.type,n.pendingProps,a);case 7:return r=n.pendingProps,wo(t,n),di(t,n,r,a),n.child;case 8:return di(t,n,n.pendingProps.children,a),n.child;case 12:return di(t,n,n.pendingProps.children,a),n.child;case 10:return Yg(t,n,a);case 9:return u=n.type._context,r=n.pendingProps.children,Vr(n),u=Ri(u),r=r(u),n.flags|=1,di(t,n,r,a),n.child;case 14:return zg(t,n,n.type,n.pendingProps,a);case 15:return Ig(t,n,n.type,n.pendingProps,a);case 19:return Zh(t,n,a);case 31:return TM(t,n,a);case 22:return Bg(t,n,a,n.pendingProps);case 24:return Vr(n),r=Ri(oi),t===null?(u=hh(),u===null&&(u=Hn,f=ch(),u.pooledCache=f,f.refCount++,f!==null&&(u.pooledCacheLanes|=a),u=f),n.memoizedState={parent:r,cache:u},ph(n),nr(n,oi,u)):((t.lanes&a)!==0&&(mh(t,n),Fl(n,null,null,a),Bl()),u=t.memoizedState,f=n.memoizedState,u.parent!==r?(u={parent:r,cache:r},n.memoizedState=u,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=u),nr(n,oi,r)):(r=f.cache,nr(n,oi,r),r!==u.cache&&uh(n,[oi],a,!0))),di(t,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=n.pendingProps,r.name!=null&&r.name!=="auto"?n.flags|=t===null?18882560:18874368:Qe&&ku(n),t!==null&&t.memoizedProps.name!==r.name?n.flags|=4194816:wo(t,n),di(t,n,r.children,a),n.child;case 29:throw n.pendingProps}throw Error(s(156,n.tag))}function zs(t){t.flags|=4}function Qh(t,n,a,r,u){var f;if((f=(t.mode&32)!==0)&&(f=a===null?Ev(n,r):Ev(n,r)&&(r.src!==a.src||r.srcSet!==a.srcSet)),f){if(t.flags|=16777216,(u&335544128)===u)if(t.stateNode.complete)t.flags|=8192;else if(w_())t.flags|=8192;else throw qr=Ju,dh}else t.flags&=-16777217}function Kg(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!bv(n))if(w_())t.flags|=8192;else throw qr=Ju,dh}function gc(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?Nr():536870912,t.lanes|=n,Oo|=n)}function Wl(t,n){if(!Qe)switch(t.tailMode){case"visible":break;case"collapsed":for(var a=t.tail,r=null;a!==null;)a.alternate!==null&&(r=a),a=a.sibling;r===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:r.sibling=null;break;default:for(n=t.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null}}function Wn(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,r=0;if(n)for(var u=t.child;u!==null;)a|=u.lanes|u.childLanes,r|=u.subtreeFlags&1206910976,r|=u.flags&1206910976,u.return=t,u=u.sibling;else for(u=t.child;u!==null;)a|=u.lanes|u.childLanes,r|=u.subtreeFlags,r|=u.flags,u.return=t,u=u.sibling;return t.subtreeFlags|=r,t.childLanes=a,n}function CM(t,n,a){var r=n.pendingProps;switch(sh(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Wn(n),null;case 1:return Wn(n),null;case 3:return a=n.stateNode,r=null,t!==null&&(r=t.memoizedState.cache),n.memoizedState.cache!==r&&(n.flags|=2048),Ns(oi),vn(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(yo(n)?zs(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,oh())),Wn(n),null;case 26:var u=n.type,f=n.memoizedState;return t===null?(zs(n),f!==null?(Wn(n),Kg(n,f)):(Wn(n),Qh(n,u,null,r,a))):f?f!==t.memoizedState?(zs(n),Wn(n),Kg(n,f)):(Wn(n),n.flags&=-16777217):(t=t.memoizedProps,t!==r&&zs(n),Wn(n),Qh(n,u,t,r,a)),null;case 27:if(O(n),a=ln.current,u=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&zs(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return Wn(n),n.subtreeFlags&=-33554433,null}t=en.current,yo(n)?R0(n):(t=mv(u,r,a),n.stateNode=t,zs(n))}return Wn(n),n.subtreeFlags&=-33554433,null;case 5:if(O(n),u=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&zs(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return Wn(n),n.subtreeFlags&=-33554433,null}if(f=en.current,yo(n))R0(n);else{var x=nu(ln.current);switch(f){case 1:f=x.createElementNS("http://www.w3.org/2000/svg",u);break;case 2:f=x.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;default:switch(u){case"svg":f=x.createElementNS("http://www.w3.org/2000/svg",u);break;case"math":f=x.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;case"script":f=x.createElement("div"),f.innerHTML="<script><\/script>",f=f.removeChild(f.firstChild);break;case"select":f=typeof r.is=="string"?x.createElement("select",{is:r.is}):x.createElement("select"),r.multiple?f.multiple=!0:r.size&&(f.size=r.size);break;default:f=typeof r.is=="string"?x.createElement(u,{is:r.is}):x.createElement(u)}}f[A]=n,f[H]=r;t:for(x=n.child;x!==null;){if(x.tag===5||x.tag===6)f.appendChild(x.stateNode);else if(x.tag!==4&&x.tag!==27&&x.child!==null){x.child.return=x,x=x.child;continue}if(x===n)break t;for(;x.sibling===null;){if(x.return===null||x.return===n)break t;x=x.return}x.sibling.return=x.return,x=x.sibling}n.stateNode=f;t:switch(Ui(f,u,r),u){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break t;case"img":r=!0;break t;default:r=!1}r&&zs(n)}}return Wn(n),n.subtreeFlags&=-33554433,Qh(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==r&&zs(n);else{if(typeof r!="string"&&n.stateNode===null)throw Error(s(166));if(t=ln.current,yo(n)){if(t=n.stateNode,a=n.memoizedProps,r=null,u=vi,u!==null)switch(u.tag){case 27:case 5:r=u.memoizedProps}t[A]=n,t=!!(t.nodeValue===a||r!==null&&r.suppressHydrationWarning===!0||Z_(t.nodeValue,a)),t||er(n,!0)}else t=nu(t).createTextNode(r),t[A]=n,n.stateNode=t}return Wn(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(r=yo(n),a!==null){if(t===null){if(!r)throw Error(s(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(557));t[A]=n}else Fr(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Wn(n),t=!1}else a=oh(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(xa(n),n):(xa(n),null);if((n.flags&128)!==0)throw Error(s(558))}return Wn(n),null;case 13:if(r=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(u=yo(n),r!==null&&r.dehydrated!==null){if(t===null){if(!u)throw Error(s(318));if(u=n.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(s(317));u[A]=n}else Fr(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Wn(n),u=!1}else u=oh(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=u),u=!0;if(!u)return n.flags&256?(xa(n),n):(xa(n),null)}return xa(n),(n.flags&128)!==0?(n.lanes=a,n):(a=r!==null,t=t!==null&&t.memoizedState!==null,a&&(r=n.child,u=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(u=r.alternate.memoizedState.cachePool.pool),f=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(f=r.memoizedState.cachePool.pool),f!==u&&(r.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),gc(n,n.updateQueue),Wn(n),null);case 4:return vn(),t===null&&Ud(n.stateNode.containerInfo),n.flags|=67108864,Wn(n),null;case 10:return Ns(n.type),Wn(n),null;case 19:if(Mh(n),r=n.memoizedState,r===null)return Wn(n),null;if(u=(n.flags&128)!==0,f=r.rendering,f===null)if(u)Wl(r,!1);else{if(ei!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(f=ec(t),f!==null){for(n.flags|=128,Wl(r,!1),t=f.updateQueue,n.updateQueue=t,gc(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)y0(a,t),a=a.sibling;return Hl(n,wi.current&1|2),Qe&&Ds(n,r.treeForkCount),n.child}t=t.sibling}r.tail!==null&&Kt()>Cc&&(n.flags|=128,u=!0,Wl(r,!1),n.lanes=4194304)}else{if(!u)if(t=ec(f),t!==null){if(n.flags|=128,u=!0,t=t.updateQueue,n.updateQueue=t,gc(n,t),Wl(r,!0),r.tail===null&&r.tailMode!=="collapsed"&&r.tailMode!=="visible"&&!f.alternate&&!Qe)return Wn(n),null}else 2*Kt()-r.renderingStartTime>Cc&&a!==536870912&&(n.flags|=128,u=!0,Wl(r,!1),n.lanes=4194304);r.isBackwards?(f.sibling=n.child,n.child=f):(t=r.last,t!==null?t.sibling=f:n.child=f,r.last=f)}if(r.tail!==null){t=r.tail;t:{for(a=t;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return r.rendering=t,r.tail=t.sibling,r.renderingStartTime=Kt(),t.sibling=null,f=wi.current,f=u?f&1|2:f&1,r.tailMode==="visible"||r.tailMode==="collapsed"||!a||Qe?Hl(n,f):(a=f,me(Ci,n),me(wi,a),Bi===null&&(Bi=n)),Qe&&Ds(n,r.treeForkCount),t}return Wn(n),null;case 22:case 23:return xa(n),xh(),r=n.memoizedState!==null,t!==null?t.memoizedState!==null!==r&&(n.flags|=8192):r&&(n.flags|=8192),r?(a&536870912)!==0&&(n.flags&128)===0&&(Wn(n),n.subtreeFlags&6&&(n.flags|=8192)):Wn(n),a=n.updateQueue,a!==null&&gc(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),r=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(r=n.memoizedState.cachePool.pool),r!==a&&(n.flags|=2048),t!==null&&fe(kr),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),Ns(oi),Wn(n),null;case 25:return null;case 30:return n.flags|=33554432,Wn(n),null}throw Error(s(156,n.tag))}function wM(t,n){switch(sh(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return Ns(oi),vn(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return O(n),null;case 31:if(n.memoizedState!==null){if(xa(n),n.alternate===null)throw Error(s(340));Fr()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(xa(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(s(340));Fr()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return Mh(n),t=n.flags,t&65536?(n.flags=t&-65537|128,t=n.memoizedState,t!==null&&(t.rendering=null,t.tail=null),n.flags|=4,n):null;case 4:return vn(),null;case 10:return Ns(n.type),null;case 22:case 23:return xa(n),xh(),t!==null&&fe(kr),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return Ns(oi),null;case 25:return null;default:return null}}function Qg(t,n){switch(sh(n),n.tag){case 3:Ns(oi),vn();break;case 26:case 27:case 5:O(n);break;case 4:vn();break;case 31:n.memoizedState!==null&&xa(n);break;case 13:xa(n);break;case 19:Mh(n);break;case 10:Ns(n.type);break;case 22:case 23:xa(n),xh(),t!==null&&fe(kr);break;case 24:Ns(oi)}}function ql(t,n){try{var a=n.updateQueue,r=a!==null?a.lastEffect:null;if(r!==null){var u=r.next;a=u;do{if((a.tag&t)===t){r=void 0;var f=a.create,x=a.inst;r=f(),x.destroy=r}a=a.next}while(a!==u)}}catch(R){zn(n,n.return,R)}}function cr(t,n,a){try{var r=n.updateQueue,u=r!==null?r.lastEffect:null;if(u!==null){var f=u.next;r=f;do{if((r.tag&t)===t){var x=r.inst,R=x.destroy;if(R!==void 0){x.destroy=void 0,u=n;var z=a,$=R;try{$()}catch(ht){zn(u,z,ht)}}}r=r.next}while(r!==f)}}catch(ht){zn(n,n.return,ht)}}function Jg(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{H0(n,a)}catch(r){zn(t,t.return,r)}}}function jg(t,n,a){a.props=Kr(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(r){zn(t,n,r)}}function as(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var r=t.stateNode;break;case 30:var u=t.stateNode,f=Rs(t.memoizedProps,u);(u.ref===null||u.ref.name!==f)&&(u.ref=sv(f)),r=u.ref;break;case 7:if(t.stateNode===null){var x=new ba(t);m(t.child,!1,xy,x,void 0,void 0),t.stateNode=x}r=t.stateNode;break;default:r=t.stateNode}typeof a=="function"?t.refCleanup=a(r):a.current=r}}catch(R){zn(t,n,R)}}function Di(t,n){var a=t.ref,r=t.refCleanup;if(a!==null)if(typeof r=="function")try{r()}catch(u){zn(t,n,u)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(u){zn(t,n,u)}else a.current=null}function _c(t,n){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&n!==null)for(var a=0;a<n.length;a++)fv(t.stateNode,n[a])}function $g(t){for(var n=t.return;n!==null&&(jh(n)&&fv(t.stateNode,n.stateNode),!Jh(n));)n=n.return}function Yl(t){for(var n=t.return;n!==null&&(jh(n)&&Sy(t.stateNode,n.stateNode),!Jh(n));)n=n.return}function Jh(t){return t.tag===5||t.tag===3||t.tag===27}function jh(t){return t&&t.tag===7&&t.stateNode!==null}function $h(t){var n=t.type,a=t.memoizedProps,r=t.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&r.focus();break t;case"img":a.src?r.src=a.src:a.srcSet&&(r.srcset=a.srcSet)}}catch(u){zn(t,t.return,u)}}function td(t,n,a){try{var r=t.stateNode;ey(r,t.type,a,n),r[H]=n}catch(u){zn(t,t.return,u)}}function t_(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&_r(t.type)||t.tag===4}function ed(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||t_(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&_r(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function nd(t,n,a,r){var u=t.tag;if(u===5||u===6)u=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(u,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(u),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=ce)),_c(t,r),Oe=!0;else if(u!==4&&(u===27&&(_c(t,r),r=null,_r(t.type)&&(a=t.stateNode,n=null)),t=t.child,t!==null))for(nd(t,n,a,r),t=t.sibling;t!==null;)nd(t,n,a,r),t=t.sibling}function vc(t,n,a,r){var u=t.tag;if(u===5||u===6)u=t.stateNode,n?a.insertBefore(u,n):a.appendChild(u),_c(t,r),Oe=!0;else if(u!==4&&(u===27&&(_c(t,r),r=null,_r(t.type)&&(a=t.stateNode)),t=t.child,t!==null))for(vc(t,n,a,r),t=t.sibling;t!==null;)vc(t,n,a,r),t=t.sibling}function e_(t){var n=t.stateNode,a=t.memoizedProps;try{for(var r=t.type,u=n.attributes;u.length;)n.removeAttributeNode(u[0]);Ui(n,r,a),n[A]=t,n[H]=a}catch(f){zn(t,t.return,f)}}var xc=!1,Sa=null;function n_(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(xc=!0)}var ss=null;function i_(){var t=ss;return ss=null,t}var la=0;function Do(t,n,a,r,u){return la=0,a_(t.child,n,a,r,u)}function a_(t,n,a,r,u){for(var f=!1;t!==null;){if(t.tag===5){var x=t.stateNode;if(r!==null){var R=Fd(x);r.push(R),R.view&&(f=!0)}else f||Fd(x).view&&(f=!0);xc=!0,iv(x,la===0?n:n+"_"+la,a),la++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&u||a_(t.child,n,a,r,u)&&(f=!0));t=t.sibling}return f}function rs(t,n){for(;t!==null;)t.tag===5?av(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n||rs(t.child,n)),t=t.sibling}function Sc(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(Sc(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var n=t.memoizedProps;if(n.name==null||n.name==="auto")throw Error(s(544));var a=n.name;n=Cs(n.default,n.share),n!=="none"&&(Do(t,a,n,null,!1)||rs(t.child,!1))}t=t.sibling}}function id(t,n){if(t.tag===30){var a=t.stateNode,r=t.memoizedProps,u=Rs(r,a),f=Cs(r.default,a.paired?r.share:r.enter);f!=="none"?Do(t,u,f,null,!1)?(Sc(t),a.paired||n||Bo(t,r.onEnter)):rs(t.child,!1):Sc(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)id(t,n),t=t.sibling;else Sc(t)}function ad(t){if(Sa!==null&&Sa.size!==0){var n=Sa;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var a=t.memoizedProps,r=a.name;if(r!=null&&r!=="auto"){var u=n.get(r);if(u!==void 0){var f=Cs(a.default,a.share);if(f!=="none"&&(Do(t,r,f,null,!1)?(f=t.stateNode,u.paired=f,f.paired=u,Bo(t,a.onShare)):rs(t.child,!1)),n.delete(r),n.size===0)break}}}ad(t)}t=t.sibling}}}function sd(t){if(t.tag===30){var n=t.memoizedProps,a=Rs(n,t.stateNode),r=Sa!==null?Sa.get(a):void 0,u=Cs(n.default,r!==void 0?n.share:n.exit);u!=="none"&&(Do(t,a,u,null,!1)?r!==void 0?(u=t.stateNode,r.paired=u,u.paired=r,Sa.delete(a),Bo(t,n.onShare)):Bo(t,n.onExit):rs(t.child,!1)),Sa!==null&&ad(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)sd(t),t=t.sibling;else Sa!==null&&ad(t)}function s_(t){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,a=Rs(n,t.stateNode);n=Cs(n.default,n.update),t.flags&=-5,n!=="none"&&Do(t,a,n,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&s_(t);t=t.sibling}}function rd(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.stateNode;n.paired!==null&&(n.paired=null,rs(t.child,!1))}rd(t)}t=t.sibling}}function Mc(t){if(t.tag===30)t.stateNode.paired=null,rs(t.child,!1),rd(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Mc(t),t=t.sibling;else rd(t)}function r_(t){for(t=t.child;t!==null;)t.tag===30?rs(t.child,!1):(t.subtreeFlags&33554432)!==0&&r_(t),t=t.sibling}function od(t,n,a,r,u,f,x){for(var R=!1;n!==null;){if(n.tag===5){var z=n.stateNode;if(f!==null&&la<f.length){var $=f[la],ht=Fd(z);($.view||ht.view)&&(R=!0);var Tt;if(Tt=(t.flags&4)===0)if(ht.clip)Tt=!0;else{Tt=$.rect;var J=ht.rect;Tt=Tt.y!==J.y||Tt.x!==J.x||Tt.height!==J.height||Tt.width!==J.width}Tt&&(t.flags|=4),ht.abs?ht=!$.abs:($=$.rect,ht=ht.rect,ht=$.height!==ht.height||$.width!==ht.width),ht&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&iv(z,la===0?a:a+"_"+la,u),R&&(t.flags&4)!==0||(ss===null&&(ss=[]),ss.push(z,la===0?r:r+"_"+la,n.memoizedProps)),la++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&x?t.flags|=n.flags&32:od(t,n.child,a,r,u,f,x)&&(R=!0));n=n.sibling}return R}function o_(t,n){for(t=t.child;t!==null;){if(t.tag===30){var a=t.memoizedProps,r=t.stateNode,u=Rs(a,r),f=Cs(a.default,a.update),x;x=t.memoizedState,t.memoizedState=null,r=t;var R=t.child;la=0,u=od(r,R,u,u,f,x,!1),(t.flags&4)!==0&&u&&Bo(t,a.onUpdate)}else(t.subtreeFlags&33554432)!==0&&o_(t);t=t.sibling}}var xi=!1,wn=!1,os=!1,ld=!1,l_=typeof WeakSet=="function"?WeakSet:Set,Si=null,ls=!1,Zl=!1,yc=!1,ud=!1;function DM(t,n,a){if(t=t.containerInfo,Od=Zo,t=h0(t),Kf(t)){if("selectionStart"in t)var r={start:t.selectionStart,end:t.selectionEnd};else t:{r=(r=t.ownerDocument)&&r.defaultView||window;var u=r.getSelection&&r.getSelection();if(u&&u.rangeCount!==0){r=u.anchorNode;var f=u.anchorOffset,x=u.focusNode;u=u.focusOffset;try{r.nodeType,x.nodeType}catch{r=null;break t}var R=0,z=-1,$=-1,ht=0,Tt=0,J=t,ut=null;e:for(;;){for(var Vt;J!==r||f!==0&&J.nodeType!==3||(z=R+f),J!==x||u!==0&&J.nodeType!==3||($=R+u),J.nodeType===3&&(R+=J.nodeValue.length),(Vt=J.firstChild)!==null;)ut=J,J=Vt;for(;;){if(J===t)break e;if(ut===r&&++ht===f&&(z=R),ut===x&&++Tt===u&&($=R),(Vt=J.nextSibling)!==null)break;J=ut,ut=J.parentNode}J=Vt}r=z===-1||$===-1?null:{start:z,end:$}}else r=null}r=r||{start:0,end:0}}else r=null;for(Pd={focusedElem:t,selectionRange:r},Zo=!1,a=(a&335544064)===a,Si=n,n=a?9270:1024;Si!==null;){if(t=Si,a&&(r=t.deletions,r!==null))for(f=0;f<r.length;f++)a&&sd(r[f]);if(t.alternate===null&&(t.flags&2)!==0)a&&n_(t),Ec(a);else{if(t.tag===22){if(r=t.alternate,t.memoizedState!==null){r!==null&&r.memoizedState===null&&a&&sd(r),Ec(a);continue}else if(r!==null&&r.memoizedState!==null){a&&n_(t),Ec(a);continue}}r=t.child,(t.subtreeFlags&n)!==0&&r!==null?(r.return=t,Si=r):(a&&s_(t),Ec(a))}}Sa=null}function Ec(t){for(;Si!==null;){var n=Si,a=t,r=n.alternate,u=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((u&1024)!==0&&r!==null){a=void 0,u=r.memoizedProps,r=r.memoizedState;var f=n.stateNode;try{var x=Kr(n.type,u);a=f.getSnapshotBeforeUpdate(x,r),f.__reactInternalSnapshotBeforeUpdate=a}catch(R){zn(n,n.return,R)}}break;case 3:if((u&1024)!==0){if(r=n.stateNode.containerInfo,a=r.nodeType,a===9)Vd(r);else if(a===1)switch(r.nodeName){case"HEAD":case"HTML":case"BODY":Vd(r);break;default:r.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&r!==null&&(a=Rs(r.memoizedProps,r.stateNode),u=n.memoizedProps,u=Cs(u.default,u.update),u!=="none"&&Do(r,a,u,r.memoizedState=[],!0));break;default:if((u&1024)!==0)throw Error(s(163))}if(r=n.sibling,r!==null){r.return=n.return,Si=r;break}Si=n.return}}function u_(t,n,a){var r=a.flags;switch(a.tag){case 0:case 11:case 15:us(t,a),r&4&&ql(5,a);break;case 1:if(us(t,a),r&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(x){zn(a,a.return,x)}else{var u=Kr(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(u,n,t.__reactInternalSnapshotBeforeUpdate)}catch(x){zn(a,a.return,x)}}r&64&&Jg(a),r&512&&as(a,a.return);break;case 3:if(us(t,a),r&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{H0(t,n)}catch(x){zn(a,a.return,x)}}break;case 27:n===null&&r&4&&e_(a);case 26:case 5:us(t,a),n===null&&r&4&&$h(a),r&512&&as(a,a.return);break;case 12:us(t,a);break;case 31:us(t,a),r&4&&d_(t,a);break;case 13:us(t,a),r&4&&p_(t,a),r&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=VM.bind(null,a),Ey(t,a))));break;case 22:if(r=a.memoizedState!==null||xi,!r){var f=n!==null&&n.memoizedState!==null||wn;n=xi,u=wn,xi=r,(wn=f)&&!u?(r=2,(a.subtreeFlags&8772)!==0&&(r|=1),Xa(t,a,r)):us(t,a),xi=n,wn=u}break;case 30:us(t,a),r&512&&as(a,a.return);break;case 7:r&512&&as(a,a.return);default:us(t,a)}}function cd(t,n){for(t=t.child;t!==null;)c_(t,n),t=t.sibling}function c_(t,n){switch(t.tag){case 5:case 26:try{var a=t.stateNode;if(n){var r=a.style;typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none"}else{var u=t.stateNode,f=t.memoizedProps.style,x=f!=null&&f.hasOwnProperty("display")?f.display:null;u.style.display=x==null||typeof x=="boolean"?"":(""+x).trim()}}catch(z){zn(t,t.return,z)}fd(t,n);break;case 6:try{t.stateNode.nodeValue=n?"":t.memoizedProps,Oe=!0}catch(z){zn(t,t.return,z)}break;case 18:try{var R=t.stateNode;n?nv(R,!0):nv(t.stateNode,!1)}catch(z){zn(t,t.return,z)}break;case 22:case 23:t.memoizedState===null&&cd(t,n);break;default:cd(t,n)}}function fd(t,n){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var a=t,r=n;switch(a.tag){case 4:c_(a,r);break t;case 22:a.memoizedState===null&&fd(a,r);break t;default:fd(a,r)}}t=t.sibling}}function f_(t){var n=t.alternate;n!==null&&(t.alternate=null,f_(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&ne(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var Kn=null,ua=!1;function Ga(t,n,a){for(a=a.child;a!==null;)h_(t,n,a),a=a.sibling}function h_(t,n,a){if(Wt&&typeof Wt.onCommitFiberUnmount=="function")try{Wt.onCommitFiberUnmount(oe,a)}catch{}switch(a.tag){case 26:wn||Di(a,n),Ga(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!wn&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:wn||Di(a,n),Yl(a);var r=Kn,u=ua;_r(a.type)&&(Kn=a.stateNode,ua=!1),Ga(t,n,a),gv(a.stateNode,a.type,a.memoizedProps),Kn=r,ua=u;break;case 5:wn||Di(a,n),Yl(a);case 6:if(a.tag===6&&Yl(a),r=Kn,u=ua,Kn=null,Ga(t,n,a),Kn=r,ua=u,Kn!==null)if(ua)try{(Kn.nodeType===9?Kn.body:Kn.nodeName==="HTML"?Kn.ownerDocument.body:Kn).removeChild(a.stateNode),Oe=!0}catch(f){zn(a,n,f)}else try{Kn.removeChild(a.stateNode),Oe=!0}catch(f){zn(a,n,f)}break;case 18:Kn!==null&&(ua?(t=Kn,ev(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),Ko(t)):ev(Kn,a.stateNode));break;case 4:r=Kn,u=ua,Kn=a.stateNode.containerInfo,ua=!0,Ga(t,n,a),Kn=r,ua=u;break;case 0:case 11:case 14:case 15:cr(2,a,n),wn||cr(4,a,n),Ga(t,n,a);break;case 1:wn||(Di(a,n),r=a.stateNode,typeof r.componentWillUnmount=="function"&&jg(a,n,r)),Ga(t,n,a);break;case 21:Ga(t,n,a);break;case 22:wn=(r=wn)||a.memoizedState!==null,Ga(t,n,a),wn=r;break;case 30:Di(a,n),Ga(t,n,a);break;case 7:wn||Di(a,n),Ga(t,n,a);break;default:Ga(t,n,a)}}function d_(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Ko(t)}catch(a){zn(n,n.return,a)}}}function p_(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Ko(t)}catch(a){zn(n,n.return,a)}}function UM(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new l_),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new l_),n;default:throw Error(s(435,t.tag))}}function bc(t,n){var a=UM(t);n.forEach(function(r){if(!a.has(r)){a.add(r);var u=XM.bind(null,t,r);r.then(u,u)}})}function ji(t,n,a){var r=n.deletions;if(r!==null)for(var u=0;u<r.length;u++){var f=r[u],x=t,R=n,z=R;t:for(;z!==null;){switch(z.tag){case 27:if(_r(z.type)){Kn=z.stateNode,ua=!1;break t}break;case 5:Kn=z.stateNode,ua=!1;break t;case 3:case 4:Kn=z.stateNode.containerInfo,ua=!0;break t}z=z.return}if(Kn===null)throw Error(s(160));h_(x,R,f),Kn=null,ua=!1,x=f.alternate,x!==null&&(x.return=null),f.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)m_(n,t,a),n=n.sibling}var Va=null;function m_(t,n,a){var r=t.alternate,u=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(u&4&&(r=t.updateQueue,r=r!==null?r.events:null,r!==null))for(var f=0;f<r.length;f++){var x=r[f];x.ref.impl=x.nextImpl}ji(n,t,a),$i(t),u&4&&(cr(3,t,t.return),ql(3,t),cr(5,t,t.return));break;case 1:ji(n,t,a),$i(t),u&512&&(wn||r===null||Di(r,r.return)),u&64&&xi&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(f=Va,ji(n,t,a),$i(t),u&512&&(wn||r===null||Di(r,r.return)),u&4)if(u=r!==null?r.memoizedState:null,a=t.memoizedState,r===null)if(a===null)if(t.stateNode===null)if(xi)t.stateNode=j_(t.type,t.memoizedProps,n.containerInfo,t);else{t:{n=t.type,a=t.memoizedProps,u=f.ownerDocument||f;e:switch(n){case"title":r=u.getElementsByTagName("title")[0],(!r||r[It]||r[A]||r.namespaceURI==="http://www.w3.org/2000/svg"||r.hasAttribute("itemprop"))&&(r=u.createElement(n),u.head.insertBefore(r,u.querySelector("head > title"))),Ui(r,n,a),r[A]=t,ve(r),n=r;break t;case"link":if(f=yv("link","href",u).get(n+(a.href||""))){for(x=0;x<f.length;x++)if(r=f[x],r.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&r.getAttribute("rel")===(a.rel==null?null:a.rel)&&r.getAttribute("title")===(a.title==null?null:a.title)&&r.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){f.splice(x,1);break e}}r=u.createElement(n),Ui(r,n,a),u.head.appendChild(r);break;case"meta":if(f=yv("meta","content",u).get(n+(a.content||""))){for(x=0;x<f.length;x++)if(r=f[x],r.getAttribute("content")===(a.content==null?null:""+a.content)&&r.getAttribute("name")===(a.name==null?null:a.name)&&r.getAttribute("property")===(a.property==null?null:a.property)&&r.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&r.getAttribute("charset")===(a.charSet==null?null:a.charSet)){f.splice(x,1);break e}}r=u.createElement(n),Ui(r,n,a),u.head.appendChild(r);break;default:throw Error(s(468,n))}r[A]=t,ve(r),n=r}t.stateNode=n}else xi||Kd(f,t.type,t.stateNode);else t.stateNode=Mv(f,a,t.memoizedProps);else u!==a?(u===null?(n=r.stateNode,n===null||wn||n.parentNode.removeChild(n)):u.count--,a===null?xi||Kd(f,t.type,t.stateNode):Mv(f,a,t.memoizedProps)):a===null&&t.stateNode!==null&&td(t,t.memoizedProps,r.memoizedProps);break;case 27:ji(n,t,a),$i(t),u&512&&(wn||r===null||Di(r,r.return)),r!==null&&u&4&&td(t,t.memoizedProps,r.memoizedProps);break;case 5:if(f=os,os=!1,ji(n,t,a),os=f,$i(t),u&512&&(wn||r===null||Di(r,r.return)),t.flags&32){n=t.stateNode;try{As(n,""),Oe=!0}catch(ht){zn(t,t.return,ht)}}u&4&&t.stateNode!=null&&(n=t.memoizedProps,td(t,n,r!==null?r.memoizedProps:n)),u&1024&&(ld=!0);break;case 6:if(ji(n,t,a),$i(t),u&4){if(t.stateNode===null)throw Error(s(162));n=t.memoizedProps,a=t.stateNode;try{a.nodeValue=n,Oe=!0}catch(ht){zn(t,t.return,ht)}}break;case 3:if(Oe=!1,Fc=null,f=Va,Va=iu(n.containerInfo),ji(n,t,a),Va=f,$i(t),u&4&&r!==null&&r.memoizedState.isDehydrated)try{Ko(n.containerInfo)}catch(ht){zn(t,t.return,ht)}ld&&(ld=!1,g_(t)),Oe=!1;break;case 4:u=os,os=xi,r=cn(),f=Va,Va=iu(t.stateNode.containerInfo),ji(n,t,a),$i(t),Va=f,Oe&&Zl&&(yc=!0),Oe=r,os=u;break;case 12:ji(n,t,a),$i(t);break;case 31:ji(n,t,a),$i(t),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,bc(t,n)));break;case 13:ji(n,t,a),$i(t),t.child.flags&8192&&t.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(Rc=Kt()),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,bc(t,n)));break;case 22:f=t.memoizedState!==null,x=r!==null&&r.memoizedState!==null;var R=xi,z=wn,$=os;xi=R||f,os=$||f,wn=z||x,ji(n,t,a),wn=z,os=$,xi=R,$i(t),u&8192&&(n=t.stateNode,n._visibility=f?n._visibility&-2:n._visibility|1,!f||r===null||x||xi||wn||(n=x||wn,a=xi,r=wn,xi=f||xi,wn=n,fr(t,2),xi=a,wn=r),!f&&os||cd(t,f)),u&4&&(n=t.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,bc(t,a))));break;case 19:ji(n,t,a),$i(t),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,bc(t,n)));break;case 30:u&512&&(wn||r===null||Di(r,r.return)),u=cn(),f=Zl,x=(a&335544064)===a,R=t.memoizedProps,Zl=x&&Cs(R.default,R.update)!=="none",ji(n,t,a),$i(t),x&&r!==null&&Oe&&(t.flags|=4),Zl=f,Oe=u;break;case 21:break;case 7:u&512&&(wn||r===null||Di(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=t);default:ji(n,t,a),$i(t)}}function $i(t){var n=t.flags;if(n&2){try{for(var a,r=t.return;r!==null;){if(t_(r)){a=r;break}r=r.return}r=null;for(var u=t.return;u!==null;){if(jh(u)){var f=u.stateNode;r===null?r=[f]:r.push(f)}if(Jh(u))break;u=u.return}var x=r;if(a==null)throw Error(s(160));switch(a.tag){case 27:var R=a.stateNode,z=ed(t);vc(t,z,R,x);break;case 5:var $=a.stateNode;a.flags&32&&(As($,""),a.flags&=-33);var ht=ed(t);vc(t,ht,$,x);break;case 3:case 4:var Tt=a.stateNode.containerInfo,J=ed(t);nd(t,J,Tt,x);break;default:throw Error(s(161))}}catch(ut){zn(t,t.return,ut)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function g_(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;g_(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,Zo=!0,n.reset(),Zo=!1),t=t.sibling}}function Uo(t,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)__(n,t),n=n.sibling;else o_(n)}function __(t,n){var a=t.alternate;if(a===null)id(t,!1);else switch(t.tag){case 3:if(ud=ls=!1,i_(),Uo(n,t),!ls&&!yc){if(t=ss,t!==null)for(var r=0;r<t.length;r+=3){a=t[r];var u=t[r+1];av(a,t[r+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+u+")"})}t=n.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),ud=!0}ss=null;break;case 5:Uo(n,t);break;case 4:r=ls,ls=!1,Uo(n,t),ls&&(yc=!0),ls=r;break;case 22:t.memoizedState===null&&(a.memoizedState!==null?id(t,!1):Uo(n,t));break;case 30:r=ls,u=i_(),ls=!1,Uo(n,t),ls&&(t.flags|=4);var f=t.memoizedProps,x=t.stateNode;n=Rs(f,x),x=Rs(a.memoizedProps,x);var R=Cs(f.default,f.update);R==="none"?n=!1:(f=a.memoizedState,a.memoizedState=null,a=t.child,la=0,n=od(t,a,n,x,R,f,!0),la!==(f===null?0:f.length)&&(t.flags|=32)),(t.flags&4)!==0&&n?(Bo(t,t.memoizedProps.onUpdate),ss=u):u!==null&&(u.push.apply(u,ss),ss=u),ls=(t.flags&32)!==0?!0:r;break;default:Uo(n,t)}}function us(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)u_(t,n.alternate,n),n=n.sibling}function fr(t,n){for(t=t.child;t!==null;){var a=t,r=n;switch(a.tag){case 0:case 11:case 14:case 15:cr(4,a,a.return),fr(a,r);break;case 1:Di(a,a.return);var u=a.stateNode;typeof u.componentWillUnmount=="function"&&jg(a,a.return,u),fr(a,r);break;case 27:(r&2)!==0&&gv(a.stateNode,a.type,a.memoizedProps);case 5:Di(a,a.return),a.tag!==5&&a.tag!==27||Yl(a),fr(a,r);break;case 6:Yl(a);break;case 26:Di(a,a.return),u=a.stateNode,a.memoizedState!==null||u===null||wn||u.parentNode.removeChild(u),fr(a,r);break;case 22:a.memoizedState===null&&fr(a,r);break;case 30:Di(a,a.return),fr(a,r);break;case 7:Di(a,a.return);default:fr(a,r)}t=t.sibling}}function Xa(t,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var r=n.alternate,u=t,f=n,x=f.flags,R=(a&1)!==0;switch(f.tag){case 0:case 11:case 15:Xa(u,f,a),ql(4,f);break;case 1:if(Xa(u,f,a),r=f,u=r.stateNode,typeof u.componentDidMount=="function")try{u.componentDidMount()}catch(ht){zn(r,r.return,ht)}if(r=f,u=r.updateQueue,u!==null){var z=r.stateNode;try{var $=u.shared.hiddenCallbacks;if($!==null)for(u.shared.hiddenCallbacks=null,u=0;u<$.length;u++)F0($[u],z)}catch(ht){zn(r,r.return,ht)}}R&&x&64&&Jg(f),as(f,f.return);break;case 27:(a&2)!==0&&e_(f);case 5:f.tag!==5&&f.tag!==27||$g(f),Xa(u,f,a),R&&r===null&&x&4&&$h(f),as(f,f.return);break;case 6:$g(f);break;case 26:z=f.stateNode,f.memoizedState!==null||z===null||xi||Kd(iu(z.ownerDocument),f.type,z),Xa(u,f,a),R&&r===null&&x&4&&$h(f),as(f,f.return);break;case 12:Xa(u,f,a);break;case 31:Xa(u,f,a),R&&x&4&&d_(u,f);break;case 13:Xa(u,f,a),R&&x&4&&p_(u,f);break;case 22:f.memoizedState===null&&Xa(u,f,a),as(f,f.return);break;case 30:Xa(u,f,a),as(f,f.return);break;case 7:as(f,f.return);default:Xa(u,f,a)}n=n.sibling}}function hd(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&Ll(a))}function dd(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&Ll(t))}function La(t,n,a,r){var u=(a&335544064)===a;if(n.subtreeFlags&(u?10262:10256))for(n=n.child;n!==null;)v_(t,n,a,r),n=n.sibling;else u&&r_(n)}function v_(t,n,a,r){var u=(a&335544064)===a;u&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&Mc(n);var f=n.flags;switch(n.tag){case 0:case 11:case 15:La(t,n,a,r),f&2048&&ql(9,n);break;case 1:La(t,n,a,r);break;case 3:La(t,n,a,r),u&&ud&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),f&2048&&(f=null,n.alternate!==null&&(f=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==f&&(n.refCount++,f!=null&&Ll(f)));break;case 12:if(f&2048){La(t,n,a,r),f=n.stateNode;try{var x=n.memoizedProps,R=x.id,z=x.onPostCommit;typeof z=="function"&&z(R,n.alternate===null?"mount":"update",f.passiveEffectDuration,-0)}catch($){zn(n,n.return,$)}}else La(t,n,a,r);break;case 31:La(t,n,a,r);break;case 13:La(t,n,a,r);break;case 23:break;case 22:x=n.stateNode,R=n.alternate,n.memoizedState!==null?(u&&R!==null&&R.memoizedState===null&&Mc(R),x._visibility&2?La(t,n,a,r):Kl(t,n)):(u&&R!==null&&R.memoizedState!==null&&Mc(n),x._visibility&2?La(t,n,a,r):(x._visibility|=2,No(t,n,a,r,(n.subtreeFlags&10256)!==0||!1))),f&2048&&hd(R,n);break;case 24:La(t,n,a,r),f&2048&&dd(n.alternate,n);break;case 30:u&&(f=n.alternate,f!==null&&(rs(f.child,!0),rs(n.child,!0))),La(t,n,a,r);break;default:La(t,n,a,r)}}function No(t,n,a,r,u){for(u=u&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var f=t,x=n,R=a,z=r,$=x.flags;switch(x.tag){case 0:case 11:case 15:No(f,x,R,z,u),ql(8,x);break;case 23:break;case 22:var ht=x.stateNode;x.memoizedState!==null?ht._visibility&2?No(f,x,R,z,u):Kl(f,x):(ht._visibility|=2,No(f,x,R,z,u)),u&&$&2048&&hd(x.alternate,x);break;case 24:No(f,x,R,z,u),u&&$&2048&&dd(x.alternate,x);break;default:No(f,x,R,z,u)}n=n.sibling}}function Kl(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,r=n,u=r.flags;switch(r.tag){case 22:Kl(a,r),u&2048&&hd(r.alternate,r);break;case 24:Kl(a,r),u&2048&&dd(r.alternate,r);break;default:Kl(a,r)}n=n.sibling}}var Qr=8192;function Jr(t,n,a){if(t.subtreeFlags&Qr)for(t=t.child;t!==null;)x_(t,n,a),t=t.sibling}function x_(t,n,a){switch(t.tag){case 26:Jr(t,n,a),t.flags&Qr&&(t.memoizedState!==null?Iy(a,Va,t.memoizedState,t.memoizedProps):(t=t.stateNode,(n&335544128)===n&&Av(a,t)));break;case 5:Jr(t,n,a),t.flags&Qr&&(t=t.stateNode,(n&335544128)===n&&Av(a,t));break;case 3:case 4:var r=Va;Va=iu(t.stateNode.containerInfo),Jr(t,n,a),Va=r;break;case 22:t.memoizedState===null&&(r=t.alternate,r!==null&&r.memoizedState!==null?(r=Qr,Qr=16777216,Jr(t,n,a),Qr=r):Jr(t,n,a));break;case 30:if((t.flags&Qr)!==0&&(r=t.memoizedProps.name,r!=null&&r!=="auto")){var u=t.stateNode;u.paired=null,Sa===null&&(Sa=new Map),Sa.set(r,u)}Jr(t,n,a);break;default:Jr(t,n,a)}}function S_(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function Ql(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];Si=r,y_(r,t)}S_(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)M_(t),t=t.sibling}function M_(t){switch(t.tag){case 0:case 11:case 15:Ql(t),t.flags&2048&&cr(9,t,t.return);break;case 3:Ql(t);break;case 12:Ql(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,Tc(t)):Ql(t);break;default:Ql(t)}}function Tc(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];Si=r,y_(r,t)}S_(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:cr(8,n,n.return),Tc(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Tc(n));break;default:Tc(n)}t=t.sibling}}function y_(t,n){for(;Si!==null;){var a=Si;switch(a.tag){case 0:case 11:case 15:cr(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var r=a.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:Ll(a.memoizedState.cache)}if(r=a.child,r!==null)r.return=a,Si=r;else t:for(a=t;Si!==null;){r=Si;var u=r.sibling,f=r.return;if(f_(r),r===a){Si=null;break t}if(u!==null){u.return=f,Si=u;break t}Si=f}}}var NM={getCacheForType:function(t){var n=Ri(oi),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return Ri(oi).controller.signal}},LM=typeof WeakMap=="function"?WeakMap:Map,Mn=0,Hn=null,$e=null,an=0,Pn=0,Ma=null,hr=!1,Lo=!1,pd=!1,Is=0,ei=0,dr=0,jr=0,Ac=0,ya=0,Oo=0,Jl=null,ca=null,md=!1,Rc=0,E_=0,Cc=1/0,wc=null,pr=null,jn=0,ka=null,$r=null,cs=0,gd=0,_d=null,b_=null,Po=null,zo=null,Io=null,jl=0,Dc=null;function Ea(){return(Mn&2)!==0&&an!==0?an&-an:gt.T!==null?Rd():js()}function T_(){if(ya===0)if((an&536870912)===0||Qe){var t=ys;ys<<=1,(ys&3932160)===0&&(ys=262144),ya=t}else ya=536870912;return t=Ci.current,t!==null&&(t.flags|=32),ya}function Bo(t,n){if(n!=null){var a=t.stateNode,r=a.ref;r===null&&(r=a.ref=sv(Rs(t.memoizedProps,a))),zo===null&&(zo=[]),zo.push(n.bind(null,r))}}function fa(t,n,a){(t===Hn&&(Pn===2||Pn===9)||t.cancelPendingCommit!==null)&&(Fo(t,0),mr(t,an,ya,!1)),yi(t,a),((Mn&2)===0||t!==Hn)&&(t===Hn&&((Mn&2)===0&&(jr|=a),ei===4&&mr(t,an,ya,!1)),fs(t))}function A_(t,n,a){if((Mn&6)!==0)throw Error(s(327));var r=!a&&(n&127)===0&&(n&t.expiredLanes)===0||ai(t,n),u=r?zM(t,n):xd(t,n,!0),f=r;do{if(u===0){Lo&&!r&&mr(t,n,0,!1);break}else{if(a=t.current.alternate,f&&!OM(a)){u=xd(t,n,!1),f=!1;continue}if(u===2){if(f=n,t.errorRecoveryDisabledLanes&f)var x=0;else x=t.pendingLanes&-536870913,x=x!==0?x:x&536870912?536870912:0;if(x!==0){n=x;t:{var R=t;u=Jl;var z=R.current.memoizedState.isDehydrated;if(z&&(Fo(R,x).flags|=256),x=xd(R,x,!1),x!==2&&x!==6){if(pd&&!z){R.errorRecoveryDisabledLanes|=f,jr|=f,u=4;break t}f=ca,ca=u,f!==null&&(ca===null?ca=f:ca.push.apply(ca,f))}u=x}if(f=!1,u!==2)continue}}if(u===1){Fo(t,0),mr(t,n,0,!0);break}t:{switch(r=t,f=u,f){case 0:case 1:throw Error(s(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:mr(r,n,ya,!hr);break t;case 2:ca=null;break;case 3:case 5:break;default:throw Error(s(329))}if((n&62914560)===n&&(u=Rc+300-Kt(),10<u)){if(mr(r,n,ya,!hr),Es(r,0,!0)!==0)break t;cs=n,r.timeoutHandle=Bd(R_.bind(null,r,a,ca,wc,md,n,ya,jr,Oo,hr,f,"Throttled",-0,0),u);break t}R_(r,a,ca,wc,md,n,ya,jr,Oo,hr,f,null,-0,0)}}break}while(!0);fs(t)}function R_(t,n,a,r,u,f,x,R,z,$,ht,Tt,J,ut){t.timeoutHandle=-1;var Vt=n.subtreeFlags,le=(f&335544064)===f;if(Tt=null,(le||Vt&8192||(Vt&16785408)===16785408)&&(Tt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:ce},Sa=null,x_(n,f,Tt),le&&(Vt=Tt,le=t.containerInfo,le=(le.nodeType===9?le:le.ownerDocument).__reactViewTransition,le!=null&&(Vt.count++,Vt.waitingForViewTransition=!0,Vt=ru.bind(Vt),le.finished.then(Vt,Vt))),Vt=(f&62914560)===f?Rc-Kt():(f&4194048)===f?E_-Kt():0,Vt=By(Tt,Vt),Vt!==null)){cs=f,t.cancelPendingCommit=Vt(P_.bind(null,t,n,f,a,r,u,x,R,z,$,ht,Tt,null,J,ut)),mr(t,f,x,!$);return}P_(t,n,f,a,r,u,x,R,z,$,ht,Tt)}function OM(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var r=0;r<a.length;r++){var u=a[r],f=u.getSnapshot;u=u.value;try{if(!va(f(),u))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function mr(t,n,a,r){n=ga(t,n),n&=~Ac,n&=~jr,t.suspendedLanes|=n,t.pingedLanes&=~n,r&&(t.warmLanes|=n),r=t.expirationTimes;for(var u=n;0<u;){var f=31-Re(u),x=1<<f;r[f]=-1,u&=~x}a!==0&&bs(t,a,n)}function Uc(){return(Mn&6)===0?($l(0),!1):!0}function vd(){if($e!==null){if(Pn===0)var t=$e.return;else t=$e,Us=Hr=null,Ah(t),To=null,zl=0,t=$e;for(;t!==null;)Qg(t.alternate,t),t=t.return;$e=null}}function Fo(t,n){var a=t.timeoutHandle;return a!==-1&&(t.timeoutHandle=-1,ay(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),cs=0,vd(),Hn=t,$e=a=ws(t.current,null),an=n,Pn=0,Ma=null,hr=!1,Lo=ai(t,n),pd=!1,Oo=ya=Ac=jr=dr=ei=0,ca=Jl=null,md=!1,Is=ga(t,n),Fu(),a}function C_(t,n){Be=null,gt.H=cc,n===bo||n===Qu?(n=P0(),Pn=3):n===dh?(n=P0(),Pn=4):Pn=n===Gh?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,Ma=n,$e===null&&(ei=1,fc(t,wa(n,t.current)))}function w_(){var t=Ci.current;return t===null?!0:(an&4194048)===an?Bi===null:(an&62914560)===an||(an&536870912)!==0?t===Bi:!1}function D_(){var t=gt.H;return gt.H=cc,t===null?cc:t}function U_(){var t=gt.A;return gt.A=NM,t}function Nc(){ei=4,hr||(an&4194048)!==an&&Ci.current!==null||(Lo=!0),(dr&134217727)===0&&(jr&134217727)===0||Hn===null||mr(Hn,an,ya,!1)}function xd(t,n,a){var r=Mn;Mn|=2;var u=D_(),f=U_();(Hn!==t||an!==n)&&(wc=null,Fo(t,n)),n=!1;var x=ei;t:do try{if(Pn!==0&&$e!==null){var R=$e,z=Ma;switch(Pn){case 8:vd(),x=6;break t;case 3:case 2:case 9:case 6:Ci.current===null&&(n=!0);var $=Pn;if(Pn=0,Ma=null,Ho(t,R,z,$),a&&Lo){x=0;break t}break;default:$=Pn,Pn=0,Ma=null,Ho(t,R,z,$)}}PM(),x=ei;break}catch(ht){C_(t,ht)}while(!0);return n&&t.shellSuspendCounter++,Us=Hr=null,Mn=r,gt.H=u,gt.A=f,$e===null&&(Hn=null,an=0,Fu()),x}function PM(){for(;$e!==null;)N_($e)}function zM(t,n){var a=Mn;Mn|=2;var r=D_(),u=U_();Hn!==t||an!==n?(wc=null,Cc=Kt()+500,Fo(t,n)):Lo=ai(t,n);t:do try{if(Pn!==0&&$e!==null){n=$e;var f=Ma;e:switch(Pn){case 1:Pn=0,Ma=null,Ho(t,n,f,1);break;case 2:case 9:if(L0(f)){Pn=0,Ma=null,L_(n);break}n=function(){Pn!==2&&Pn!==9||Hn!==t||(Pn=7),fs(t)},f.then(n,n);break t;case 3:Pn=7;break t;case 4:Pn=5;break t;case 7:L0(f)?(Pn=0,Ma=null,L_(n)):(Pn=0,Ma=null,Ho(t,n,f,7));break;case 5:var x=null;switch($e.tag){case 26:x=$e.memoizedState;case 5:case 27:var R=$e;if(x?bv(x):R.stateNode.complete){Pn=0,Ma=null;var z=R.sibling;if(z!==null)$e=z;else{var $=R.return;$!==null?($e=$,Lc($)):$e=null}break e}}Pn=0,Ma=null,Ho(t,n,f,5);break;case 6:Pn=0,Ma=null,Ho(t,n,f,6);break;case 8:vd(),ei=6;break t;default:throw Error(s(462))}}IM();break}catch(ht){C_(t,ht)}while(!0);return Us=Hr=null,gt.H=r,gt.A=u,Mn=a,$e!==null?0:(Hn=null,an=0,Fu(),ei)}function IM(){for(;$e!==null&&!Ht();)N_($e)}function N_(t){var n=Zg(t.alternate,t,Is);t.memoizedProps=t.pendingProps,n===null?Lc(t):$e=n}function L_(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=Gg(a,n,n.pendingProps,n.type,void 0,an);break;case 11:n=Gg(a,n,n.pendingProps,n.type.render,n.ref,an);break;case 5:Ah(n);var r=n;r===vi&&(Qe?(Wu(r),r.tag===5&&r.stateNode!=null&&(kn=r.stateNode)):(Wu(r),Qe=!0));default:Qg(a,n),n=$e=y0(n,Is),n=Zg(a,n,Is)}t.memoizedProps=t.pendingProps,n===null?Lc(t):$e=n}function Ho(t,n,a,r){Us=Hr=null,Ah(n),To=null,zl=0;var u=n.return;try{if(bM(t,u,n,a,an)){ei=1,fc(t,wa(a,t.current)),$e=null;return}}catch(f){if(u!==null)throw $e=u,f;ei=1,fc(t,wa(a,t.current)),$e=null;return}n.flags&32768?(Qe||r===1?t=!0:Lo||(an&536870912)!==0?t=!1:(hr=t=!0,(r===2||r===9||r===3||r===6)&&(r=Ci.current,r!==null&&r.tag===13&&(r.flags|=16384))),O_(n,t)):Lc(n)}function Lc(t){var n=t;do{if((n.flags&32768)!==0){O_(n,hr);return}t=n.return;var a=CM(n.alternate,n,Is);if(a!==null){$e=a;return}if(n=n.sibling,n!==null){$e=n;return}$e=n=t}while(n!==null);ei===0&&(ei=5)}function O_(t,n){do{var a=wM(t.alternate,t);if(a!==null){a.flags&=32767,$e=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){$e=t;return}$e=t=a}while(t!==null);ei=6,$e=null}function P_(t,n,a,r,u,f,x,R,z,$,ht,Tt){t.cancelPendingCommit=null;do Oc();while(jn!==0);if((Mn&6)!==0)throw Error(s(327));if(n!==null){if(n===t.current)throw Error(s(177));t===Hn&&($e=Hn=null,an=0),$r=n,ka=t,cs=a,_d=u,b_=r,BM(t,n,a,x,R,z,Tt)}}function BM(t,n,a,r,u,f,x){var R=n.lanes|n.childLanes;if(gd=R,R|=th,Lr(t,a,R,r,u,f),zo=null,(a&335544064)===a?(Io=hM(t),r=10262):(Io=null,r=10256),(n.subtreeFlags&r)!==0||(n.flags&r)!==0?(t.callbackNode=null,t.callbackPriority=0,kM(Lt,function(){return Ed(),null})):(t.callbackNode=null,t.callbackPriority=0),xc=!1,r=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||r){r=gt.T,gt.T=null,u=Nt.p,Nt.p=2,f=Mn,Mn|=4;try{DM(t,n,a)}finally{Mn=f,Nt.p=u,gt.T=r}}jn=1,xc?Po=cy(x,t.containerInfo,Io,Sd,Md,HM,yd,Ed,FM):(Sd(),Md(),yd())}function FM(t){if(jn!==0){var n=ka.onRecoverableError;n(t,{componentStack:null})}}function HM(){jn===3&&(jn=0,__($r,ka),jn=4)}function Sd(){if(jn===1){jn=0;var t=ka,n=$r,a=cs,r=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||r){r=gt.T,gt.T=null;var u=Nt.p;Nt.p=2;var f=Mn;Mn|=4;try{Zl=yc=!1,m_(n,t,a),a=Pd;var x=h0(t.containerInfo),R=a.focusedElem,z=a.selectionRange;if(x!==R&&R&&R.ownerDocument&&f0(R.ownerDocument.documentElement,R)){if(z!==null&&Kf(R)){var $=z.start,ht=z.end;if(ht===void 0&&(ht=$),"selectionStart"in R)R.selectionStart=$,R.selectionEnd=Math.min(ht,R.value.length);else{var Tt=R.ownerDocument||document,J=Tt&&Tt.defaultView||window;if(J.getSelection){var ut=J.getSelection(),Vt=R.textContent.length,le=Math.min(z.start,Vt),Fe=z.end===void 0?le:Math.min(z.end,Vt);!ut.extend&&le>Fe&&(x=Fe,Fe=le,le=x);var j=c0(R,le),G=c0(R,Fe);if(j&&G&&(ut.rangeCount!==1||ut.anchorNode!==j.node||ut.anchorOffset!==j.offset||ut.focusNode!==G.node||ut.focusOffset!==G.offset)){var st=Tt.createRange();st.setStart(j.node,j.offset),ut.removeAllRanges(),le>Fe?(ut.addRange(st),ut.extend(G.node,G.offset)):(st.setEnd(G.node,G.offset),ut.addRange(st))}}}}for(Tt=[],ut=R;ut=ut.parentNode;)ut.nodeType===1&&Tt.push({element:ut,left:ut.scrollLeft,top:ut.scrollTop});for(typeof R.focus=="function"&&R.focus(),R=0;R<Tt.length;R++){var yt=Tt[R];yt.element.scrollLeft=yt.left,yt.element.scrollTop=yt.top}}Zo=!!Od,Pd=Od=null}finally{Mn=f,Nt.p=u,gt.T=r}}t.current=n,jn=2}}function Md(){if(jn===2){jn=0;var t=ka,n=$r,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=gt.T,gt.T=null;var r=Nt.p;Nt.p=2;var u=Mn;Mn|=4;try{u_(t,n.alternate,n)}finally{Mn=u,Nt.p=r,gt.T=a}}jn=3}}function yd(){if(jn===4||jn===3){jn=0;var t=Po;Po=null,Ft();var n=ka,a=$r,r=cs,u=b_,f=(r&335544064)===r?10262:10256;if((a.subtreeFlags&f)!==0||(a.flags&f)!==0?jn=5:(jn=0,$r=ka=null,z_(n,n.pendingLanes)),f=n.pendingLanes,f===0&&(pr=null),Js(r),a=a.stateNode,Wt&&typeof Wt.onCommitFiberRoot=="function")try{Wt.onCommitFiberRoot(oe,a,void 0,(a.current.flags&128)===128)}catch{}if(u!==null){a=gt.T,f=Nt.p,Nt.p=2,gt.T=null;try{for(var x=n.onRecoverableError,R=0;R<u.length;R++){var z=u[R];x(z.value,{componentStack:z.stack})}}finally{gt.T=a,Nt.p=f}}if(u=zo,x=Io,Io=null,u!==null&&(zo=null,x===null&&(x=[]),t!==null))for(z=0;z<u.length;z++)a=(0,u[z])(x),a!==void 0&&t.finished.finally(a);(cs&3)!==0&&Oc(),fs(n),f=n.pendingLanes,(r&261930)!==0&&(f&42)!==0?n===Dc?jl++:(jl=0,Dc=n):(jl=0,Dc=null),$l(0)}}function z_(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,Ll(n)))}function Oc(){return Po!==null&&(Po.skipTransition(),Po=null),Sd(),Md(),yd(),Ed()}function Ed(){if(jn!==5)return!1;var t=ka,n=gd;gd=0;var a=Js(cs),r=gt.T,u=Nt.p;try{Nt.p=32>a?32:a,gt.T=null,a=_d,_d=null;var f=ka,x=cs;if(jn=0,$r=ka=null,cs=0,(Mn&6)!==0)throw Error(s(331));var R=Mn;if(Mn|=4,M_(f.current),v_(f,f.current,x,a),Mn=R,$l(0,!1),Wt&&typeof Wt.onPostCommitFiberRoot=="function")try{Wt.onPostCommitFiberRoot(oe,f)}catch{}return!0}finally{Nt.p=u,gt.T=r,z_(t,n)}}function I_(t,n,a){n=wa(a,n),n=Hh(t.stateNode,n,2),t=rr(t,n,2),t!==null&&(yi(t,2),fs(t))}function zn(t,n,a){if(t.tag===3)I_(t,t,a);else for(;n!==null;){if(n.tag===3){I_(n,t,a);break}else if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(pr===null||!pr.has(r))){t=wa(a,t),a=Lg(2),r=rr(n,a,2),r!==null&&(Og(a,r,n,t),yi(r,2),fs(r));break}}n=n.return}}function bd(t,n,a){var r=t.pingCache;if(r===null){r=t.pingCache=new LM;var u=new Set;r.set(n,u)}else u=r.get(n),u===void 0&&(u=new Set,r.set(n,u));u.has(a)||(pd=!0,u.add(a),t=GM.bind(null,t,n,a),n.then(t,t))}function GM(t,n,a){var r=t.pingCache;r!==null&&r.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,Hn===t&&(an&a)===a&&((ei===4||ei===3&&(an&62914560)===an&&300>Kt()-Rc)&&(Mn&2)===0?Fo(t,0):Ac|=a,Oo===an&&(Oo=0)),fs(t)}function B_(t,n){n===0&&(n=Nr()),t=Ir(t,n),t!==null&&(yi(t,n),fs(t))}function VM(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),B_(t,a)}function XM(t,n){var a=0;switch(t.tag){case 31:case 13:var r=t.stateNode,u=t.memoizedState;u!==null&&(a=u.retryLane);break;case 19:r=t.stateNode;break;case 22:r=t.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(n),B_(t,a)}function kM(t,n){return Ot(t,n)}var Go=null,Vo=null,Td=!1,Pc=!1,Ad=!1,gr=0;function fs(t){t!==Vo&&t.next===null&&(Vo===null?Go=Vo=t:Vo=Vo.next=t),Pc=!0,Td||(Td=!0,qM())}function $l(t,n){if(!Ad&&Pc){Ad=!0;do for(var a=!1,r=Go;r!==null;){if(t!==0){var u=r.pendingLanes;if(u===0)var f=0;else{var x=r.suspendedLanes,R=r.pingedLanes;f=(1<<31-Re(42|t)+1)-1,f&=u&~(x&~R),f=f&201326741?f&201326741|1:f?f|2:0}f!==0&&(a=!0,V_(r,f))}else f=an,f=Es(r,r===Hn?f:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(f&3)===0||ai(r,f)||(a=!0,V_(r,f));r=r.next}while(a);Ad=!1}}function WM(){F_()}function F_(){Pc=Td=!1;var t=0;gr!==0&&iy()&&(t=gr);for(var n=Kt(),a=null,r=Go;r!==null;){var u=r.next,f=H_(r,n);f===0?(r.next=null,a===null?Go=u:a.next=u,u===null&&(Vo=a)):(a=r,(t!==0||(f&3)!==0)&&(Pc=!0)),r=u}jn!==0&&jn!==5||$l(t),gr!==0&&(gr=0)}function H_(t,n){for(var a=t.suspendedLanes,r=t.pingedLanes,u=t.expirationTimes,f=t.pendingLanes&-62914561;0<f;){var x=31-Re(f),R=1<<x,z=u[x];z===-1?((R&a)===0||(R&r)!==0)&&(u[x]=Ks(R,n)):z<=n&&(t.expiredLanes|=R),f&=~R}if(n=Hn,a=an,a=Es(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r=t.callbackNode,a===0||t===n&&(Pn===2||Pn===9)||t.cancelPendingCommit!==null)return r!==null&&r!==null&&ee(r),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||ai(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(r!==null&&ee(r),Js(a)){case 2:case 8:a=q;break;case 32:a=Lt;break;case 268435456:a=Pt;break;default:a=Lt}return r=G_.bind(null,t),a=Ot(a,r),t.callbackPriority=n,t.callbackNode=a,n}return r!==null&&r!==null&&ee(r),t.callbackPriority=2,t.callbackNode=null,2}function G_(t,n){if(jn!==0&&jn!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(Oc()&&t.callbackNode!==a)return null;var r=an;return r=Es(t,t===Hn?r:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r===0?null:(A_(t,r,n),H_(t,Kt()),t.callbackNode!=null&&t.callbackNode===a?G_.bind(null,t):null)}function V_(t,n){if(Oc())return null;A_(t,n,!0)}function qM(){sy(function(){(Mn&6)!==0?Ot(Ae,WM):F_()})}function Rd(){if(gr===0){var t=Xr;t===0&&(t=Ja,Ja<<=1,(Ja&261888)===0&&(Ja=256)),gr=t}return gr}function X_(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:$t(t)}function YM(t,n,a,r,u){if(n==="submit"&&a&&a.stateNode===u){var f=X_((u[H]||null).action),x=r.submitter;x&&(n=(n=x[H]||null)?X_(n.formAction):x.getAttribute("formAction"),n!==null&&(f=n,x=null));var R=new Ii("action","action",null,r,u);t.push({event:R,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(gr!==0){var z=new FormData(u,x);Ph(a,{pending:!0,data:z,method:u.method,action:f},null,z)}}else typeof f=="function"&&(R.preventDefault(),z=new FormData(u,x),Ph(a,{pending:!0,data:z,method:u.method,action:f},f,z))},currentTarget:u}]})}}for(var Cd=0;Cd<$f.length;Cd++){var wd=$f[Cd],ZM=wd.toLowerCase(),KM=wd[0].toUpperCase()+wd.slice(1);Ha(ZM,"on"+KM)}Ha(m0,"onAnimationEnd"),Ha(g0,"onAnimationIteration"),Ha(_0,"onAnimationStart"),Ha("dblclick","onDoubleClick"),Ha("focusin","onFocus"),Ha("focusout","onBlur"),Ha(aM,"onTransitionRun"),Ha(sM,"onTransitionStart"),Ha(rM,"onTransitionCancel"),Ha(v0,"onTransitionEnd"),En("onMouseEnter",["mouseout","mouseover"]),En("onMouseLeave",["mouseout","mouseover"]),En("onPointerEnter",["pointerout","pointerover"]),En("onPointerLeave",["pointerout","pointerover"]),Bt("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Bt("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Bt("onBeforeInput",["compositionend","keypress","textInput","paste"]),Bt("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Bt("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Bt("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var tu="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),QM=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(tu));function k_(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var r=t[a],u=r.event;r=r.listeners;t:{var f=void 0;if(n)for(var x=r.length-1;0<=x;x--){var R=r[x],z=R.instance,$=R.currentTarget;if(R=R.listener,z!==f&&u.isPropagationStopped())break t;f=R,u.currentTarget=$;try{f(u)}catch(ht){Bu(ht)}u.currentTarget=null,f=z}else for(x=0;x<r.length;x++){if(R=r[x],z=R.instance,$=R.currentTarget,R=R.listener,z!==f&&u.isPropagationStopped())break t;f=R,u.currentTarget=$;try{f(u)}catch(ht){Bu(ht)}u.currentTarget=null,f=z}}}}function tn(t,n){var a=n[ot];a===void 0&&(a=n[ot]=new Set);var r=t+"__bubble";a.has(r)||(W_(n,t,2,!1),a.add(r))}function Dd(t,n,a){var r=0;n&&(r|=4),W_(a,t,r,n)}var zc="_reactListening"+Math.random().toString(36).slice(2);function Ud(t){if(!t[zc]){t[zc]=!0,je.forEach(function(a){a!=="selectionchange"&&(QM.has(a)||Dd(a,!1,t),Dd(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[zc]||(n[zc]=!0,Dd("selectionchange",!1,n))}}function W_(t,n,a,r){switch(Ov(n)){case 2:var u=Vy;break;case 8:u=Xy;break;default:u=Jd}a=u.bind(null,n,a,t),u=void 0,!Ke||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(u=!0),r?u!==void 0?t.addEventListener(n,a,{capture:!0,passive:u}):t.addEventListener(n,a,!0):u!==void 0?t.addEventListener(n,a,{passive:u}):t.addEventListener(n,a,!1)}function Nd(t,n,a,r,u){var f=r;if((n&1)===0&&(n&2)===0&&r!==null)t:for(;;){if(r===null)return;var x=r.tag;if(x===3||x===4){var R=r.stateNode.containerInfo;if(R===u)break;if(x===4)for(x=r.return;x!==null;){var z=x.tag;if((z===3||z===4)&&x.stateNode.containerInfo===u)return;x=x.return}for(;R!==null;){if(x=Me(R),x===null)return;if(z=x.tag,z===5||z===6||z===26||z===27){r=f=x;continue t}R=R.parentNode}}r=r.return}Tn(function(){var $=f,ht=re(a),Tt=[];t:{var J=x0.get(t);if(J!==void 0){var ut=Ii,Vt=t;switch(t){case"keypress":if(Xn(a)===0)break t;case"keydown":case"keyup":ut=qn;break;case"focusin":Vt="focus",ut=Dn;break;case"focusout":Vt="blur",ut=Dn;break;case"beforeblur":case"afterblur":ut=Dn;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":ut=he;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":ut=Ve;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":ut=FS;break;case m0:case g0:case _0:ut=xt;break;case v0:ut=GS;break;case"scroll":case"scrollend":ut=Qi;break;case"wheel":ut=XS;break;case"copy":case"cut":case"paste":ut=Ge;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":ut=_i;break;case"submit":ut=Ai;break;case"toggle":case"beforetoggle":ut=WS}var le=(n&4)!==0,Fe=!le&&(t==="scroll"||t==="scrollend"),j=le?J!==null?J+"Capture":null:J;le=[];for(var G=$,st;G!==null;){var yt=G;if(st=yt.stateNode,yt=yt.tag,yt!==5&&yt!==26&&yt!==27||st===null||j===null||(yt=Je(G,j),yt!=null&&le.push(eu(G,yt,st))),Fe)break;G=G.return}0<le.length&&(J=new ut(J,Vt,null,a,ht),Tt.push({event:J,listeners:le}))}}if((n&7)===0){t:{if(ut=t==="mouseover"||t==="pointerover",J=t==="mouseout"||t==="pointerout",ut&&a!==Ee&&(Vt=a.relatedTarget||a.fromElement)&&(Me(Vt)||Vt[ft]))break t;(J||ut)&&(Vt=ht.window===ht?ht:(ut=ht.ownerDocument)?ut.defaultView||ut.parentWindow:window,J?(ut=a.relatedTarget||a.toElement,J=$,ut=ut?Me(ut):null,ut!==null&&(Fe=c(ut),le=ut.tag,ut!==Fe||le!==5&&le!==27&&le!==6)&&(ut=null)):(J=null,ut=$),J!==ut&&(le=he,yt="onMouseLeave",j="onMouseEnter",G="mouse",(t==="pointerout"||t==="pointerover")&&(le=_i,yt="onPointerLeave",j="onPointerEnter",G="pointer"),Fe=J==null?Vt:Jt(J),st=ut==null?Vt:Jt(ut),Vt=new le(yt,G+"leave",J,a,ht),Vt.target=Fe,Vt.relatedTarget=st,yt=null,Me(ht)===$&&(le=new le(j,G+"enter",ut,a,ht),le.target=st,le.relatedTarget=Fe,yt=le),Fe=yt,le=J&&ut?D(J,ut,JM):null,J!==null&&q_(Tt,Vt,J,le,!1),ut!==null&&Fe!==null&&q_(Tt,Fe,ut,le,!0)))}t:{if(J=$?Jt($):window,ut=J.nodeName&&J.nodeName.toLowerCase(),ut==="select"||ut==="input"&&J.type==="file")var se=a0;else if(n0(J))if(s0)se=eM;else{se=$S;var sn=jS}else ut=J.nodeName,!ut||ut.toLowerCase()!=="input"||J.type!=="checkbox"&&J.type!=="radio"?$&&bt($.elementType)&&(se=a0):se=tM;if(se&&(se=se(t,$))){i0(Tt,se,a,ht);break t}sn&&sn(t,J,$)}switch(sn=$?Jt($):window,t){case"focusin":(n0(sn)||sn.contentEditable==="true")&&(go=sn,Qf=$,Dl=null);break;case"focusout":Dl=Qf=go=null;break;case"mousedown":Jf=!0;break;case"contextmenu":case"mouseup":case"dragend":Jf=!1,d0(Tt,a,ht);break;case"selectionchange":if(iM)break;case"keydown":case"keyup":d0(Tt,a,ht)}var pe;if(Wf)t:{switch(t){case"compositionstart":var be="onCompositionStart";break t;case"compositionend":be="onCompositionEnd";break t;case"compositionupdate":be="onCompositionUpdate";break t}be=void 0}else mo?t0(t,a)&&(be="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(be="onCompositionStart");be&&(Jm&&a.locale!=="ko"&&(mo||be!=="onCompositionStart"?be==="onCompositionEnd"&&mo&&(pe=zi()):(Vn=ht,sa="value"in Vn?Vn.value:Vn.textContent,mo=!0)),sn=Ic($,be),0<sn.length&&(be=new Un(be,t,null,a,ht),Tt.push({event:be,listeners:sn}),pe?be.data=pe:(pe=e0(a),pe!==null&&(be.data=pe)))),(pe=YS?ZS(t,a):KS(t,a))&&(be=Ic($,"onBeforeInput"),0<be.length&&(sn=new Un("onBeforeInput","beforeinput",null,a,ht),Tt.push({event:sn,listeners:be}),sn.data=pe)),YM(Tt,t,$,a,ht)}k_(Tt,n)})}function eu(t,n,a){return{instance:t,listener:n,currentTarget:a}}function Ic(t,n){for(var a=n+"Capture",r=[];t!==null;){var u=t,f=u.stateNode;if(u=u.tag,u!==5&&u!==26&&u!==27||f===null||(u=Je(t,a),u!=null&&r.unshift(eu(t,u,f)),u=Je(t,n),u!=null&&r.push(eu(t,u,f))),t.tag===3)return r;t=t.return}return[]}function JM(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function q_(t,n,a,r,u){for(var f=n._reactName,x=[];a!==null&&a!==r;){var R=a,z=R.alternate,$=R.stateNode;if(R=R.tag,z!==null&&z===r)break;R!==5&&R!==26&&R!==27||$===null||(z=$,u?($=Je(a,f),$!=null&&x.unshift(eu(a,$,z))):u||($=Je(a,f),$!=null&&x.push(eu(a,$,z)))),a=a.return}x.length!==0&&t.push({event:n,listeners:x})}var jM=/\r\n?/g,$M=/\u0000|\uFFFD/g;function Y_(t){return(typeof t=="string"?t:""+t).replace(jM,`
`).replace($M,"")}function Z_(t,n){return n=Y_(n),Y_(t)===n}function In(t,n,a,r,u,f){switch(a){case"children":if(typeof r=="string")n==="body"||n==="textarea"&&r===""||As(t,r);else if(typeof r=="number"||typeof r=="bigint")n!=="body"&&As(t,""+r);else return;break;case"className":bi(t,"class",r);break;case"tabIndex":bi(t,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":bi(t,a,r);break;case"style":Tl(t,r,f);return;case"data":if(n!=="object"){bi(t,"data",r);break}case"src":case"href":if(r===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=$t(r),t.setAttribute(a,r);break;case"action":case"formAction":if(typeof r=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof f=="function"&&(a==="formAction"?(n!=="input"&&In(t,n,"name",u.name,u,null),In(t,n,"formEncType",u.formEncType,u,null),In(t,n,"formMethod",u.formMethod,u,null),In(t,n,"formTarget",u.formTarget,u,null)):(In(t,n,"encType",u.encType,u,null),In(t,n,"method",u.method,u,null),In(t,n,"target",u.target,u,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=$t(r),t.setAttribute(a,r);break;case"onClick":r!=null&&(t.onclick=ce);return;case"onScroll":r!=null&&tn("scroll",t);return;case"onScrollEnd":r!=null&&tn("scrollend",t);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(u.children!=null)throw Error(s(60));f?.__html!==a&&(t.innerHTML=a)}}break;case"multiple":t.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":t.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){t.removeAttribute("xlink:href");break}a=$t(r),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,r):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":r===!0?t.setAttribute(a,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,r):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?t.setAttribute(a,r):t.removeAttribute(a);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?t.removeAttribute(a):t.setAttribute(a,r);break;case"popover":tn("beforetoggle",t),tn("toggle",t),bn(t,"popover",r);break;case"xlinkActuate":Ye(t,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":Ye(t,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":Ye(t,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":Ye(t,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":Ye(t,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":Ye(t,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":Ye(t,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":Ye(t,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":Ye(t,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":bn(t,"is",r);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=Ut.get(a)||a,bn(t,a,r);else return}Oe=!0}function Ld(t,n,a,r,u,f){switch(a){case"style":Tl(t,r,f);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(u.children!=null)throw Error(s(60));f?.__html!==a&&(t.innerHTML=a)}}break;case"children":if(typeof r=="string")As(t,r);else if(typeof r=="number"||typeof r=="bigint")As(t,""+r);else return;break;case"onScroll":r!=null&&tn("scroll",t);return;case"onScrollEnd":r!=null&&tn("scrollend",t);return;case"onClick":r!=null&&(t.onclick=ce);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Zn.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(u=a.endsWith("Capture"),f=a.slice(2,u?a.length-7:void 0),n=t[H]||null,n=n!=null?n[a]:null,typeof n=="function"&&t.removeEventListener(f,n,u),typeof r=="function")){typeof n!="function"&&n!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(f,r,u);break t}Oe=!0,a in t?t[a]=r:r===!0?t.setAttribute(a,""):bn(t,a,r)}return}Oe=!0}function Ui(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":tn("error",t),tn("load",t);var r=!1,u=!1,f;for(f in a)if(a.hasOwnProperty(f)){var x=a[f];if(x!=null)switch(f){case"src":r=!0;break;case"srcSet":u=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:In(t,n,f,x,a,null)}}u&&In(t,n,"srcSet",a.srcSet,a,null),r&&In(t,n,"src",a.src,a,null);return;case"input":tn("invalid",t);var R=f=x=u=null,z=null,$=null;for(r in a)if(a.hasOwnProperty(r)){var ht=a[r];if(ht!=null)switch(r){case"name":u=ht;break;case"type":x=ht;break;case"checked":z=ht;break;case"defaultChecked":$=ht;break;case"value":f=ht;break;case"defaultValue":R=ht;break;case"children":case"dangerouslySetInnerHTML":if(ht!=null)throw Error(s(137,n));break;default:In(t,n,r,ht,a,null)}}El(t,f,R,z,$,x,u,!1);return;case"select":tn("invalid",t),r=x=f=null;for(u in a)if(a.hasOwnProperty(u)&&(R=a[u],R!=null))switch(u){case"value":f=R;break;case"defaultValue":x=R;break;case"multiple":r=R;default:In(t,n,u,R,a,null)}n=f,a=x,t.multiple=!!r,n!=null?$a(t,!!r,n,!1):a!=null&&$a(t,!!r,a,!0);return;case"textarea":tn("invalid",t),f=u=r=null;for(x in a)if(a.hasOwnProperty(x)&&(R=a[x],R!=null))switch(x){case"value":r=R;break;case"defaultValue":u=R;break;case"children":f=R;break;case"dangerouslySetInnerHTML":if(R!=null)throw Error(s(91));break;default:In(t,n,x,R,a,null)}bl(t,r,u,f);return;case"option":for(z in a)a.hasOwnProperty(z)&&(r=a[z],r!=null)&&(z==="selected"?t.selected=r&&typeof r!="function"&&typeof r!="symbol":In(t,n,z,r,a,null));return;case"dialog":tn("beforetoggle",t),tn("toggle",t),tn("cancel",t),tn("close",t);break;case"iframe":case"object":tn("load",t);break;case"video":case"audio":for(r=0;r<tu.length;r++)tn(tu[r],t);break;case"image":tn("error",t),tn("load",t);break;case"details":tn("toggle",t);break;case"embed":case"source":case"link":tn("error",t),tn("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for($ in a)if(a.hasOwnProperty($)&&(r=a[$],r!=null))switch($){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:In(t,n,$,r,a,null)}return;default:if(bt(n)){for(ht in a)a.hasOwnProperty(ht)&&(r=a[ht],r!==void 0&&Ld(t,n,ht,r,a,void 0));return}}for(R in a)a.hasOwnProperty(R)&&(r=a[R],r!=null&&In(t,n,R,r,a,null))}var ty={};function ey(t,n,a,r){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var u=null,f=null,x=null,R=null,z=null,$=null,ht=null;for(ut in a){var Tt=a[ut];if(a.hasOwnProperty(ut)&&Tt!=null)switch(ut){case"checked":break;case"value":break;case"defaultValue":z=Tt;default:r.hasOwnProperty(ut)||In(t,n,ut,null,r,Tt)}}for(var J in r){var ut=r[J];if(Tt=a[J],r.hasOwnProperty(J)&&(ut!=null||Tt!=null))switch(J){case"type":ut!==Tt&&(Oe=!0),f=ut;break;case"name":ut!==Tt&&(Oe=!0),u=ut;break;case"checked":ut!==Tt&&(Oe=!0),$=ut;break;case"defaultChecked":ut!==Tt&&(Oe=!0),ht=ut;break;case"value":ut!==Tt&&(Oe=!0),x=ut;break;case"defaultValue":ut!==Tt&&(Oe=!0),R=ut;break;case"children":case"dangerouslySetInnerHTML":if(ut!=null)throw Error(s(137,n));break;default:ut!==Tt&&In(t,n,J,ut,r,Tt)}}ie(t,x,R,z,$,ht,f,u);return;case"select":ut=x=R=J=null;for(f in a)if(z=a[f],a.hasOwnProperty(f)&&z!=null)switch(f){case"value":break;case"multiple":ut=z;default:r.hasOwnProperty(f)||In(t,n,f,null,r,z)}for(u in r)if(f=r[u],z=a[u],r.hasOwnProperty(u)&&(f!=null||z!=null))switch(u){case"value":f!==z&&(Oe=!0),J=f;break;case"defaultValue":f!==z&&(Oe=!0),R=f;break;case"multiple":f!==z&&(Oe=!0),x=f;default:f!==z&&In(t,n,u,f,r,z)}n=R,a=x,r=ut,J!=null?$a(t,!!a,J,!1):!!r!=!!a&&(n!=null?$a(t,!!a,n,!0):$a(t,!!a,a?[]:"",!1));return;case"textarea":ut=J=null;for(R in a)if(u=a[R],a.hasOwnProperty(R)&&u!=null&&!r.hasOwnProperty(R))switch(R){case"value":break;case"children":break;default:In(t,n,R,null,r,u)}for(x in r)if(u=r[x],f=a[x],r.hasOwnProperty(x)&&(u!=null||f!=null))switch(x){case"value":u!==f&&(Oe=!0),J=u;break;case"defaultValue":u!==f&&(Oe=!0),ut=u;break;case"children":break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(s(91));break;default:u!==f&&In(t,n,x,u,r,f)}Ou(t,J,ut);return;case"option":for(var Vt in a)J=a[Vt],a.hasOwnProperty(Vt)&&J!=null&&!r.hasOwnProperty(Vt)&&(Vt==="selected"?t.selected=!1:In(t,n,Vt,null,r,J));for(z in r)J=r[z],ut=a[z],r.hasOwnProperty(z)&&J!==ut&&(J!=null||ut!=null)&&(z==="selected"?(J!==ut&&(Oe=!0),t.selected=J&&typeof J!="function"&&typeof J!="symbol"):In(t,n,z,J,r,ut));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var le in a)J=a[le],a.hasOwnProperty(le)&&J!=null&&!r.hasOwnProperty(le)&&In(t,n,le,null,r,J);for($ in r)if(J=r[$],ut=a[$],r.hasOwnProperty($)&&J!==ut&&(J!=null||ut!=null))switch($){case"children":case"dangerouslySetInnerHTML":if(J!=null)throw Error(s(137,n));break;default:In(t,n,$,J,r,ut)}return;default:if(bt(n)){for(var Fe in a)J=a[Fe],a.hasOwnProperty(Fe)&&J!==void 0&&!r.hasOwnProperty(Fe)&&Ld(t,n,Fe,void 0,r,J);for(ht in r)J=r[ht],ut=a[ht],!r.hasOwnProperty(ht)||J===ut||J===void 0&&ut===void 0||Ld(t,n,ht,J,r,ut);return}}for(var j in a)J=a[j],a.hasOwnProperty(j)&&J!=null&&!r.hasOwnProperty(j)&&In(t,n,j,null,r,J);for(Tt in r)J=r[Tt],ut=a[Tt],!r.hasOwnProperty(Tt)||J===ut||J==null&&ut==null||In(t,n,Tt,J,r,ut)}function K_(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function ny(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),r=0;r<a.length;r++){var u=a[r],f=u.transferSize,x=u.initiatorType,R=u.duration;if(f&&R&&K_(x)){for(x=0,R=u.responseEnd,r+=1;r<a.length;r++){var z=a[r],$=z.startTime;if($>R)break;var ht=z.transferSize,Tt=z.initiatorType;ht&&K_(Tt)&&(z=z.responseEnd,x+=ht*(z<R?1:(R-$)/(z-$)))}if(--r,n+=8*(f+x)/(u.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var Od=null,Pd=null;function nu(t){return t.nodeType===9?t:t.ownerDocument}function Q_(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function J_(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function j_(t,n,a,r){return a=nu(a).createElement(t),a[A]=r,a[H]=n,Ui(a,t,n),ve(a),a}function zd(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Id=null;function iy(){var t=window.event;return t&&t.type==="popstate"?t===Id?!1:(Id=t,!0):(Id=null,!1)}var Bd=typeof setTimeout=="function"?setTimeout:void 0,ay=typeof clearTimeout=="function"?clearTimeout:void 0,$_=typeof Promise=="function"?Promise:void 0,tv=typeof requestAnimationFrame=="function"?requestAnimationFrame:Bd,sy=typeof queueMicrotask=="function"?queueMicrotask:typeof $_<"u"?function(t){return $_.resolve(null).then(t).catch(ry)}:Bd;function ry(t){setTimeout(function(){throw t})}function _r(t){return t==="head"}function ev(t,n){var a=n,r=0;do{var u=a.nextSibling;if(t.removeChild(a),u&&u.nodeType===8)if(a=u.data,a==="/$"||a==="/&"){if(r===0){t.removeChild(u),Ko(n);return}r--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")r++;else if(a==="html")qd(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,qd(a);for(var f=a.firstChild;f;){var x=f.nextSibling,R=f.nodeName;f[It]||R==="SCRIPT"||R==="STYLE"||R==="LINK"&&f.rel.toLowerCase()==="stylesheet"||a.removeChild(f),f=x}}else a==="body"&&qd(t.ownerDocument.body);a=u}while(a);Ko(n)}function nv(t,n){var a=t;t=0;do{var r=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),r&&r.nodeType===8)if(a=r.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=r}while(a)}function iv(t,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,t.style.viewTransitionName=n,a!=null&&(t.style.viewTransitionClass=a),a=getComputedStyle(t),a.display==="inline"){if(n=t.getClientRects(),n.length===1)var r=1;else for(var u=r=0;u<n.length;u++){var f=n[u];0<f.width&&0<f.height&&r++}r===1&&(t=t.style,t.display=n.length===1?"inline-block":"block",t.marginTop="-"+a.paddingTop,t.marginBottom="-"+a.paddingBottom)}}function av(t,n){t=t.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;t.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,t.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),t.display==="inline-block"&&(n==null?t.display=t.margin="":(a=n.display,t.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?t.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],t.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],t.marginBottom=n==null||typeof n=="boolean"?"":n)))}function oy(t,n,a){return a=a.ownerDocument.defaultView,{rect:t,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=a.innerHeight&&t.left<=a.innerWidth}}function Fd(t){var n=t.getBoundingClientRect(),a=getComputedStyle(t);return oy(n,a,t)}function ly(t){return t.documentElement.clientHeight}function uy(t){this.addEventListener("load",t),this.addEventListener("error",t)}function cy(t,n,a,r,u,f,x,R,z){var $=n.nodeType===9?n:n.ownerDocument;try{var ht=$.startViewTransition({update:function(){var J=$.defaultView,ut=J.navigation&&J.navigation.transition,Vt=$.fonts.status;r();var le=[];if(Vt==="loaded"&&(ly($),$.fonts.status==="loading"&&le.push($.fonts.ready)),Vt=le.length,t!==null)for(var Fe=t.suspenseyImages,j=0,G=0;G<Fe.length;G++){var st=Fe[G];if(!st.complete){var yt=st.getBoundingClientRect();if(0<yt.bottom&&0<yt.right&&yt.top<J.innerHeight&&yt.left<J.innerWidth){if(j+=Tv(st),j>Hc){le.length=Vt;break}st=new Promise(uy.bind(st)),le.push(st)}}}if(0<le.length)return J=Promise.race([Promise.all(le),new Promise(function(se){return setTimeout(se,500)})]).then(u,u),(ut?Promise.allSettled([ut.finished,J]):J).then(f,f);if(u(),ut)return ut.finished.then(f,f);f()},types:a});$.__reactViewTransition=ht;var Tt=[];return ht.ready.then(function(){for(var J=$.documentElement.getAnimations({subtree:!0}),ut=0;ut<J.length;ut++){var Vt=J[ut],le=Vt.effect,Fe=le.pseudoElement;if(Fe!=null&&Fe.startsWith("::view-transition")){Tt.push(Vt),Vt=le.getKeyframes();for(var j=Fe=void 0,G=!0,st=0;st<Vt.length;st++){var yt=Vt[st],se=yt.width;if(Fe===void 0)Fe=se;else if(Fe!==se){G=!1;break}if(se=yt.height,j===void 0)j=se;else if(j!==se){G=!1;break}delete yt.width,delete yt.height,yt.transform==="none"&&delete yt.transform}G&&Fe!==void 0&&j!==void 0&&(le.setKeyframes(Vt),G=getComputedStyle(le.target,le.pseudoElement),G.width!==Fe||G.height!==j)&&(G=Vt[0],G.width=Fe,G.height=j,G=Vt[Vt.length-1],G.width=Fe,G.height=j,le.setKeyframes(Vt))}}x()},function(J){$.__reactViewTransition===ht&&($.__reactViewTransition=null);try{typeof J=="object"&&J!==null&&J.name==="InvalidStateError"&&(J.message==="View transition was skipped because document visibility state is hidden."||J.message==="Skipping view transition because document visibility state has become hidden."||J.message==="Skipping view transition because viewport size changed."||J.message==="Transition was aborted because of invalid state")&&(J=null),J!==null&&z(J)}finally{r(),u(),x()}}),ht.finished.finally(function(){for(var J=0;J<Tt.length;J++)Tt[J].cancel();$.__reactViewTransition===ht&&($.__reactViewTransition=null),R()}),ht}catch{return r(),u(),x(),null}}function to(t,n){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+n+")"}to.prototype.animate=function(t,n){return n=typeof n=="number"?{duration:n}:L({},n),n.pseudoElement=this._selector,this._scope.animate(t,n)},to.prototype.getAnimations=function(){for(var t=this._scope,n=this._selector,a=t.getAnimations({subtree:!0}),r=[],u=0;u<a.length;u++){var f=a[u].effect;f!==null&&f.target===t&&f.pseudoElement===n&&r.push(a[u])}return r},to.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function sv(t){return{name:t,group:new to("group",t),imagePair:new to("image-pair",t),old:new to("old",t),new:new to("new",t)}}function ba(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}ba.prototype.addEventListener=function(t,n,a){var r=null,u=null;if(!(a!=null&&typeof a!="boolean"&&(r=a.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var f=this._eventListeners;if(ov(f,t,n,a)===-1){var x=this,R=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(R=function(z){x.removeEventListener(t,n,a),typeof n=="function"?n.call(this,z):n.handleEvent(z)}),r!==null&&(u=x.removeEventListener.bind(x,t,n,a),r.addEventListener("abort",u,{once:!0}),u=r.removeEventListener.bind(r,"abort",u)),r=Xo(a),f.push({type:t,listener:n,optionsOrUseCapture:a,attachedListener:R,cleanup:u}),m(this._fragmentFiber.child,!1,fy,t,R,r)}this._eventListeners=f}};function fy(t,n,a,r){return y(t).addEventListener(n,a,r),!1}ba.prototype.removeEventListener=function(t,n,a){var r=this._eventListeners;if(r!==null&&(n=ov(r,t,n,a),n!==-1)){var u=r[n];a=u.attachedListener;var f=u.cleanup;u=Xo(u.optionsOrUseCapture),m(this._fragmentFiber.child,!1,hy,t,a,u),r.splice(n,1),f!==null&&f()}};function hy(t,n,a,r){return y(t).removeEventListener(n,a,r),!1}function Xo(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function rv(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function ov(t,n,a,r){if(t.length===0)return-1;r=rv(r);for(var u=0;u<t.length;u++){var f=t[u];if(f.type===n&&f.listener===a&&rv(f.optionsOrUseCapture)===r)return u}return-1}ba.prototype.dispatchEvent=function(t){var n=_(this._fragmentFiber);if(n===null)return!0;n=y(n);var a=this._eventListeners;if(a!==null&&0<a.length||!t.bubbles){var r=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var u=0;u<a.length;u++){var f=a[u];r.addEventListener(f.type,f.attachedListener,Xo(f.optionsOrUseCapture))}if(n.appendChild(r),t=r.dispatchEvent(t),a)for(u=0;u<a.length;u++)f=a[u],r.removeEventListener(f.type,f.attachedListener,Xo(f.optionsOrUseCapture));return n.removeChild(r),t}return n.dispatchEvent(t)},ba.prototype.focus=function(t){m(this._fragmentFiber.child,!0,lv,t,void 0,void 0)};function lv(t,n){return t.tag===6?!1:(t=y(t),by(t,n))}ba.prototype.focusLast=function(t){var n=[];m(this._fragmentFiber.child,!0,Hd,n,void 0,void 0);for(var a=n.length-1;0<=a&&!lv(n[a],t);a--);};function Hd(t,n){return n.push(t),!1}ba.prototype.blur=function(){var t=_(this._fragmentFiber);t!==null&&(t=y(t),t=nu(t).activeElement,t!==null&&m(this._fragmentFiber.child,!1,dy,t,void 0,void 0))};function dy(t,n){return t.tag===6?!1:(t=y(t),t===n||t.contains(n)?(n.blur(),!0):!1)}ba.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),m(this._fragmentFiber.child,!1,py,t,void 0,void 0)};function py(t,n){return t.tag===6||(t=y(t),n.observe(t)),!1}ba.prototype.unobserveUsing=function(t){var n=this._observers;if(n!==null&&n.has(t)){n.delete(t),m(this._fragmentFiber.child,!1,my,t,void 0,void 0);for(var a=n=0;a<Wa.length;a++){var r=Wa[a];r.fragmentInstance===this&&r.observer===t?t.unobserve(r.instance):Wa[n++]=r}Wa.length=n}};function my(t,n){return t.tag===6||(t=y(t),n.unobserve(t)),!1}var Wa=[],Gd=!1;function gy(t,n,a){Wa.push({fragmentInstance:t,observer:n,instance:a}),Gd||(Gd=!0,Ty(function(){Gd=!1;var r=Wa;Wa=[];for(var u=0;u<r.length;u++){var f=r[u];f.observer.unobserve(f.instance)}}))}ba.prototype.getClientRects=function(){var t=[];return m(this._fragmentFiber.child,!1,_y,t,void 0,void 0),t};function _y(t,n){if(t.tag===6){t=t.stateNode;var a=t.ownerDocument.createRange();a.selectNodeContents(t),n.push.apply(n,a.getClientRects())}else t=y(t),n.push.apply(n,t.getClientRects());return!1}ba.prototype.getRootNode=function(t){var n=_(this._fragmentFiber);return n===null?this:y(n).getRootNode(t)},ba.prototype.compareDocumentPosition=function(t){var n=_(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];m(this._fragmentFiber.child,!1,Hd,a,void 0,void 0);var r=y(n);if(a.length===0){if(a=r,M(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var u=r=a.compareDocumentPosition(t);return a===t?u=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=T(n)[1],a===null?u=Node.DOCUMENT_POSITION_PRECEDING:(t=y(a).compareDocumentPosition(t),u=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),u|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=y(a[0]),u=y(a[a.length-1]);var f=M(this._fragmentFiber)?n.parentElement:r;if(f==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=f.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,f=f.compareDocumentPosition(u)&Node.DOCUMENT_POSITION_CONTAINED_BY;var x=n.compareDocumentPosition(t),R=u.compareDocumentPosition(t),z=x&Node.DOCUMENT_POSITION_CONTAINED_BY||R&Node.DOCUMENT_POSITION_CONTAINED_BY;return R=r&&f&&x&Node.DOCUMENT_POSITION_FOLLOWING&&R&Node.DOCUMENT_POSITION_PRECEDING,n=r&&n===t||f&&u===t||z||R?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&n===t||!f&&u===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:x,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||vy(n,this._fragmentFiber,a[0],a[a.length-1],t)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function vy(t,n,a,r,u){var f=Me(u);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!f)t:{for(;f!==null;){if(f.tag===7&&(f===n||f.alternate===n)){a=!0;break t}f=f.return}a=!1}return a}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(f===null)return f=u.ownerDocument,u===f||u===f.documentElement||u===f.body;t:{for(f=n,n=_(n);f!==null;){if(!(f.tag!==5&&f.tag!==3&&f.tag!==27||f!==n&&f.alternate!==n)){f=!0;break t}f=f.return}f=!1}return f}return t&Node.DOCUMENT_POSITION_PRECEDING?((n=!!f)&&!(n=f===a)&&(n=D(a,f,U),n===null?n=!1:(m(n,!0,B,f,a),f=S,S=null,n=f!==null)),n):t&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!f)&&!(n=f===r)&&(n=D(r,f,U),n===null?n=!1:(m(n,!0,w,f,r),f=S,P=S=null,n=f!==null)),n):!1}function uv(t,n){var a=t.ownerDocument.createRange();a.selectNodeContents(t),t=a.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,n?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}ba.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(s(566));var n=[];m(this._fragmentFiber.child,!1,Hd,n,void 0,void 0);var a=t!==!1;if(n.length===0){var r=T(this._fragmentFiber);if(r=a?r[1]||r[0]||_(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){t=y(r),uv(t,a);return}if(r=y(r),r.nodeType!==9){if(r.nodeType===11){a="host"in r?r.host:null,a!==null&&a.scrollIntoView(t);return}r.scrollIntoView(t)}}for(r=a?n.length-1:0;r!==(a?-1:n.length);){var u=n[r];u.tag===6?(u=y(u),uv(u,a)):y(u).scrollIntoView(t),r+=a?-1:1}};function xy(t,n){return t=y(t),cv(t,n),!1}function cv(t,n){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(n)}function fv(t,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var u=a[r];t.addEventListener(u.type,u.attachedListener,Xo(u.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){for(var x=0,R=0;R<Wa.length;R++){var z=Wa[R];(z.fragmentInstance!==n||z.observer!==f||z.instance!==t)&&(Wa[x++]=z)}Wa.length=x,f.observe(t)}),cv(t,n))}function Sy(t,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var u=a[r];t.removeEventListener(u.type,u.attachedListener,Xo(u.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){typeof f.rootMargin=="string"?gy(n,f,t):f.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(n))}function Vd(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":Vd(a),ne(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function My(t,n,a,r){for(;t.nodeType===1;){var u=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!r&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(r){if(!t[It])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(f=t.getAttribute("rel"),f==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(f!==u.rel||t.getAttribute("href")!==(u.href==null||u.href===""?null:u.href)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin)||t.getAttribute("title")!==(u.title==null?null:u.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(f=t.getAttribute("src"),(f!==(u.src==null?null:u.src)||t.getAttribute("type")!==(u.type==null?null:u.type)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin))&&f&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var f=u.name==null?null:""+u.name;if(u.type==="hidden"&&t.getAttribute("name")===f)return t}else return t;if(t=Oa(t.nextSibling),t===null)break}return null}function yy(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=Oa(t.nextSibling),t===null))return null;return t}function hv(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=Oa(t.nextSibling),t===null))return null;return t}function Xd(t){return t.data==="$?"||t.data==="$~"}function kd(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function Ey(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var r=function(){n(),a.removeEventListener("DOMContentLoaded",r)};a.addEventListener("DOMContentLoaded",r),t._reactRetry=r}}function Oa(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var Wd=null;function dv(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return Oa(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function pv(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function by(t,n){function a(){r=!0}if(t.ownerDocument.activeElement===t)return!0;var r=!1;try{t.ownerDocument.addEventListener("focus",a,!0),(t.focus||HTMLElement.prototype.focus).call(t,n)}finally{t.ownerDocument.removeEventListener("focus",a,!0)}return r}function Ty(t){tv(function(){tv(function(n){return t(n)})})}function mv(t,n,a){switch(n=nu(a),t){case"html":if(t=n.documentElement,!t)throw Error(s(452));return t;case"head":if(t=n.head,!t)throw Error(s(453));return t;case"body":if(t=n.body,!t)throw Error(s(454));return t;default:throw Error(s(451))}}function gv(t,n,a){for(var r in a){var u=a[r];a.hasOwnProperty(r)&&u!=null&&In(t,n,r,null,ty,u)}a.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===ce&&(t.onclick=null),ne(t)}function qd(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);ne(t)}var Pa=new Map,_v=new Set;function iu(t){if(typeof t.getRootNode=="function"){var n=t.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return t.nodeType===9?t:t.ownerDocument}var Bs=Nt.d;Nt.d={f:Ay,r:Ry,D:Cy,C:wy,L:Dy,m:Uy,X:Ly,S:Ny,M:Oy};function Ay(){var t=Bs.f(),n=Uc();return t||n}function Ry(t){var n=xe(t);n!==null&&n.tag===5&&n.type==="form"?xg(n):Bs.r(t)}var ko=typeof document>"u"?null:document;function vv(t,n,a){var r=ko;if(r&&typeof n=="string"&&n){var u=Yi(n);u='link[rel="'+t+'"][href="'+u+'"]',typeof a=="string"&&(u+='[crossorigin="'+a+'"]'),_v.has(u)||(_v.add(u),t={rel:t,crossOrigin:a,href:n},r.querySelector(u)===null&&(n=r.createElement("link"),Ui(n,"link",t),ve(n),r.head.appendChild(n)))}}function Cy(t){Bs.D(t),vv("dns-prefetch",t,null)}function wy(t,n){Bs.C(t,n),vv("preconnect",t,n)}function Dy(t,n,a){Bs.L(t,n,a);var r=ko;if(r&&t&&n){var u='link[rel="preload"][as="'+Yi(n)+'"]';n==="image"&&a&&a.imageSrcSet?(u+='[imagesrcset="'+Yi(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(u+='[imagesizes="'+Yi(a.imageSizes)+'"]')):u+='[href="'+Yi(t)+'"]';var f=u;switch(n){case"style":f=Wo(t);break;case"script":f=qo(t)}if(!(Pa.has(f)||(t=L({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),Pa.set(f,t),r.querySelector(u)!==null||n==="style"&&r.querySelector(au(f))||n==="script"&&r.querySelector(su(f))))){var x=r.createElement("link");Ui(x,"link",t),n==="style"&&(x[te]=!0,x.onload=x.onerror=function(){qe(x)}),ve(x),r.head.appendChild(x)}}}function Uy(t,n){Bs.m(t,n);var a=ko;if(a&&t){var r=n&&typeof n.as=="string"?n.as:"script",u='link[rel="modulepreload"][as="'+Yi(r)+'"][href="'+Yi(t)+'"]',f=u;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":f=qo(t)}if(!Pa.has(f)&&(t=L({rel:"modulepreload",href:t},n),Pa.set(f,t),a.querySelector(u)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(su(f)))return}r=a.createElement("link"),Ui(r,"link",t),ve(r),a.head.appendChild(r)}}}function Ny(t,n,a){Bs.S(t,n,a);var r=ko;if(r&&t){var u=We(r).hoistableStyles,f=Wo(t);n=n||"default";var x=u.get(f);if(!x){var R={loading:0,preload:null};if(x=r.querySelector(au(f)))R.loading=5;else{t=L({rel:"stylesheet",href:t,"data-precedence":n},a),(a=Pa.get(f))&&Yd(t,a);var z=x=r.createElement("link");ve(z),Ui(z,"link",t),z._p=new Promise(function($,ht){z.onload=$,z.onerror=ht}),z.addEventListener("load",function(){R.loading|=1}),z.addEventListener("error",function(){R.loading|=2}),R.loading|=4,Bc(x,n,r)}x={type:"stylesheet",instance:x,count:1,state:R},u.set(f,x)}}}function Ly(t,n){Bs.X(t,n);var a=ko;if(a&&t){var r=We(a).hoistableScripts,u=qo(t),f=r.get(u);f||(f=a.querySelector(su(u)),f||(t=L({src:t,async:!0},n),(n=Pa.get(u))&&Zd(t,n),f=a.createElement("script"),ve(f),Ui(f,"link",t),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},r.set(u,f))}}function Oy(t,n){Bs.M(t,n);var a=ko;if(a&&t){var r=We(a).hoistableScripts,u=qo(t),f=r.get(u);f||(f=a.querySelector(su(u)),f||(t=L({src:t,async:!0,type:"module"},n),(n=Pa.get(u))&&Zd(t,n),f=a.createElement("script"),ve(f),Ui(f,"link",t),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},r.set(u,f))}}function xv(t,n,a,r){var u=(u=ln.current)?iu(u):null;if(!u)throw Error(s(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=Wo(a.href),n=We(u).hoistableStyles,r=n.get(a),r||(r={type:"style",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=Wo(a.href);var f=We(u).hoistableStyles,x=f.get(t);if(x||(u=u.ownerDocument||u,x={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},f.set(t,x),(f=u.querySelector(au(t)))?f._p||(x.instance=f,x.state.loading=5):(f=Pa.get(t),f||(f={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Pa.set(t,f)),Py(u,t,f,x.state))),n&&r===null)throw Error(s(528,""));return x}if(n&&r!==null)throw Error(s(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=qo(a),n=We(u).hoistableScripts,r=n.get(a),r||(r={type:"script",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,t))}}function Wo(t){return'href="'+Yi(t)+'"'}function au(t){return'link[rel="stylesheet"]['+t+"]"}function Sv(t){return L({},t,{"data-precedence":t.precedence,precedence:null})}function Py(t,n,a,r){if(n=t.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[te]!==!0){r.loading=1;return}}else n=t.createElement("link"),n[te]=!0,n.onload=n.onerror=qe.bind(null,n),Ui(n,"link",a),ve(n),t.head.appendChild(n);r.preload=n,n.addEventListener("load",function(){return r.loading|=1}),n.addEventListener("error",function(){return r.loading|=2})}function qo(t){return'[src="'+Yi(t)+'"]'}function su(t){return"script[async]"+t}function Mv(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var r=t.querySelector('style[data-href~="'+Yi(a.href)+'"]');if(r)return n.instance=r,ve(r),r;var u=L({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return r=(t.ownerDocument||t).createElement("style"),ve(r),Ui(r,"style",u),Bc(r,a.precedence,t),n.instance=r;case"stylesheet":u=Wo(a.href);var f=t.querySelector(au(u));if(f)return n.state.loading|=4,n.instance=f,ve(f),f;r=Sv(a),(u=Pa.get(u))&&Yd(r,u),f=(t.ownerDocument||t).createElement("link"),ve(f);var x=f;return x._p=new Promise(function(R,z){x.onload=R,x.onerror=z}),Ui(f,"link",r),n.state.loading|=4,Bc(f,a.precedence,t),n.instance=f;case"script":return f=qo(a.src),(u=t.querySelector(su(f)))?(n.instance=u,ve(u),u):(r=a,(u=Pa.get(f))&&(r=L({},a),Zd(r,u)),t=t.ownerDocument||t,u=t.createElement("script"),ve(u),Ui(u,"link",r),t.head.appendChild(u),n.instance=u);case"void":return null;default:throw Error(s(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(r=n.instance,n.state.loading|=4,Bc(r,a.precedence,t));return n.instance}function Bc(t,n,a){for(var r=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),u=r.length?r[r.length-1]:null,f=u,x=0;x<r.length;x++){var R=r[x];if(R.dataset.precedence===n)f=R;else if(f!==u)break}f?f.parentNode.insertBefore(t,f.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function Yd(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function Zd(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var Fc=null;function yv(t,n,a){if(Fc===null){var r=new Map,u=Fc=new Map;u.set(a,r)}else u=Fc,r=u.get(a),r||(r=new Map,u.set(a,r));if(r.has(t))return r;for(r.set(t,null),a=a.getElementsByTagName(t),u=0;u<a.length;u++){var f=a[u];if(!(f[It]||f[A]||t==="link"&&f.getAttribute("rel")==="stylesheet")&&f.namespaceURI!=="http://www.w3.org/2000/svg"){var x=f.getAttribute(n)||"";x=t+x;var R=r.get(x);R?R.push(f):r.set(x,[f])}}return r}function Kd(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function zy(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;return n.rel==="stylesheet"?(t=n.disabled,typeof n.precedence=="string"&&t==null):!0;case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function Ev(t,n){return t==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function bv(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function Tv(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function Av(t,n){typeof n.decode=="function"&&(t.imgCount++,n.complete||(t.imgBytes+=Tv(n),t.suspenseyImages.push(n)),t=Fy.bind(t),n.decode().then(t,t))}function Iy(t,n,a,r){if(a.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var u=Wo(r.href),f=n.querySelector(au(u));if(f){n=f._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=ru.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=f,ve(f);return}f=n.ownerDocument||n,r=Sv(r),(u=Pa.get(u))&&Yd(r,u),f=f.createElement("link"),ve(f);var x=f;x._p=new Promise(function(R,z){x.onload=R,x.onerror=z}),Ui(f,"link",r),a.instance=f}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=ru.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var Hc=0;function By(t,n){return t.stylesheets&&t.count===0&&Vc(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var r=setTimeout(function(){if(t.stylesheets&&Vc(t,t.stylesheets),t.unsuspend){var f=t.unsuspend;t.unsuspend=null,f()}},6e4+n);0<t.imgBytes&&Hc===0&&(Hc=62500*ny());var u=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Vc(t,t.stylesheets),t.unsuspend)){var f=t.unsuspend;t.unsuspend=null,f()}},(t.imgBytes>Hc?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(r),clearTimeout(u)}}:null}function Rv(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)Vc(t,t.stylesheets);else if(t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}}}function ru(){this.count--,Rv(this)}function Fy(){this.imgCount--,Rv(this)}var Gc=null;function Vc(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Gc=new Map,n.forEach(Hy,t),Gc=null,ru.call(t))}function Hy(t,n){if(!(n.state.loading&4)){var a=Gc.get(t);if(a)var r=a.get(null);else{a=new Map,Gc.set(t,a);for(var u=t.querySelectorAll("link[data-precedence],style[data-precedence]"),f=0;f<u.length;f++){var x=u[f];(x.nodeName==="LINK"||x.getAttribute("media")!=="not all")&&(a.set(x.dataset.precedence,x),r=x)}r&&a.set(null,r)}u=n.instance,x=u.getAttribute("data-precedence"),f=a.get(x)||r,f===r&&a.set(null,u),a.set(x,u),this.count++,r=ru.bind(this),u.addEventListener("load",r),u.addEventListener("error",r),f?f.parentNode.insertBefore(u,f.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(u,t.firstChild)),n.state.loading|=4}}var Yo={$$typeof:Q,Provider:null,Consumer:null,_currentValue:dn,_currentValue2:dn,_threadCount:0};function Gy(t,n,a,r,u,f,x,R,z){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=ja(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ja(0),this.hiddenUpdates=ja(null),this.identifierPrefix=r,this.onUncaughtError=u,this.onCaughtError=f,this.onRecoverableError=x,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=z,this.transitionTypes=null,this.incompleteTransitions=new Map}function Cv(t,n,a,r,u,f,x,R,z,$,ht,Tt){return t=new Gy(t,n,a,x,z,$,ht,Tt,R),n=1,f===!0&&(n|=24),f=oa(3,null,null,n),t.current=f,f.stateNode=t,n=ch(),n.refCount++,t.pooledCache=n,n.refCount++,f.memoizedState={element:r,isDehydrated:a,cache:n},ph(f),t}function wv(t){return t?(t=xo,t):xo}function Dv(t,n,a,r,u,f){u=wv(u),r.context===null?r.context=u:r.pendingContext=u,r=sr(n),r.payload={element:a},f=f===void 0?null:f,f!==null&&(r.callback=f),a=rr(t,r,n),a!==null&&(fa(a,t,n),Il(a,t,n))}function Uv(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function Qd(t,n){Uv(t,n),(t=t.alternate)&&Uv(t,n)}function Nv(t){if(t.tag===13||t.tag===31){var n=Ir(t,67108864);n!==null&&fa(n,t,67108864),Qd(t,67108864)}}function Lv(t){if(t.tag===13||t.tag===31){var n=Ea();n=Ts(n);var a=Ir(t,n);a!==null&&fa(a,t,n),Qd(t,n)}}var Zo=!0;function Vy(t,n,a,r){var u=gt.T;gt.T=null;var f=Nt.p;try{Nt.p=2,Jd(t,n,a,r)}finally{Nt.p=f,gt.T=u}}function Xy(t,n,a,r){var u=gt.T;gt.T=null;var f=Nt.p;try{Nt.p=8,Jd(t,n,a,r)}finally{Nt.p=f,gt.T=u}}function Jd(t,n,a,r){if(Zo){var u=jd(r);if(u===null)Nd(t,n,r,Xc,a),Pv(t,r);else if(Wy(u,t,n,a,r))r.stopPropagation();else if(Pv(t,r),n&4&&-1<ky.indexOf(t)){for(;u!==null;){var f=xe(u);if(f!==null)switch(f.tag){case 3:if(f=f.stateNode,f.current.memoizedState.isDehydrated){var x=ma(f.pendingLanes);if(x!==0){var R=f;for(R.pendingLanes|=2,R.entangledLanes|=2;x;){var z=1<<31-Re(x);R.entanglements[1]|=z,x&=~z}fs(f),(Mn&6)===0&&(Cc=Kt()+500,$l(0))}}break;case 31:case 13:R=Ir(f,2),R!==null&&fa(R,f,2),Uc(),Qd(f,2)}if(f=jd(r),f===null&&Nd(t,n,r,Xc,a),f===u)break;u=f}u!==null&&r.stopPropagation()}else Nd(t,n,r,null,a)}}function jd(t){return t=re(t),$d(t)}var Xc=null;function $d(t){if(Xc=null,t=Me(t),t!==null){var n=c(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=h(n),t!==null)return t;t=null}else if(a===31){if(t=d(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return Xc=t,null}function Ov(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(ge()){case Ae:return 2;case q:return 8;case Lt:case St:return 32;case Pt:return 268435456;default:return 32}default:return 32}}var tp=!1,vr=null,xr=null,Sr=null,ou=new Map,lu=new Map,Mr=[],ky="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Pv(t,n){switch(t){case"focusin":case"focusout":vr=null;break;case"dragenter":case"dragleave":xr=null;break;case"mouseover":case"mouseout":Sr=null;break;case"pointerover":case"pointerout":ou.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":lu.delete(n.pointerId)}}function uu(t,n,a,r,u,f){return t===null||t.nativeEvent!==f?(t={blockedOn:n,domEventName:a,eventSystemFlags:r,nativeEvent:f,targetContainers:[u]},n!==null&&(n=xe(n),n!==null&&Nv(n)),t):(t.eventSystemFlags|=r,n=t.targetContainers,u!==null&&n.indexOf(u)===-1&&n.push(u),t)}function Wy(t,n,a,r,u){switch(n){case"focusin":return vr=uu(vr,t,n,a,r,u),!0;case"dragenter":return xr=uu(xr,t,n,a,r,u),!0;case"mouseover":return Sr=uu(Sr,t,n,a,r,u),!0;case"pointerover":var f=u.pointerId;return ou.set(f,uu(ou.get(f)||null,t,n,a,r,u)),!0;case"gotpointercapture":return f=u.pointerId,lu.set(f,uu(lu.get(f)||null,t,n,a,r,u)),!0}return!1}function zv(t){var n=Me(t.target);if(n!==null){var a=c(n);if(a!==null){if(n=a.tag,n===13){if(n=h(a),n!==null){t.blockedOn=n,aa(t.priority,function(){Lv(a)});return}}else if(n===31){if(n=d(a),n!==null){t.blockedOn=n,aa(t.priority,function(){Lv(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function kc(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=jd(t.nativeEvent);if(a===null){a=t.nativeEvent;var r=new a.constructor(a.type,a);Ee=r,a.target.dispatchEvent(r),Ee=null}else return n=xe(a),n!==null&&Nv(n),t.blockedOn=a,!1;n.shift()}return!0}function Iv(t,n,a){kc(t)&&a.delete(n)}function qy(){tp=!1,vr!==null&&kc(vr)&&(vr=null),xr!==null&&kc(xr)&&(xr=null),Sr!==null&&kc(Sr)&&(Sr=null),ou.forEach(Iv),lu.forEach(Iv)}function Wc(t,n){t.blockedOn===n&&(t.blockedOn=null,tp||(tp=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,qy)))}var qc=null;function Bv(t){qc!==t&&(qc=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){qc===t&&(qc=null);for(var n=0;n<t.length;n+=3){var a=t[n],r=t[n+1],u=t[n+2];if(typeof r!="function"){if($d(r||a)===null)continue;break}var f=xe(a);f!==null&&(t.splice(n,3),n-=3,Ph(f,{pending:!0,data:u,method:a.method,action:r},r,u))}}))}function Ko(t){function n(z){return Wc(z,t)}vr!==null&&Wc(vr,t),xr!==null&&Wc(xr,t),Sr!==null&&Wc(Sr,t),ou.forEach(n),lu.forEach(n);for(var a=0;a<Mr.length;a++){var r=Mr[a];r.blockedOn===t&&(r.blockedOn=null)}for(;0<Mr.length&&(a=Mr[0],a.blockedOn===null);)zv(a),a.blockedOn===null&&Mr.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(r=0;r<a.length;r+=3){var u=a[r],f=a[r+1],x=u[H]||null;if(typeof f=="function")x||Bv(a);else if(x){var R=null;if(f&&f.hasAttribute("formAction")){if(u=f,x=f[H]||null)R=x.formAction;else if($d(u)!==null)continue}else R=x.action;typeof R=="function"?a[r+1]=R:(a.splice(r,3),r-=3),Bv(a)}}}function Fv(){function t(f){f.canIntercept&&f.info==="react-transition"&&f.intercept({handler:function(){return new Promise(function(x){return u=x})},focusReset:"manual",scroll:"manual"})}function n(){u!==null&&(u(),u=null),r||setTimeout(a,20)}function a(){if(!r&&!navigation.transition){var f=navigation.currentEntry;f&&f.url!=null&&navigation.navigate(f.url,{state:f.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,u=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){r=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),u!==null&&(u(),u=null)}}}function ep(t){this._internalRoot=t}Yc.prototype.render=ep.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(s(409));var a=n.current,r=Ea();Dv(a,r,t,n,null,null)},Yc.prototype.unmount=ep.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;Dv(t.current,2,null,t,null,null),Uc(),n[ft]=null}};function Yc(t){this._internalRoot=t}Yc.prototype.unstable_scheduleHydration=function(t){if(t){var n=js();t={blockedOn:null,target:t,priority:n};for(var a=0;a<Mr.length&&n!==0&&n<Mr[a].priority;a++);Mr.splice(a,0,t),a===0&&zv(t)}};var Hv=e.version;if(Hv!=="19.3.1")throw Error(s(527,Hv,"19.3.1"));Nt.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(s(188)):(t=Object.keys(t).join(","),Error(s(268,t)));return t=p(n),t=t!==null?v(t):null,t=t===null?null:t.stateNode,t};var Yy={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:gt,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Zc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Zc.isDisabled&&Zc.supportsFiber)try{oe=Zc.inject(Yy),Wt=Zc}catch{}}return fu.createRoot=function(t,n){if(!l(t))throw Error(s(299));var a=!1,r="",u=wg,f=Dg,x=Ug;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onUncaughtError!==void 0&&(u=n.onUncaughtError),n.onCaughtError!==void 0&&(f=n.onCaughtError),n.onRecoverableError!==void 0&&(x=n.onRecoverableError)),n=Cv(t,1,!1,null,null,a,r,null,u,f,x,Fv),t[ft]=n.current,Ud(t),new ep(n)},fu.hydrateRoot=function(t,n,a){if(!l(t))throw Error(s(299));var r=!1,u="",f=wg,x=Dg,R=Ug,z=null;return a!=null&&(a.unstable_strictMode===!0&&(r=!0),a.identifierPrefix!==void 0&&(u=a.identifierPrefix),a.onUncaughtError!==void 0&&(f=a.onUncaughtError),a.onCaughtError!==void 0&&(x=a.onCaughtError),a.onRecoverableError!==void 0&&(R=a.onRecoverableError),a.formState!==void 0&&(z=a.formState)),n=Cv(t,1,!0,n,a??null,r,u,z,f,x,R,Fv),n.context=wv(null),a=n.current,r=Ea(),r=Ts(r),u=sr(r),u.callback=null,rr(a,u,r),a=r,n.current.lanes=a,yi(n,a),fs(n),t[ft]=n.current,Ud(t),new Yc(n)},fu.version="19.3.1",fu}var Qv;function iE(){if(Qv)return ap.exports;Qv=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),ap.exports=nE(),ap.exports}var aE=iE();const Nm="186",sE=0,Jv=1,rE=2,Ef=1,oE=2,xu=3,uo=0,da=1,Ws=2,vs=0,Mu=1,ha=2,jv=3,$v=4,lE=5,ul=100,uE=101,cE=102,fE=103,hE=104,dE=200,pE=201,mE=202,gE=203,tS=204,eS=205,_E=206,vE=207,xE=208,SE=209,ME=210,yE=211,EE=212,bE=213,TE=214,Xp=0,kp=1,Wp=2,bu=3,qp=4,Yp=5,Zp=6,Kp=7,nS=0,AE=1,RE=2,xs=0,iS=1,aS=2,sS=3,rS=4,oS=5,lS=6,uS=7,cS=300,co=301,pl=302,lp=303,up=304,Gf=306,Qp=1e3,qs=1001,Jp=1002,Li=1003,CE=1004,Kc=1005,hi=1006,cp=1007,ro=1008,Fa=1009,fS=1010,hS=1011,Tu=1012,Lm=1013,Ss=1014,gs=1015,pa=1016,Om=1017,Pm=1018,Au=1020,dS=35902,pS=35899,mS=1021,gS=1022,Qa=1023,Zs=1026,oo=1027,_S=1028,zm=1029,fo=1030,Im=1031,Bm=1033,bf=33776,Tf=33777,Af=33778,Rf=33779,jp=35840,$p=35841,tm=35842,em=35843,nm=36196,im=37492,am=37496,sm=37488,rm=37489,Uf=37490,om=37491,lm=37808,um=37809,cm=37810,fm=37811,hm=37812,dm=37813,pm=37814,mm=37815,gm=37816,_m=37817,vm=37818,xm=37819,Sm=37820,Mm=37821,ym=36492,Em=36494,bm=36495,Tm=36283,Am=36284,Nf=36285,Rm=36286,wE=3200,tx=0,DE=1,Ur="",Ia="srgb",Lf="srgb-linear",Of="linear",Bn="srgb",fp=7680,UE=519,NE=512,LE=513,OE=514,Fm=515,PE=516,zE=517,Hm=518,IE=519,BE=35044,ex="300 es",_s=2e3,Pf=2001;function FE(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function zf(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function HE(){const o=zf("canvas");return o.style.display="block",o}const nx={};function ix(...o){const e="THREE."+o.shift();console.log(e,...o)}function vS(o){const e=o[0];if(typeof e=="string"&&e.startsWith("TSL:")){const i=o[1];i&&i.isStackTrace?o[0]+=" "+i.getLocation():o[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return o}function Te(...o){o=vS(o);const e="THREE."+o.shift();{const i=o[0];i&&i.isStackTrace?console.warn(i.getError(e)):console.warn(e,...o)}}function _n(...o){o=vS(o);const e="THREE."+o.shift();{const i=o[0];i&&i.isStackTrace?console.error(i.getError(e)):console.error(e,...o)}}function hl(...o){const e=o.join(" ");e in nx||(nx[e]=!0,Te(...o))}function GE(o,e,i){return new Promise(function(s,l){function c(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:l();break;case o.TIMEOUT_EXPIRED:setTimeout(c,i);break;default:s()}}setTimeout(c,i)})}const VE={[Xp]:kp,[Wp]:Zp,[qp]:Kp,[bu]:Yp,[kp]:Xp,[Zp]:Wp,[Kp]:qp,[Yp]:bu};class po{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[e]===void 0&&(s[e]=[]),s[e].indexOf(i)===-1&&s[e].push(i)}hasEventListener(e,i){const s=this._listeners;return s===void 0?!1:s[e]!==void 0&&s[e].indexOf(i)!==-1}removeEventListener(e,i){const s=this._listeners;if(s===void 0)return;const l=s[e];if(l!==void 0){const c=l.indexOf(i);c!==-1&&l.splice(c,1)}}dispatchEvent(e){const i=this._listeners;if(i===void 0)return;const s=i[e.type];if(s!==void 0){e.target=this;const l=s.slice(0);for(let c=0,h=l.length;c<h;c++)l[c].call(this,e);e.target=null}}}const Fi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let ax=1234567;const yu=Math.PI/180,Ru=180/Math.PI;function _l(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(Fi[o&255]+Fi[o>>8&255]+Fi[o>>16&255]+Fi[o>>24&255]+"-"+Fi[e&255]+Fi[e>>8&255]+"-"+Fi[e>>16&15|64]+Fi[e>>24&255]+"-"+Fi[i&63|128]+Fi[i>>8&255]+"-"+Fi[i>>16&255]+Fi[i>>24&255]+Fi[s&255]+Fi[s>>8&255]+Fi[s>>16&255]+Fi[s>>24&255]).toLowerCase()}function on(o,e,i){return Math.max(e,Math.min(i,o))}function Gm(o,e){return(o%e+e)%e}function XE(o,e,i,s,l){return s+(o-e)*(l-s)/(i-e)}function kE(o,e,i){return o!==e?(i-o)/(e-o):0}function Eu(o,e,i){return(1-i)*o+i*e}function WE(o,e,i,s){return Eu(o,e,1-Math.exp(-i*s))}function qE(o,e=1){return e-Math.abs(Gm(o,e*2)-e)}function YE(o,e,i){return o<=e?0:o>=i?1:(o=(o-e)/(i-e),o*o*(3-2*o))}function ZE(o,e,i){return o<=e?0:o>=i?1:(o=(o-e)/(i-e),o*o*o*(o*(o*6-15)+10))}function KE(o,e){return o+Math.floor(Math.random()*(e-o+1))}function QE(o,e){return o+Math.random()*(e-o)}function JE(o){return o*(.5-Math.random())}function jE(o){o!==void 0&&(ax=o);let e=ax+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function $E(o){return o*yu}function tb(o){return o*Ru}function eb(o){return o>0&&Number.isInteger(o)&&2**Math.round(Math.log2(o))===o}function nb(o){return Math.pow(2,Math.ceil(Math.log(o)/Math.LN2))}function ib(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function ab(o,e,i,s,l){const c=Math.cos,h=Math.sin,d=c(i/2),g=h(i/2),p=c((e+s)/2),v=h((e+s)/2),m=c((e-s)/2),_=h((e-s)/2),M=c((s-e)/2),T=h((s-e)/2);switch(l){case"XYX":o.set(d*v,g*m,g*_,d*p);break;case"YZY":o.set(g*_,d*v,g*m,d*p);break;case"ZXZ":o.set(g*m,g*_,d*v,d*p);break;case"XZX":o.set(d*v,g*T,g*M,d*p);break;case"YXY":o.set(g*M,d*v,g*T,d*p);break;case"ZYZ":o.set(g*T,g*M,d*v,d*p);break;default:Te("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+l)}}function cl(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:case Uint8ClampedArray:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function ta(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}const hp={DEG2RAD:yu,RAD2DEG:Ru,generateUUID:_l,clamp:on,euclideanModulo:Gm,mapLinear:XE,inverseLerp:kE,lerp:Eu,damp:WE,pingpong:qE,smoothstep:YE,smootherstep:ZE,randInt:KE,randFloat:QE,randFloatSpread:JE,seededRandom:jE,degToRad:$E,radToDeg:tb,isPowerOfTwo:eb,ceilPowerOfTwo:nb,floorPowerOfTwo:ib,setQuaternionFromProperEuler:ab,normalize:ta,denormalize:cl},qm=class qm{constructor(e=0,i=0){this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,s=this.y,l=e.elements;return this.x=l[0]*i+l[3]*s+l[6],this.y=l[1]*i+l[4]*s+l[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=on(this.x,e.x,i.x),this.y=on(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=on(this.x,e,i),this.y=on(this.y,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(on(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(on(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y;return i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const s=Math.cos(i),l=Math.sin(i),c=this.x-e.x,h=this.y-e.y;return this.x=c*s-h*l+e.x,this.y=c*l+h*s+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};qm.prototype.isVector2=!0;let Pe=qm;class vl{constructor(e=0,i=0,s=0,l=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=s,this._w=l}static slerpFlat(e,i,s,l,c,h,d){let g=s[l+0],p=s[l+1],v=s[l+2],m=s[l+3],_=c[h+0],M=c[h+1],T=c[h+2],C=c[h+3];if(m!==C||g!==_||p!==M||v!==T){let y=g*_+p*M+v*T+m*C;y<0&&(_=-_,M=-M,T=-T,C=-C,y=-y);let S=1-d;if(y<.9995){const P=Math.acos(y),B=Math.sin(P);S=Math.sin(S*P)/B,d=Math.sin(d*P)/B,g=g*S+_*d,p=p*S+M*d,v=v*S+T*d,m=m*S+C*d}else{g=g*S+_*d,p=p*S+M*d,v=v*S+T*d,m=m*S+C*d;const P=1/Math.sqrt(g*g+p*p+v*v+m*m);g*=P,p*=P,v*=P,m*=P}}e[i]=g,e[i+1]=p,e[i+2]=v,e[i+3]=m}static multiplyQuaternionsFlat(e,i,s,l,c,h){const d=s[l],g=s[l+1],p=s[l+2],v=s[l+3],m=c[h],_=c[h+1],M=c[h+2],T=c[h+3];return e[i]=d*T+v*m+g*M-p*_,e[i+1]=g*T+v*_+p*m-d*M,e[i+2]=p*T+v*M+d*_-g*m,e[i+3]=v*T-d*m-g*_-p*M,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,s,l){return this._x=e,this._y=i,this._z=s,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const s=e._x,l=e._y,c=e._z,h=e._order,d=Math.cos,g=Math.sin,p=d(s/2),v=d(l/2),m=d(c/2),_=g(s/2),M=g(l/2),T=g(c/2);switch(h){case"XYZ":this._x=_*v*m+p*M*T,this._y=p*M*m-_*v*T,this._z=p*v*T+_*M*m,this._w=p*v*m-_*M*T;break;case"YXZ":this._x=_*v*m+p*M*T,this._y=p*M*m-_*v*T,this._z=p*v*T-_*M*m,this._w=p*v*m+_*M*T;break;case"ZXY":this._x=_*v*m-p*M*T,this._y=p*M*m+_*v*T,this._z=p*v*T+_*M*m,this._w=p*v*m-_*M*T;break;case"ZYX":this._x=_*v*m-p*M*T,this._y=p*M*m+_*v*T,this._z=p*v*T-_*M*m,this._w=p*v*m+_*M*T;break;case"YZX":this._x=_*v*m+p*M*T,this._y=p*M*m+_*v*T,this._z=p*v*T-_*M*m,this._w=p*v*m-_*M*T;break;case"XZY":this._x=_*v*m-p*M*T,this._y=p*M*m-_*v*T,this._z=p*v*T+_*M*m,this._w=p*v*m+_*M*T;break;default:Te("Quaternion: .setFromEuler() encountered an unknown order: "+h)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const s=i/2,l=Math.sin(s);return this._x=e.x*l,this._y=e.y*l,this._z=e.z*l,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,s=i[0],l=i[4],c=i[8],h=i[1],d=i[5],g=i[9],p=i[2],v=i[6],m=i[10],_=s+d+m;if(_>0){const M=.5/Math.sqrt(_+1);this._w=.25/M,this._x=(v-g)*M,this._y=(c-p)*M,this._z=(h-l)*M}else if(s>d&&s>m){const M=2*Math.sqrt(1+s-d-m);this._w=(v-g)/M,this._x=.25*M,this._y=(l+h)/M,this._z=(c+p)/M}else if(d>m){const M=2*Math.sqrt(1+d-s-m);this._w=(c-p)/M,this._x=(l+h)/M,this._y=.25*M,this._z=(g+v)/M}else{const M=2*Math.sqrt(1+m-s-d);this._w=(h-l)/M,this._x=(c+p)/M,this._y=(g+v)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let s=e.dot(i)+1;return s<1e-8?(s=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=s):(this._x=0,this._y=-e.z,this._z=e.y,this._w=s)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=s),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(on(this.dot(e),-1,1)))}rotateTowards(e,i){const s=this.angleTo(e);if(s===0)return this;const l=Math.min(1,i/s);return this.slerp(e,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const s=e._x,l=e._y,c=e._z,h=e._w,d=i._x,g=i._y,p=i._z,v=i._w;return this._x=s*v+h*d+l*p-c*g,this._y=l*v+h*g+c*d-s*p,this._z=c*v+h*p+s*g-l*d,this._w=h*v-s*d-l*g-c*p,this._onChangeCallback(),this}slerp(e,i){let s=e._x,l=e._y,c=e._z,h=e._w,d=this.dot(e);d<0&&(s=-s,l=-l,c=-c,h=-h,d=-d);let g=1-i;if(d<.9995){const p=Math.acos(d),v=Math.sin(p);g=Math.sin(g*p)/v,i=Math.sin(i*p)/v,this._x=this._x*g+s*i,this._y=this._y*g+l*i,this._z=this._z*g+c*i,this._w=this._w*g+h*i,this._onChangeCallback()}else this._x=this._x*g+s*i,this._y=this._y*g+l*i,this._z=this._z*g+c*i,this._w=this._w*g+h*i,this.normalize();return this}slerpQuaternions(e,i,s){return this.copy(e).slerp(i,s)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),s=Math.random(),l=Math.sqrt(1-s),c=Math.sqrt(s);return this.set(l*Math.sin(e),l*Math.cos(e),c*Math.sin(i),c*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Ym=class Ym{constructor(e=0,i=0,s=0){this.x=e,this.y=i,this.z=s}set(e,i,s){return s===void 0&&(s=this.z),this.x=e,this.y=i,this.z=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(sx.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(sx.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,s=this.y,l=this.z,c=e.elements;return this.x=c[0]*i+c[3]*s+c[6]*l,this.y=c[1]*i+c[4]*s+c[7]*l,this.z=c[2]*i+c[5]*s+c[8]*l,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,c=e.elements,h=1/(c[3]*i+c[7]*s+c[11]*l+c[15]);return this.x=(c[0]*i+c[4]*s+c[8]*l+c[12])*h,this.y=(c[1]*i+c[5]*s+c[9]*l+c[13])*h,this.z=(c[2]*i+c[6]*s+c[10]*l+c[14])*h,this}applyQuaternion(e){const i=this.x,s=this.y,l=this.z,c=e.x,h=e.y,d=e.z,g=e.w,p=2*(h*l-d*s),v=2*(d*i-c*l),m=2*(c*s-h*i);return this.x=i+g*p+h*m-d*v,this.y=s+g*v+d*p-c*m,this.z=l+g*m+c*v-h*p,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,s=this.y,l=this.z,c=e.elements;return this.x=c[0]*i+c[4]*s+c[8]*l,this.y=c[1]*i+c[5]*s+c[9]*l,this.z=c[2]*i+c[6]*s+c[10]*l,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=on(this.x,e.x,i.x),this.y=on(this.y,e.y,i.y),this.z=on(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=on(this.x,e,i),this.y=on(this.y,e,i),this.z=on(this.z,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(on(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const s=e.x,l=e.y,c=e.z,h=i.x,d=i.y,g=i.z;return this.x=l*g-c*d,this.y=c*h-s*g,this.z=s*d-l*h,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const s=e.dot(this)/i;return this.copy(e).multiplyScalar(s)}projectOnPlane(e){return dp.copy(this).projectOnVector(e),this.sub(dp)}reflect(e){return this.sub(dp.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(on(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y,l=this.z-e.z;return i*i+s*s+l*l}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,s){const l=Math.sin(i)*e;return this.x=l*Math.sin(s),this.y=Math.cos(i)*e,this.z=l*Math.cos(s),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,s){return this.x=e*Math.sin(i),this.y=s,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),s=this.setFromMatrixColumn(e,1).length(),l=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=s,this.z=l,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,s=Math.sqrt(1-i*i);return this.x=s*Math.cos(e),this.y=i,this.z=s*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ym.prototype.isVector3=!0;let it=Ym;const dp=new it,sx=new vl,Zm=class Zm{constructor(e,i,s,l,c,h,d,g,p){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,s,l,c,h,d,g,p)}set(e,i,s,l,c,h,d,g,p){const v=this.elements;return v[0]=e,v[1]=l,v[2]=d,v[3]=i,v[4]=c,v[5]=g,v[6]=s,v[7]=h,v[8]=p,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],this}extractBasis(e,i,s){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,c=this.elements,h=s[0],d=s[3],g=s[6],p=s[1],v=s[4],m=s[7],_=s[2],M=s[5],T=s[8],C=l[0],y=l[3],S=l[6],P=l[1],B=l[4],w=l[7],U=l[2],D=l[5],L=l[8];return c[0]=h*C+d*P+g*U,c[3]=h*y+d*B+g*D,c[6]=h*S+d*w+g*L,c[1]=p*C+v*P+m*U,c[4]=p*y+v*B+m*D,c[7]=p*S+v*w+m*L,c[2]=_*C+M*P+T*U,c[5]=_*y+M*B+T*D,c[8]=_*S+M*w+T*L,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[1],l=e[2],c=e[3],h=e[4],d=e[5],g=e[6],p=e[7],v=e[8];return i*h*v-i*d*p-s*c*v+s*d*g+l*c*p-l*h*g}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],c=e[3],h=e[4],d=e[5],g=e[6],p=e[7],v=e[8],m=v*h-d*p,_=d*g-v*c,M=p*c-h*g,T=i*m+s*_+l*M;if(T===0)return this.set(0,0,0,0,0,0,0,0,0);const C=1/T;return e[0]=m*C,e[1]=(l*p-v*s)*C,e[2]=(d*s-l*h)*C,e[3]=_*C,e[4]=(v*i-l*g)*C,e[5]=(l*c-d*i)*C,e[6]=M*C,e[7]=(s*g-p*i)*C,e[8]=(h*i-s*c)*C,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,s,l,c,h,d){const g=Math.cos(c),p=Math.sin(c);return this.set(s*g,s*p,-s*(g*h+p*d)+h+e,-l*p,l*g,-l*(-p*h+g*d)+d+i,0,0,1),this}scale(e,i){return hl("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(pp.makeScale(e,i)),this}rotate(e){return hl("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(pp.makeRotation(-e)),this}translate(e,i){return hl("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(pp.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,s,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<9;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<9;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Zm.prototype.isMatrix3=!0;let Ne=Zm;const pp=new Ne,rx=new Ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ox=new Ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function sb(){const o={enabled:!0,workingColorSpace:Lf,spaces:{},convert:function(l,c,h){return this.enabled===!1||c===h||!c||!h||(this.spaces[c].transfer===Bn&&(l.r=Ys(l.r),l.g=Ys(l.g),l.b=Ys(l.b)),this.spaces[c].primaries!==this.spaces[h].primaries&&(l.applyMatrix3(this.spaces[c].toXYZ),l.applyMatrix3(this.spaces[h].fromXYZ)),this.spaces[h].transfer===Bn&&(l.r=dl(l.r),l.g=dl(l.g),l.b=dl(l.b))),l},workingToColorSpace:function(l,c){return this.convert(l,this.workingColorSpace,c)},colorSpaceToWorking:function(l,c){return this.convert(l,c,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===Ur?Of:this.spaces[l].transfer},getToneMappingMode:function(l){return this.spaces[l].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(l,c=this.workingColorSpace){return l.fromArray(this.spaces[c].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,c,h){return l.copy(this.spaces[c].toXYZ).multiply(this.spaces[h].fromXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(l,c){return hl("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),o.workingToColorSpace(l,c)},toWorkingColorSpace:function(l,c){return hl("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),o.colorSpaceToWorking(l,c)}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],s=[.3127,.329];return o.define({[Lf]:{primaries:e,whitePoint:s,transfer:Of,toXYZ:rx,fromXYZ:ox,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:Ia},outputColorSpaceConfig:{drawingBufferColorSpace:Ia}},[Ia]:{primaries:e,whitePoint:s,transfer:Bn,toXYZ:rx,fromXYZ:ox,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:Ia}}}),o}const hn=sb();function Ys(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function dl(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let Qo;class rb{static getDataURL(e,i="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let s;if(e instanceof HTMLCanvasElement)s=e;else{Qo===void 0&&(Qo=zf("canvas")),Qo.width=e.width,Qo.height=e.height;const l=Qo.getContext("2d");e instanceof ImageData?l.putImageData(e,0,0):l.drawImage(e,0,0,e.width,e.height),s=Qo}return s.toDataURL(i)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=zf("canvas");i.width=e.width,i.height=e.height;const s=i.getContext("2d");s.drawImage(e,0,0,e.width,e.height);const l=s.getImageData(0,0,e.width,e.height),c=l.data;for(let h=0;h<c.length;h++)c[h]=Ys(c[h]/255)*255;return s.putImageData(l,0,0),i}else if(e.data){const i=e.data.slice(0);for(let s=0;s<i.length;s++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[s]=Math.floor(Ys(i[s]/255)*255):i[s]=Ys(i[s]);return{data:i,width:e.width,height:e.height}}else return Te("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let ob=0;class Vm{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ob++}),this.uuid=_l(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const i=this.data;return typeof HTMLVideoElement<"u"&&i instanceof HTMLVideoElement?e.set(i.videoWidth,i.videoHeight,0):typeof VideoFrame<"u"&&i instanceof VideoFrame?e.set(i.displayWidth,i.displayHeight,0):i!==null?e.set(i.width,i.height,i.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const s={uuid:this.uuid,url:""},l=this.data;if(l!==null){let c;if(Array.isArray(l)){c=[];for(let h=0,d=l.length;h<d;h++)l[h].isDataTexture?c.push(mp(l[h].image)):c.push(mp(l[h]))}else c=mp(l);s.url=c}return i||(e.images[this.uuid]=s),s}}function mp(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?rb.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(Te("Texture: Unable to serialize Texture."),{})}let lb=0;const gp=new it;class Vi extends po{constructor(e=Vi.DEFAULT_IMAGE,i=Vi.DEFAULT_MAPPING,s=qs,l=qs,c=hi,h=ro,d=Qa,g=Fa,p=Vi.DEFAULT_ANISOTROPY,v=Ur){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lb++}),this.uuid=_l(),this.name="",this.source=new Vm(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=s,this.wrapT=l,this.magFilter=c,this.minFilter=h,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=g,this.offset=new Pe(0,0),this.repeat=new Pe(1,1),this.center=new Pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ne,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=v,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(gp).x}get height(){return this.source.getSize(gp).y}get depth(){return this.source.getSize(gp).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const i in e){const s=e[i];if(s===void 0){Te(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){Te(`Texture.setValues(): property '${i}' does not exist.`);continue}l&&s&&l.isVector2&&s.isVector2||l&&s&&l.isVector3&&s.isVector3||l&&s&&l.isMatrix3&&s.isMatrix3?l.copy(s):this[i]=s}}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const s={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),i||(e.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==cS)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Qp:e.x=e.x-Math.floor(e.x);break;case qs:e.x=e.x<0?0:1;break;case Jp:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Qp:e.y=e.y-Math.floor(e.y);break;case qs:e.y=e.y<0?0:1;break;case Jp:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Vi.DEFAULT_IMAGE=null;Vi.DEFAULT_MAPPING=cS;Vi.DEFAULT_ANISOTROPY=1;const Km=class Km{constructor(e=0,i=0,s=0,l=1){this.x=e,this.y=i,this.z=s,this.w=l}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,s,l){return this.x=e,this.y=i,this.z=s,this.w=l,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,c=this.w,h=e.elements;return this.x=h[0]*i+h[4]*s+h[8]*l+h[12]*c,this.y=h[1]*i+h[5]*s+h[9]*l+h[13]*c,this.z=h[2]*i+h[6]*s+h[10]*l+h[14]*c,this.w=h[3]*i+h[7]*s+h[11]*l+h[15]*c,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,s,l,c;const g=e.elements,p=g[0],v=g[4],m=g[8],_=g[1],M=g[5],T=g[9],C=g[2],y=g[6],S=g[10];if(Math.abs(v-_)<.01&&Math.abs(m-C)<.01&&Math.abs(T-y)<.01){if(Math.abs(v+_)<.1&&Math.abs(m+C)<.1&&Math.abs(T+y)<.1&&Math.abs(p+M+S-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const B=(p+1)/2,w=(M+1)/2,U=(S+1)/2,D=(v+_)/4,L=(m+C)/4,b=(T+y)/4;return B>w&&B>U?B<.01?(s=0,l=.707106781,c=.707106781):(s=Math.sqrt(B),l=D/s,c=L/s):w>U?w<.01?(s=.707106781,l=0,c=.707106781):(l=Math.sqrt(w),s=D/l,c=b/l):U<.01?(s=.707106781,l=.707106781,c=0):(c=Math.sqrt(U),s=L/c,l=b/c),this.set(s,l,c,i),this}let P=Math.sqrt((y-T)*(y-T)+(m-C)*(m-C)+(_-v)*(_-v));return Math.abs(P)<.001&&(P=1),this.x=(y-T)/P,this.y=(m-C)/P,this.z=(_-v)/P,this.w=Math.acos((p+M+S-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=on(this.x,e.x,i.x),this.y=on(this.y,e.y,i.y),this.z=on(this.z,e.z,i.z),this.w=on(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=on(this.x,e,i),this.y=on(this.y,e,i),this.z=on(this.z,e,i),this.w=on(this.w,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(on(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this.w=e.w+(i.w-e.w)*s,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Km.prototype.isVector4=!0;let ni=Km;class ub extends po{constructor(e=1,i=1,s={}){super(),s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:hi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},s),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=s.depth,this.scissor=new ni(0,0,e,i),this.scissorTest=!1,this.viewport=new ni(0,0,e,i),this.textures=[];const l={width:e,height:i,depth:s.depth},c=new Vi(l),h=s.count;for(let d=0;d<h;d++)this.textures[d]=c.clone(),this.textures[d].isRenderTargetTexture=!0,this.textures[d].renderTarget=this;this._setTextureOptions(s),this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveColorBuffer=s.resolveColorBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this.storeMultisampledColorBuffer=s.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=s.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=s.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples,this.multiview=s.multiview,this.useArrayDepthTexture=s.useArrayDepthTexture}_setTextureOptions(e={}){const i={minFilter:hi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(i.mapping=e.mapping),e.wrapS!==void 0&&(i.wrapS=e.wrapS),e.wrapT!==void 0&&(i.wrapT=e.wrapT),e.wrapR!==void 0&&(i.wrapR=e.wrapR),e.magFilter!==void 0&&(i.magFilter=e.magFilter),e.minFilter!==void 0&&(i.minFilter=e.minFilter),e.format!==void 0&&(i.format=e.format),e.type!==void 0&&(i.type=e.type),e.anisotropy!==void 0&&(i.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(i.colorSpace=e.colorSpace),e.flipY!==void 0&&(i.flipY=e.flipY),e.generateMipmaps!==void 0&&(i.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(i.internalFormat=e.internalFormat);for(let s=0;s<this.textures.length;s++)this.textures[s].setValues(i)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,i,s=1){if(this.width!==e||this.height!==i||this.depth!==s){this.width=e,this.height=i,this.depth=s;for(let l=0,c=this.textures.length;l<c;l++)this.textures[l].image.width=e,this.textures[l].image.height=i,this.textures[l].image.depth=s,this.textures[l].isData3DTexture!==!0&&(this.textures[l].isArrayTexture=this.textures[l].image.depth>1);this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++){this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const l=Object.assign({},e.textures[i].image);this.textures[i].source=new Vm(l)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const i=e.depthTexture.clone();i.renderTarget=null,this.depthTexture=i}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class na extends ub{constructor(e=1,i=1,s={}){super(e,i,s),this.isWebGLRenderTarget=!0}}class xS extends Vi{constructor(e=null,i=1,s=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=Li,this.minFilter=Li,this.wrapR=qs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class cb extends Vi{constructor(e=null,i=1,s=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=Li,this.minFilter=Li,this.wrapR=qs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Hf=class Hf{constructor(e,i,s,l,c,h,d,g,p,v,m,_,M,T,C,y){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,s,l,c,h,d,g,p,v,m,_,M,T,C,y)}set(e,i,s,l,c,h,d,g,p,v,m,_,M,T,C,y){const S=this.elements;return S[0]=e,S[4]=i,S[8]=s,S[12]=l,S[1]=c,S[5]=h,S[9]=d,S[13]=g,S[2]=p,S[6]=v,S[10]=m,S[14]=_,S[3]=M,S[7]=T,S[11]=C,S[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Hf().fromArray(this.elements)}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],i[9]=s[9],i[10]=s[10],i[11]=s[11],i[12]=s[12],i[13]=s[13],i[14]=s[14],i[15]=s[15],this}copyPosition(e){const i=this.elements,s=e.elements;return i[12]=s[12],i[13]=s[13],i[14]=s[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,s){return this.determinantAffine()===0?(e.set(1,0,0),i.set(0,1,0),s.set(0,0,1),this):(e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this)}makeBasis(e,i,s){return this.set(e.x,i.x,s.x,0,e.y,i.y,s.y,0,e.z,i.z,s.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const i=this.elements,s=e.elements,l=1/Jo.setFromMatrixColumn(e,0).length(),c=1/Jo.setFromMatrixColumn(e,1).length(),h=1/Jo.setFromMatrixColumn(e,2).length();return i[0]=s[0]*l,i[1]=s[1]*l,i[2]=s[2]*l,i[3]=0,i[4]=s[4]*c,i[5]=s[5]*c,i[6]=s[6]*c,i[7]=0,i[8]=s[8]*h,i[9]=s[9]*h,i[10]=s[10]*h,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,s=e.x,l=e.y,c=e.z,h=Math.cos(s),d=Math.sin(s),g=Math.cos(l),p=Math.sin(l),v=Math.cos(c),m=Math.sin(c);if(e.order==="XYZ"){const _=h*v,M=h*m,T=d*v,C=d*m;i[0]=g*v,i[4]=-g*m,i[8]=p,i[1]=M+T*p,i[5]=_-C*p,i[9]=-d*g,i[2]=C-_*p,i[6]=T+M*p,i[10]=h*g}else if(e.order==="YXZ"){const _=g*v,M=g*m,T=p*v,C=p*m;i[0]=_+C*d,i[4]=T*d-M,i[8]=h*p,i[1]=h*m,i[5]=h*v,i[9]=-d,i[2]=M*d-T,i[6]=C+_*d,i[10]=h*g}else if(e.order==="ZXY"){const _=g*v,M=g*m,T=p*v,C=p*m;i[0]=_-C*d,i[4]=-h*m,i[8]=T+M*d,i[1]=M+T*d,i[5]=h*v,i[9]=C-_*d,i[2]=-h*p,i[6]=d,i[10]=h*g}else if(e.order==="ZYX"){const _=h*v,M=h*m,T=d*v,C=d*m;i[0]=g*v,i[4]=T*p-M,i[8]=_*p+C,i[1]=g*m,i[5]=C*p+_,i[9]=M*p-T,i[2]=-p,i[6]=d*g,i[10]=h*g}else if(e.order==="YZX"){const _=h*g,M=h*p,T=d*g,C=d*p;i[0]=g*v,i[4]=C-_*m,i[8]=T*m+M,i[1]=m,i[5]=h*v,i[9]=-d*v,i[2]=-p*v,i[6]=M*m+T,i[10]=_-C*m}else if(e.order==="XZY"){const _=h*g,M=h*p,T=d*g,C=d*p;i[0]=g*v,i[4]=-m,i[8]=p*v,i[1]=_*m+C,i[5]=h*v,i[9]=M*m-T,i[2]=T*m-M,i[6]=d*v,i[10]=C*m+_}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(fb,e,hb)}lookAt(e,i,s){const l=this.elements;return Ta.subVectors(e,i),Ta.lengthSq()===0&&(Ta.z=1),Ta.normalize(),Er.crossVectors(s,Ta),Er.lengthSq()===0&&(Math.abs(s.z)===1?Ta.x+=1e-4:Ta.z+=1e-4,Ta.normalize(),Er.crossVectors(s,Ta)),Er.normalize(),Qc.crossVectors(Ta,Er),l[0]=Er.x,l[4]=Qc.x,l[8]=Ta.x,l[1]=Er.y,l[5]=Qc.y,l[9]=Ta.y,l[2]=Er.z,l[6]=Qc.z,l[10]=Ta.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,c=this.elements,h=s[0],d=s[4],g=s[8],p=s[12],v=s[1],m=s[5],_=s[9],M=s[13],T=s[2],C=s[6],y=s[10],S=s[14],P=s[3],B=s[7],w=s[11],U=s[15],D=l[0],L=l[4],b=l[8],N=l[12],F=l[1],V=l[5],K=l[9],nt=l[13],k=l[2],Q=l[6],W=l[10],X=l[14],lt=l[3],et=l[7],dt=l[11],pt=l[15];return c[0]=h*D+d*F+g*k+p*lt,c[4]=h*L+d*V+g*Q+p*et,c[8]=h*b+d*K+g*W+p*dt,c[12]=h*N+d*nt+g*X+p*pt,c[1]=v*D+m*F+_*k+M*lt,c[5]=v*L+m*V+_*Q+M*et,c[9]=v*b+m*K+_*W+M*dt,c[13]=v*N+m*nt+_*X+M*pt,c[2]=T*D+C*F+y*k+S*lt,c[6]=T*L+C*V+y*Q+S*et,c[10]=T*b+C*K+y*W+S*dt,c[14]=T*N+C*nt+y*X+S*pt,c[3]=P*D+B*F+w*k+U*lt,c[7]=P*L+B*V+w*Q+U*et,c[11]=P*b+B*K+w*W+U*dt,c[15]=P*N+B*nt+w*X+U*pt,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[4],l=e[8],c=e[12],h=e[1],d=e[5],g=e[9],p=e[13],v=e[2],m=e[6],_=e[10],M=e[14],T=e[3],C=e[7],y=e[11],S=e[15],P=g*M-p*_,B=d*M-p*m,w=d*_-g*m,U=h*M-p*v,D=h*_-g*v,L=h*m-d*v;return i*(C*P-y*B+S*w)-s*(T*P-y*U+S*D)+l*(T*B-C*U+S*L)-c*(T*w-C*D+y*L)}determinantAffine(){const e=this.elements,i=e[0],s=e[4],l=e[8],c=e[1],h=e[5],d=e[9],g=e[2],p=e[6],v=e[10];return i*(h*v-d*p)-s*(c*v-d*g)+l*(c*p-h*g)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,s){const l=this.elements;return e.isVector3?(l[12]=e.x,l[13]=e.y,l[14]=e.z):(l[12]=e,l[13]=i,l[14]=s),this}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],c=e[3],h=e[4],d=e[5],g=e[6],p=e[7],v=e[8],m=e[9],_=e[10],M=e[11],T=e[12],C=e[13],y=e[14],S=e[15],P=i*d-s*h,B=i*g-l*h,w=i*p-c*h,U=s*g-l*d,D=s*p-c*d,L=l*p-c*g,b=v*C-m*T,N=v*y-_*T,F=v*S-M*T,V=m*y-_*C,K=m*S-M*C,nt=_*S-M*y,k=P*nt-B*K+w*V+U*F-D*N+L*b;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const Q=1/k;return e[0]=(d*nt-g*K+p*V)*Q,e[1]=(l*K-s*nt-c*V)*Q,e[2]=(C*L-y*D+S*U)*Q,e[3]=(_*D-m*L-M*U)*Q,e[4]=(g*F-h*nt-p*N)*Q,e[5]=(i*nt-l*F+c*N)*Q,e[6]=(y*w-T*L-S*B)*Q,e[7]=(v*L-_*w+M*B)*Q,e[8]=(h*K-d*F+p*b)*Q,e[9]=(s*F-i*K-c*b)*Q,e[10]=(T*D-C*w+S*P)*Q,e[11]=(m*w-v*D-M*P)*Q,e[12]=(d*N-h*V-g*b)*Q,e[13]=(i*V-s*N+l*b)*Q,e[14]=(C*B-T*U-y*P)*Q,e[15]=(v*U-m*B+_*P)*Q,this}scale(e){const i=this.elements,s=e.x,l=e.y,c=e.z;return i[0]*=s,i[4]*=l,i[8]*=c,i[1]*=s,i[5]*=l,i[9]*=c,i[2]*=s,i[6]*=l,i[10]*=c,i[3]*=s,i[7]*=l,i[11]*=c,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],s=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],l=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,s,l))}makeTranslation(e,i,s){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,s,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),s=Math.sin(e);return this.set(1,0,0,0,0,i,-s,0,0,s,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,0,s,0,0,1,0,0,-s,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const s=Math.cos(i),l=Math.sin(i),c=1-s,h=e.x,d=e.y,g=e.z,p=c*h,v=c*d;return this.set(p*h+s,p*d-l*g,p*g+l*d,0,p*d+l*g,v*d+s,v*g-l*h,0,p*g-l*d,v*g+l*h,c*g*g+s,0,0,0,0,1),this}makeScale(e,i,s){return this.set(e,0,0,0,0,i,0,0,0,0,s,0,0,0,0,1),this}makeShear(e,i,s,l,c,h){return this.set(1,s,c,0,e,1,h,0,i,l,1,0,0,0,0,1),this}compose(e,i,s){const l=this.elements,c=i._x,h=i._y,d=i._z,g=i._w,p=c+c,v=h+h,m=d+d,_=c*p,M=c*v,T=c*m,C=h*v,y=h*m,S=d*m,P=g*p,B=g*v,w=g*m,U=s.x,D=s.y,L=s.z;return l[0]=(1-(C+S))*U,l[1]=(M+w)*U,l[2]=(T-B)*U,l[3]=0,l[4]=(M-w)*D,l[5]=(1-(_+S))*D,l[6]=(y+P)*D,l[7]=0,l[8]=(T+B)*L,l[9]=(y-P)*L,l[10]=(1-(_+C))*L,l[11]=0,l[12]=e.x,l[13]=e.y,l[14]=e.z,l[15]=1,this}decompose(e,i,s){const l=this.elements;e.x=l[12],e.y=l[13],e.z=l[14];const c=this.determinantAffine();if(c===0)return s.set(1,1,1),i.identity(),this;let h=Jo.set(l[0],l[1],l[2]).length();const d=Jo.set(l[4],l[5],l[6]).length(),g=Jo.set(l[8],l[9],l[10]).length();c<0&&(h=-h),qa.copy(this);const p=1/h,v=1/d,m=1/g;return qa.elements[0]*=p,qa.elements[1]*=p,qa.elements[2]*=p,qa.elements[4]*=v,qa.elements[5]*=v,qa.elements[6]*=v,qa.elements[8]*=m,qa.elements[9]*=m,qa.elements[10]*=m,i.setFromRotationMatrix(qa),s.x=h,s.y=d,s.z=g,this}makePerspective(e,i,s,l,c,h,d=_s,g=!1){const p=this.elements,v=2*c/(i-e),m=2*c/(s-l),_=(i+e)/(i-e),M=(s+l)/(s-l);let T,C;if(g)T=c/(h-c),C=h*c/(h-c);else if(d===_s)T=-(h+c)/(h-c),C=-2*h*c/(h-c);else if(d===Pf)T=-h/(h-c),C=-h*c/(h-c);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return p[0]=v,p[4]=0,p[8]=_,p[12]=0,p[1]=0,p[5]=m,p[9]=M,p[13]=0,p[2]=0,p[6]=0,p[10]=T,p[14]=C,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,i,s,l,c,h,d=_s,g=!1){const p=this.elements,v=2/(i-e),m=2/(s-l),_=-(i+e)/(i-e),M=-(s+l)/(s-l);let T,C;if(g)T=1/(h-c),C=h/(h-c);else if(d===_s)T=-2/(h-c),C=-(h+c)/(h-c);else if(d===Pf)T=-1/(h-c),C=-c/(h-c);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return p[0]=v,p[4]=0,p[8]=0,p[12]=_,p[1]=0,p[5]=m,p[9]=0,p[13]=M,p[2]=0,p[6]=0,p[10]=T,p[14]=C,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<16;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<16;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e[i+9]=s[9],e[i+10]=s[10],e[i+11]=s[11],e[i+12]=s[12],e[i+13]=s[13],e[i+14]=s[14],e[i+15]=s[15],e}};Hf.prototype.isMatrix4=!0;let ii=Hf;const Jo=new it,qa=new ii,fb=new it(0,0,0),hb=new it(1,1,1),Er=new it,Qc=new it,Ta=new it,lx=new ii,ux=new vl;class ho{constructor(e=0,i=0,s=0,l=ho.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=s,this._order=l}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,s,l=this._order){return this._x=e,this._y=i,this._z=s,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,s=!0){const l=e.elements,c=l[0],h=l[4],d=l[8],g=l[1],p=l[5],v=l[9],m=l[2],_=l[6],M=l[10];switch(i){case"XYZ":this._y=Math.asin(on(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-v,M),this._z=Math.atan2(-h,c)):(this._x=Math.atan2(_,p),this._z=0);break;case"YXZ":this._x=Math.asin(-on(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(d,M),this._z=Math.atan2(g,p)):(this._y=Math.atan2(-m,c),this._z=0);break;case"ZXY":this._x=Math.asin(on(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(-m,M),this._z=Math.atan2(-h,p)):(this._y=0,this._z=Math.atan2(g,c));break;case"ZYX":this._y=Math.asin(-on(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(_,M),this._z=Math.atan2(g,c)):(this._x=0,this._z=Math.atan2(-h,p));break;case"YZX":this._z=Math.asin(on(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(-v,p),this._y=Math.atan2(-m,c)):(this._x=0,this._y=Math.atan2(d,M));break;case"XZY":this._z=Math.asin(-on(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(_,p),this._y=Math.atan2(d,c)):(this._x=Math.atan2(-v,M),this._y=0);break;default:Te("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,s===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,s){return lx.makeRotationFromQuaternion(e),this.setFromRotationMatrix(lx,i,s)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return ux.setFromEuler(this),this.setFromQuaternion(ux,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ho.DEFAULT_ORDER="XYZ";class SS{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let db=0;const cx=new it,jo=new vl,Fs=new ii,Jc=new it,hu=new it,pb=new it,mb=new vl,fx=new it(1,0,0),hx=new it(0,1,0),dx=new it(0,0,1),px={type:"added"},gb={type:"removed"},$o={type:"childadded",child:null},_p={type:"childremoved",child:null};class ia extends po{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:db++}),this.uuid=_l(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ia.DEFAULT_UP.clone();const e=new it,i=new ho,s=new vl,l=new it(1,1,1);function c(){s.setFromEuler(i,!1)}function h(){i.setFromQuaternion(s,void 0,!1)}i._onChange(c),s._onChange(h),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new ii},normalMatrix:{value:new Ne}}),this.matrix=new ii,this.matrixWorld=new ii,this.matrixAutoUpdate=ia.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ia.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new SS,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return jo.setFromAxisAngle(e,i),this.quaternion.multiply(jo),this}rotateOnWorldAxis(e,i){return jo.setFromAxisAngle(e,i),this.quaternion.premultiply(jo),this}rotateX(e){return this.rotateOnAxis(fx,e)}rotateY(e){return this.rotateOnAxis(hx,e)}rotateZ(e){return this.rotateOnAxis(dx,e)}translateOnAxis(e,i){return cx.copy(e).applyQuaternion(this.quaternion),this.position.add(cx.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(fx,e)}translateY(e){return this.translateOnAxis(hx,e)}translateZ(e){return this.translateOnAxis(dx,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Fs.copy(this.matrixWorld).invert())}lookAt(e,i,s){e.isVector3?Jc.copy(e):Jc.set(e,i,s);const l=this.parent;this.updateWorldMatrix(!0,!1),hu.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fs.lookAt(hu,Jc,this.up):Fs.lookAt(Jc,hu,this.up),this.quaternion.setFromRotationMatrix(Fs),l&&(Fs.extractRotation(l.matrixWorld),jo.setFromRotationMatrix(Fs),this.quaternion.premultiply(jo.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(_n("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(px),$o.child=e,this.dispatchEvent($o),$o.child=null):_n("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(gb),_p.child=e,this.dispatchEvent(_p),_p.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Fs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Fs.multiply(e.parent.matrixWorld)),e.applyMatrix4(Fs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(px),$o.child=e,this.dispatchEvent($o),$o.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let s=0,l=this.children.length;s<l;s++){const h=this.children[s].getObjectByProperty(e,i);if(h!==void 0)return h}}getObjectsByProperty(e,i,s=[]){this[e]===i&&s.push(this);const l=this.children;for(let c=0,h=l.length;c<h;c++)l[c].getObjectsByProperty(e,i,s);return s}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hu,e,pb),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hu,mb,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const i=e.x,s=e.y,l=e.z,c=this.matrix.elements;c[12]+=i-c[0]*i-c[4]*s-c[8]*l,c[13]+=s-c[1]*i-c[5]*s-c[9]*l,c[14]+=l-c[2]*i-c[6]*s-c[10]*l}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].updateMatrixWorld(e)}updateWorldMatrix(e,i,s=!1){const l=this.parent;if(e===!0&&l!==null&&l.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||s)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,s=!0),i===!0){const c=this.children;for(let h=0,d=c.length;h<d;h++)c[h].updateWorldMatrix(!1,!0,s)}}toJSON(e){const i=e===void 0||typeof e=="string",s={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,l.name=this.name,l.castShadow=this.castShadow,l.receiveShadow=this.receiveShadow,l.visible=this.visible,l.frustumCulled=this.frustumCulled,l.renderOrder=this.renderOrder,l.static=this.static,l.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.pivot!==null&&(l.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(l.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(l.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.geometryInfo=this._geometryInfo.map(d=>({...d,boundingBox:d.boundingBox?d.boundingBox.toJSON():void 0,boundingSphere:d.boundingSphere?d.boundingSphere.toJSON():void 0})),l.instanceInfo=this._instanceInfo.map(d=>({...d})),l.availableInstanceIds=this._availableInstanceIds.slice(),l.availableGeometryIds=this._availableGeometryIds.slice(),l.nextIndexStart=this._nextIndexStart,l.nextVertexStart=this._nextVertexStart,l.geometryCount=this._geometryCount,l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.matricesTexture=this._matricesTexture.toJSON(e),l.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(l.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(l.boundingBox=this.boundingBox.toJSON()));function c(d,g){return d[g.uuid]===void 0&&(d[g.uuid]=g.toJSON(e)),g.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=c(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const g=d.shapes;if(Array.isArray(g))for(let p=0,v=g.length;p<v;p++){const m=g[p];c(e.shapes,m)}else c(e.shapes,g)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(c(e.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let g=0,p=this.material.length;g<p;g++)d.push(c(e.materials,this.material[g]));l.material=d}else l.material=c(e.materials,this.material);if(this.children.length>0){l.children=[];for(let d=0;d<this.children.length;d++)l.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){l.animations=[];for(let d=0;d<this.animations.length;d++){const g=this.animations[d];l.animations.push(c(e.animations,g))}}if(i){const d=h(e.geometries),g=h(e.materials),p=h(e.textures),v=h(e.images),m=h(e.shapes),_=h(e.skeletons),M=h(e.animations),T=h(e.nodes);d.length>0&&(s.geometries=d),g.length>0&&(s.materials=g),p.length>0&&(s.textures=p),v.length>0&&(s.images=v),m.length>0&&(s.shapes=m),_.length>0&&(s.skeletons=_),M.length>0&&(s.animations=M),T.length>0&&(s.nodes=T)}return s.object=l,s;function h(d){const g=[];for(const p in d){const v=d[p];delete v.metadata,g.push(v)}return g}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let s=0;s<e.children.length;s++){const l=e.children[s];this.add(l.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}ia.DEFAULT_UP=new it(0,1,0);ia.DEFAULT_MATRIX_AUTO_UPDATE=!0;ia.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class lo extends ia{constructor(){super(),this.isGroup=!0,this.type="Group"}}const _b={type:"move"};class vp{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new lo,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new lo,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new it,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new it),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new lo,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new it,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new it,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const s of e.hand.values())this._getHandJoint(i,s)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,s){let l=null,c=null,h=null;const d=this._targetRay,g=this._grip,p=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(p&&e.hand){h=!0;for(const C of e.hand.values()){const y=i.getJointPose(C,s),S=this._getHandJoint(p,C);y!==null&&(S.matrix.fromArray(y.transform.matrix),S.matrix.decompose(S.position,S.rotation,S.scale),S.matrixWorldNeedsUpdate=!0,S.jointRadius=y.radius),S.visible=y!==null}const v=p.joints["index-finger-tip"],m=p.joints["thumb-tip"],_=v.position.distanceTo(m.position),M=.02,T=.005;p.inputState.pinching&&_>M+T?(p.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!p.inputState.pinching&&_<=M-T&&(p.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else g!==null&&e.gripSpace&&(c=i.getPose(e.gripSpace,s),c!==null&&(g.matrix.fromArray(c.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,c.linearVelocity?(g.hasLinearVelocity=!0,g.linearVelocity.copy(c.linearVelocity)):g.hasLinearVelocity=!1,c.angularVelocity?(g.hasAngularVelocity=!0,g.angularVelocity.copy(c.angularVelocity)):g.hasAngularVelocity=!1,g.eventsEnabled&&g.dispatchEvent({type:"gripUpdated",data:e,target:this})));d!==null&&(l=i.getPose(e.targetRaySpace,s),l===null&&c!==null&&(l=c),l!==null&&(d.matrix.fromArray(l.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,l.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(l.linearVelocity)):d.hasLinearVelocity=!1,l.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(l.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(_b)))}return d!==null&&(d.visible=l!==null),g!==null&&(g.visible=c!==null),p!==null&&(p.visible=h!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const s=new lo;s.matrixAutoUpdate=!1,s.visible=!1,e.joints[i.jointName]=s,e.add(s)}return e.joints[i.jointName]}}const MS={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},br={h:0,s:0,l:0},jc={h:0,s:0,l:0};function xp(o,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(e-o)*6*i:i<1/2?e:i<2/3?o+(e-o)*6*(2/3-i):o}class jt{constructor(e,i,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,s)}set(e,i,s){if(i===void 0&&s===void 0){const l=e;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(e,i,s);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=Ia){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,hn.colorSpaceToWorking(this,i),this}setRGB(e,i,s,l=hn.workingColorSpace){return this.r=e,this.g=i,this.b=s,hn.colorSpaceToWorking(this,l),this}setHSL(e,i,s,l=hn.workingColorSpace){if(e=Gm(e,1),i=on(i,0,1),s=on(s,0,1),i===0)this.r=this.g=this.b=s;else{const c=s<=.5?s*(1+i):s+i-s*i,h=2*s-c;this.r=xp(h,c,e+1/3),this.g=xp(h,c,e),this.b=xp(h,c,e-1/3)}return hn.colorSpaceToWorking(this,l),this}setStyle(e,i=Ia){function s(c){c!==void 0&&parseFloat(c)<1&&Te("Color: Alpha component of "+e+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(e)){let c;const h=l[1],d=l[2];switch(h){case"rgb":case"rgba":if(c=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(c[4]),this.setRGB(Math.min(255,parseInt(c[1],10))/255,Math.min(255,parseInt(c[2],10))/255,Math.min(255,parseInt(c[3],10))/255,i);if(c=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(c[4]),this.setRGB(Math.min(100,parseInt(c[1],10))/100,Math.min(100,parseInt(c[2],10))/100,Math.min(100,parseInt(c[3],10))/100,i);break;case"hsl":case"hsla":if(c=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(c[4]),this.setHSL(parseFloat(c[1])/360,parseFloat(c[2])/100,parseFloat(c[3])/100,i);break;default:Te("Color: Unknown color model "+e)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(e)){const c=l[1],h=c.length;if(h===3)return this.setRGB(parseInt(c.charAt(0),16)/15,parseInt(c.charAt(1),16)/15,parseInt(c.charAt(2),16)/15,i);if(h===6)return this.setHex(parseInt(c,16),i);Te("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=Ia){const s=MS[e.toLowerCase()];return s!==void 0?this.setHex(s,i):Te("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ys(e.r),this.g=Ys(e.g),this.b=Ys(e.b),this}copyLinearToSRGB(e){return this.r=dl(e.r),this.g=dl(e.g),this.b=dl(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ia){return hn.workingToColorSpace(Hi.copy(this),e),Math.round(on(Hi.r*255,0,255))*65536+Math.round(on(Hi.g*255,0,255))*256+Math.round(on(Hi.b*255,0,255))}getHexString(e=Ia){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=hn.workingColorSpace){hn.workingToColorSpace(Hi.copy(this),i);const s=Hi.r,l=Hi.g,c=Hi.b,h=Math.max(s,l,c),d=Math.min(s,l,c);let g,p;const v=(d+h)/2;if(d===h)g=0,p=0;else{const m=h-d;switch(p=v<=.5?m/(h+d):m/(2-h-d),h){case s:g=(l-c)/m+(l<c?6:0);break;case l:g=(c-s)/m+2;break;case c:g=(s-l)/m+4;break}g/=6}return e.h=g,e.s=p,e.l=v,e}getRGB(e,i=hn.workingColorSpace){return hn.workingToColorSpace(Hi.copy(this),i),e.r=Hi.r,e.g=Hi.g,e.b=Hi.b,e}getStyle(e=Ia){hn.workingToColorSpace(Hi.copy(this),e);const i=Hi.r,s=Hi.g,l=Hi.b;return e!==Ia?`color(${e} ${i.toFixed(3)} ${s.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(s*255)},${Math.round(l*255)})`}offsetHSL(e,i,s){return this.getHSL(br),this.setHSL(br.h+e,br.s+i,br.l+s)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,s){return this.r=e.r+(i.r-e.r)*s,this.g=e.g+(i.g-e.g)*s,this.b=e.b+(i.b-e.b)*s,this}lerpHSL(e,i){this.getHSL(br),e.getHSL(jc);const s=Eu(br.h,jc.h,i),l=Eu(br.s,jc.s,i),c=Eu(br.l,jc.l,i);return this.setHSL(s,l,c),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,s=this.g,l=this.b,c=e.elements;return this.r=c[0]*i+c[3]*s+c[6]*l,this.g=c[1]*i+c[4]*s+c[7]*l,this.b=c[2]*i+c[5]*s+c[8]*l,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Hi=new jt;jt.NAMES=MS;class vb extends ia{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ho,this.environmentIntensity=1,this.environmentRotation=new ho,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),i.object.backgroundBlurriness=this.backgroundBlurriness,i.object.backgroundIntensity=this.backgroundIntensity,i.object.backgroundRotation=this.backgroundRotation.toArray(),i.object.environmentIntensity=this.environmentIntensity,i.object.environmentRotation=this.environmentRotation.toArray(),i}}const Ya=new it,Hs=new it,Sp=new it,Gs=new it,tl=new it,el=new it,mx=new it,Mp=new it,yp=new it,Ep=new it,bp=new ni,Tp=new ni,Ap=new ni;class Ka{constructor(e=new it,i=new it,s=new it){this.a=e,this.b=i,this.c=s}static getNormal(e,i,s,l){l.subVectors(s,i),Ya.subVectors(e,i),l.cross(Ya);const c=l.lengthSq();return c>0?l.multiplyScalar(1/Math.sqrt(c)):l.set(0,0,0)}static getBarycoord(e,i,s,l,c){Ya.subVectors(l,i),Hs.subVectors(s,i),Sp.subVectors(e,i);const h=Ya.dot(Ya),d=Ya.dot(Hs),g=Ya.dot(Sp),p=Hs.dot(Hs),v=Hs.dot(Sp),m=h*p-d*d;if(m===0)return c.set(0,0,0),null;const _=1/m,M=(p*g-d*v)*_,T=(h*v-d*g)*_;return c.set(1-M-T,T,M)}static containsPoint(e,i,s,l){return this.getBarycoord(e,i,s,l,Gs)===null?!1:Gs.x>=0&&Gs.y>=0&&Gs.x+Gs.y<=1}static getInterpolation(e,i,s,l,c,h,d,g){return this.getBarycoord(e,i,s,l,Gs)===null?(g.x=0,g.y=0,"z"in g&&(g.z=0),"w"in g&&(g.w=0),null):(g.setScalar(0),g.addScaledVector(c,Gs.x),g.addScaledVector(h,Gs.y),g.addScaledVector(d,Gs.z),g)}static getInterpolatedAttribute(e,i,s,l,c,h){return bp.setScalar(0),Tp.setScalar(0),Ap.setScalar(0),bp.fromBufferAttribute(e,i),Tp.fromBufferAttribute(e,s),Ap.fromBufferAttribute(e,l),h.setScalar(0),h.addScaledVector(bp,c.x),h.addScaledVector(Tp,c.y),h.addScaledVector(Ap,c.z),h}static isFrontFacing(e,i,s,l){return Ya.subVectors(s,i),Hs.subVectors(e,i),Ya.cross(Hs).dot(l)<0}set(e,i,s){return this.a.copy(e),this.b.copy(i),this.c.copy(s),this}setFromPointsAndIndices(e,i,s,l){return this.a.copy(e[i]),this.b.copy(e[s]),this.c.copy(e[l]),this}setFromAttributeAndIndices(e,i,s,l){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,s),this.c.fromBufferAttribute(e,l),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ya.subVectors(this.c,this.b),Hs.subVectors(this.a,this.b),Ya.cross(Hs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ka.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return Ka.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,s,l,c){return Ka.getInterpolation(e,this.a,this.b,this.c,i,s,l,c)}containsPoint(e){return Ka.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ka.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const s=this.a,l=this.b,c=this.c;let h,d;tl.subVectors(l,s),el.subVectors(c,s),Mp.subVectors(e,s);const g=tl.dot(Mp),p=el.dot(Mp);if(g<=0&&p<=0)return i.copy(s);yp.subVectors(e,l);const v=tl.dot(yp),m=el.dot(yp);if(v>=0&&m<=v)return i.copy(l);const _=g*m-v*p;if(_<=0&&g>=0&&v<=0)return h=g/(g-v),i.copy(s).addScaledVector(tl,h);Ep.subVectors(e,c);const M=tl.dot(Ep),T=el.dot(Ep);if(T>=0&&M<=T)return i.copy(c);const C=M*p-g*T;if(C<=0&&p>=0&&T<=0)return d=p/(p-T),i.copy(s).addScaledVector(el,d);const y=v*T-M*m;if(y<=0&&m-v>=0&&M-T>=0)return mx.subVectors(c,l),d=(m-v)/(m-v+(M-T)),i.copy(l).addScaledVector(mx,d);const S=1/(y+C+_);return h=C*S,d=_*S,i.copy(s).addScaledVector(tl,h).addScaledVector(el,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class wu{constructor(e=new it(1/0,1/0,1/0),i=new it(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i+=3)this.expandByPoint(Za.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,s=e.count;i<s;i++)this.expandByPoint(Za.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const s=Za.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(s),this.max.copy(e).add(s),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const s=e.geometry;if(s!==void 0){const c=s.getAttribute("position");if(i===!0&&c!==void 0&&e.isInstancedMesh!==!0)for(let h=0,d=c.count;h<d;h++)e.isMesh===!0?e.getVertexPosition(h,Za):Za.fromBufferAttribute(c,h),Za.applyMatrix4(e.matrixWorld),this.expandByPoint(Za);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),$c.copy(e.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),$c.copy(s.boundingBox)),$c.applyMatrix4(e.matrixWorld),this.union($c)}const l=e.children;for(let c=0,h=l.length;c<h;c++)this.expandByObject(l[c],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Za),Za.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,s;return e.normal.x>0?(i=e.normal.x*this.min.x,s=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,s=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,s+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,s+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,s+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,s+=e.normal.z*this.min.z),i<=-e.constant&&s>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(du),tf.subVectors(this.max,du),nl.subVectors(e.a,du),il.subVectors(e.b,du),al.subVectors(e.c,du),Tr.subVectors(il,nl),Ar.subVectors(al,il),eo.subVectors(nl,al);let i=[0,-Tr.z,Tr.y,0,-Ar.z,Ar.y,0,-eo.z,eo.y,Tr.z,0,-Tr.x,Ar.z,0,-Ar.x,eo.z,0,-eo.x,-Tr.y,Tr.x,0,-Ar.y,Ar.x,0,-eo.y,eo.x,0];return!Rp(i,nl,il,al,tf)||(i=[1,0,0,0,1,0,0,0,1],!Rp(i,nl,il,al,tf))?!1:(ef.crossVectors(Tr,Ar),i=[ef.x,ef.y,ef.z],Rp(i,nl,il,al,tf))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Za).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Za).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Vs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Vs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Vs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Vs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Vs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Vs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Vs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Vs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Vs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Vs=[new it,new it,new it,new it,new it,new it,new it,new it],Za=new it,$c=new wu,nl=new it,il=new it,al=new it,Tr=new it,Ar=new it,eo=new it,du=new it,tf=new it,ef=new it,no=new it;function Rp(o,e,i,s,l){for(let c=0,h=o.length-3;c<=h;c+=3){no.fromArray(o,c);const d=l.x*Math.abs(no.x)+l.y*Math.abs(no.y)+l.z*Math.abs(no.z),g=e.dot(no),p=i.dot(no),v=s.dot(no);if(Math.max(-Math.max(g,p,v),Math.min(g,p,v))>d)return!1}return!0}const fi=new it,nf=new Pe;let xb=0;class yn extends po{constructor(e,i,s=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:xb++}),this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=s,this.usage=BE,this.updateRanges=[],this.gpuType=gs,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,i,s){e*=this.itemSize,s*=i.itemSize;for(let l=0,c=this.itemSize;l<c;l++)this.array[e+l]=i.array[s+l];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,s=this.count;i<s;i++)nf.fromBufferAttribute(this,i),nf.applyMatrix3(e),this.setXY(i,nf.x,nf.y);else if(this.itemSize===3)for(let i=0,s=this.count;i<s;i++)fi.fromBufferAttribute(this,i),fi.applyMatrix3(e),this.setXYZ(i,fi.x,fi.y,fi.z);return this}applyMatrix4(e){for(let i=0,s=this.count;i<s;i++)fi.fromBufferAttribute(this,i),fi.applyMatrix4(e),this.setXYZ(i,fi.x,fi.y,fi.z);return this}applyNormalMatrix(e){for(let i=0,s=this.count;i<s;i++)fi.fromBufferAttribute(this,i),fi.applyNormalMatrix(e),this.setXYZ(i,fi.x,fi.y,fi.z);return this}transformDirection(e){for(let i=0,s=this.count;i<s;i++)fi.fromBufferAttribute(this,i),fi.transformDirection(e),this.setXYZ(i,fi.x,fi.y,fi.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let s=this.array[e*this.itemSize+i];return this.normalized&&(s=cl(s,this.array)),s}setComponent(e,i,s){return this.normalized&&(s=ta(s,this.array)),this.array[e*this.itemSize+i]=s,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=cl(i,this.array)),i}setX(e,i){return this.normalized&&(i=ta(i,this.array)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=cl(i,this.array)),i}setY(e,i){return this.normalized&&(i=ta(i,this.array)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=cl(i,this.array)),i}setZ(e,i){return this.normalized&&(i=ta(i,this.array)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=cl(i,this.array)),i}setW(e,i){return this.normalized&&(i=ta(i,this.array)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,s){return e*=this.itemSize,this.normalized&&(i=ta(i,this.array),s=ta(s,this.array)),this.array[e+0]=i,this.array[e+1]=s,this}setXYZ(e,i,s,l){return e*=this.itemSize,this.normalized&&(i=ta(i,this.array),s=ta(s,this.array),l=ta(l,this.array)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this}setXYZW(e,i,s,l,c){return e*=this.itemSize,this.normalized&&(i=ta(i,this.array),s=ta(s,this.array),l=ta(l,this.array),c=ta(c,this.array)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this.array[e+3]=c,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}}class yS extends yn{constructor(e,i,s){super(new Uint16Array(e),i,s)}}class ES extends yn{constructor(e,i,s){super(new Uint32Array(e),i,s)}}class Ra extends yn{constructor(e,i,s){super(new Float32Array(e),i,s)}}const Sb=new wu,pu=new it,Cp=new it;class Du{constructor(e=new it,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const s=this.center;i!==void 0?s.copy(i):Sb.setFromPoints(e).getCenter(s);let l=0;for(let c=0,h=e.length;c<h;c++)l=Math.max(l,s.distanceToSquared(e[c]));return this.radius=Math.sqrt(l),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const s=this.center.distanceToSquared(e);return i.copy(e),s>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;pu.subVectors(e,this.center);const i=pu.lengthSq();if(i>this.radius*this.radius){const s=Math.sqrt(i),l=(s-this.radius)*.5;this.center.addScaledVector(pu,l/s),this.radius+=l}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Cp.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(pu.copy(e.center).add(Cp)),this.expandByPoint(pu.copy(e.center).sub(Cp))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Mb=0;const za=new ii,wp=new ia,sl=new it,Aa=new wu,mu=new wu,Mi=new it;class $n extends po{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Mb++}),this.uuid=_l(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(FE(e)?ES:yS)(e,1):this.index=e,this}setIndirect(e,i=0){return this.indirect=e,this.indirectOffset=i,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,s=0){this.groups.push({start:e,count:i,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const c=new Ne().getNormalMatrix(e);s.applyNormalMatrix(c),s.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(e),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return za.makeRotationFromQuaternion(e),this.applyMatrix4(za),this}rotateX(e){return za.makeRotationX(e),this.applyMatrix4(za),this}rotateY(e){return za.makeRotationY(e),this.applyMatrix4(za),this}rotateZ(e){return za.makeRotationZ(e),this.applyMatrix4(za),this}translate(e,i,s){return za.makeTranslation(e,i,s),this.applyMatrix4(za),this}scale(e,i,s){return za.makeScale(e,i,s),this.applyMatrix4(za),this}lookAt(e){return wp.lookAt(e),wp.updateMatrix(),this.applyMatrix4(wp.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(sl).negate(),this.translate(sl.x,sl.y,sl.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const s=[];for(let l=0,c=e.length;l<c;l++){const h=e[l];s.push(h.x,h.y,h.z||0)}this.setAttribute("position",new Ra(s,3))}else{const s=Math.min(e.length,i.count);for(let l=0;l<s;l++){const c=e[l];i.setXYZ(l,c.x,c.y,c.z||0)}e.length>i.count&&Te("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wu);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){_n("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new it(-1/0,-1/0,-1/0),new it(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let s=0,l=i.length;s<l;s++){const c=i[s];Aa.setFromBufferAttribute(c),this.morphTargetsRelative?(Mi.addVectors(this.boundingBox.min,Aa.min),this.boundingBox.expandByPoint(Mi),Mi.addVectors(this.boundingBox.max,Aa.max),this.boundingBox.expandByPoint(Mi)):(this.boundingBox.expandByPoint(Aa.min),this.boundingBox.expandByPoint(Aa.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&_n('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Du);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){_n("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new it,1/0);return}if(e){const s=this.boundingSphere.center;if(Aa.setFromBufferAttribute(e),i)for(let c=0,h=i.length;c<h;c++){const d=i[c];mu.setFromBufferAttribute(d),this.morphTargetsRelative?(Mi.addVectors(Aa.min,mu.min),Aa.expandByPoint(Mi),Mi.addVectors(Aa.max,mu.max),Aa.expandByPoint(Mi)):(Aa.expandByPoint(mu.min),Aa.expandByPoint(mu.max))}Aa.getCenter(s);let l=0;for(let c=0,h=e.count;c<h;c++)Mi.fromBufferAttribute(e,c),l=Math.max(l,s.distanceToSquared(Mi));if(i)for(let c=0,h=i.length;c<h;c++){const d=i[c],g=this.morphTargetsRelative;for(let p=0,v=d.count;p<v;p++)Mi.fromBufferAttribute(d,p),g&&(sl.fromBufferAttribute(e,p),Mi.add(sl)),l=Math.max(l,s.distanceToSquared(Mi))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&_n('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){_n("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=i.position,l=i.normal,c=i.uv;let h=this.getAttribute("tangent");(h===void 0||h.count!==s.count)&&(h=new yn(new Float32Array(4*s.count),4),this.setAttribute("tangent",h));const d=[],g=[];for(let b=0;b<s.count;b++)d[b]=new it,g[b]=new it;const p=new it,v=new it,m=new it,_=new Pe,M=new Pe,T=new Pe,C=new it,y=new it;function S(b,N,F){p.fromBufferAttribute(s,b),v.fromBufferAttribute(s,N),m.fromBufferAttribute(s,F),_.fromBufferAttribute(c,b),M.fromBufferAttribute(c,N),T.fromBufferAttribute(c,F),v.sub(p),m.sub(p),M.sub(_),T.sub(_);const V=1/(M.x*T.y-T.x*M.y);isFinite(V)&&(C.copy(v).multiplyScalar(T.y).addScaledVector(m,-M.y).multiplyScalar(V),y.copy(m).multiplyScalar(M.x).addScaledVector(v,-T.x).multiplyScalar(V),d[b].add(C),d[N].add(C),d[F].add(C),g[b].add(y),g[N].add(y),g[F].add(y))}let P=this.groups;P.length===0&&(P=[{start:0,count:e.count}]);for(let b=0,N=P.length;b<N;++b){const F=P[b],V=F.start,K=F.count;for(let nt=V,k=V+K;nt<k;nt+=3)S(e.getX(nt+0),e.getX(nt+1),e.getX(nt+2))}const B=new it,w=new it,U=new it,D=new it;function L(b){U.fromBufferAttribute(l,b),D.copy(U);const N=d[b];B.copy(N),B.sub(U.multiplyScalar(U.dot(N))).normalize(),w.crossVectors(D,N);const V=w.dot(g[b])<0?-1:1;h.setXYZW(b,B.x,B.y,B.z,V)}for(let b=0,N=P.length;b<N;++b){const F=P[b],V=F.start,K=F.count;for(let nt=V,k=V+K;nt<k;nt+=3)L(e.getX(nt+0)),L(e.getX(nt+1)),L(e.getX(nt+2))}this._transformed=!0}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let s=this.getAttribute("normal");if(s===void 0||s.count!==i.count)s=new yn(new Float32Array(i.count*3),3),this.setAttribute("normal",s);else for(let _=0,M=s.count;_<M;_++)s.setXYZ(_,0,0,0);const l=new it,c=new it,h=new it,d=new it,g=new it,p=new it,v=new it,m=new it;if(e)for(let _=0,M=e.count;_<M;_+=3){const T=e.getX(_+0),C=e.getX(_+1),y=e.getX(_+2);l.fromBufferAttribute(i,T),c.fromBufferAttribute(i,C),h.fromBufferAttribute(i,y),v.subVectors(h,c),m.subVectors(l,c),v.cross(m),d.fromBufferAttribute(s,T),g.fromBufferAttribute(s,C),p.fromBufferAttribute(s,y),d.add(v),g.add(v),p.add(v),s.setXYZ(T,d.x,d.y,d.z),s.setXYZ(C,g.x,g.y,g.z),s.setXYZ(y,p.x,p.y,p.z)}else for(let _=0,M=i.count;_<M;_+=3)l.fromBufferAttribute(i,_+0),c.fromBufferAttribute(i,_+1),h.fromBufferAttribute(i,_+2),v.subVectors(h,c),m.subVectors(l,c),v.cross(m),s.setXYZ(_+0,v.x,v.y,v.z),s.setXYZ(_+1,v.x,v.y,v.z),s.setXYZ(_+2,v.x,v.y,v.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,s=e.count;i<s;i++)Mi.fromBufferAttribute(e,i),Mi.normalize(),e.setXYZ(i,Mi.x,Mi.y,Mi.z)}toNonIndexed(){function e(d,g){const p=d.array,v=d.itemSize,m=d.normalized,_=new p.constructor(g.length*v);let M=0,T=0;for(let C=0,y=g.length;C<y;C++){d.isInterleavedBufferAttribute?M=g[C]*d.data.stride+d.offset:M=g[C]*v;for(let S=0;S<v;S++)_[T++]=p[M++]}return new yn(_,v,m)}if(this.index===null)return Te("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new $n,s=this.index.array,l=this.attributes;for(const d in l){const g=l[d],p=e(g,s);i.setAttribute(d,p)}const c=this.morphAttributes;for(const d in c){const g=[],p=c[d];for(let v=0,m=p.length;v<m;v++){const _=p[v],M=e(_,s);g.push(M)}i.morphAttributes[d]=g}i.morphTargetsRelative=this.morphTargetsRelative;const h=this.groups;for(let d=0,g=h.length;d<g;d++){const p=h[d];i.addGroup(p.start,p.count,p.materialIndex)}return i}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const g=this.parameters;for(const p in g)g[p]!==void 0&&(e[p]=g[p]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const s=this.attributes;for(const g in s){const p=s[g];e.data.attributes[g]=p.toJSON(e.data)}const l={};let c=!1;for(const g in this.morphAttributes){const p=this.morphAttributes[g],v=[];for(let m=0,_=p.length;m<_;m++){const M=p[m];v.push(M.toJSON(e.data))}v.length>0&&(l[g]=v,c=!0)}c&&(e.data.morphAttributes=l,e.data.morphTargetsRelative=this.morphTargetsRelative);const h=this.groups;h.length>0&&(e.data.groups=JSON.parse(JSON.stringify(h)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere=d.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const s=e.index;s!==null&&this.setIndex(s.clone());const l=e.attributes;for(const p in l){const v=l[p];this.setAttribute(p,v.clone(i))}const c=e.morphAttributes;for(const p in c){const v=[],m=c[p];for(let _=0,M=m.length;_<M;_++)v.push(m[_].clone(i));this.morphAttributes[p]=v}this.morphTargetsRelative=e.morphTargetsRelative;const h=e.groups;for(let p=0,v=h.length;p<v;p++){const m=h[p];this.addGroup(m.start,m.count,m.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const g=e.boundingSphere;return g!==null&&(this.boundingSphere=g.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Dp=new it,yb=new it,Eb=new Ne;class Dr{constructor(e=new it(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,s,l){return this.normal.set(e,i,s),this.constant=l,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,s){const l=Dp.subVectors(s,i).cross(yb.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i,s=!0){const l=e.delta(Dp),c=this.normal.dot(l);if(c===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const h=-(e.start.dot(this.normal)+this.constant)/c;return s===!0&&(h<0||h>1)?null:i.copy(e.start).addScaledVector(l,h)}intersectsLine(e){const i=this.distanceToPoint(e.start),s=this.distanceToPoint(e.end);return i<0&&s>0||s<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const s=i||Eb.getNormalMatrix(e),l=this.coplanarPoint(Dp).applyMatrix4(e),c=this.normal.applyMatrix3(s).normalize();return this.constant=-l.dot(c),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let bb=0;class xl extends po{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:bb++}),this.uuid=_l(),this.name="",this.type="Material",this.blending=Mu,this.side=uo,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=tS,this.blendDst=eS,this.blendEquation=ul,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new jt(0,0,0),this.blendAlpha=0,this.depthFunc=bu,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=UE,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fp,this.stencilZFail=fp,this.stencilZPass=fp,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const s=e[i];if(s===void 0){Te(`Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){Te(`Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(s):l&&l.isVector2&&s&&s.isVector2||l&&l.isEuler&&s&&s.isEuler||l&&l.isVector3&&s&&s.isVector3?l.copy(s):this[i]=s}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const s={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,s.blending=this.blending,s.side=this.side,s.shadowSide=this.shadowSide,s.vertexColors=this.vertexColors,s.opacity=this.opacity,s.transparent=this.transparent,s.blendSrc=this.blendSrc,s.blendDst=this.blendDst,s.blendEquation=this.blendEquation,s.blendSrcAlpha=this.blendSrcAlpha,s.blendDstAlpha=this.blendDstAlpha,s.blendEquationAlpha=this.blendEquationAlpha,s.blendColor=this.blendColor.getHex(),s.blendAlpha=this.blendAlpha,s.depthFunc=this.depthFunc,s.depthTest=this.depthTest,s.depthWrite=this.depthWrite,s.colorWrite=this.colorWrite,s.clipIntersection=this.clipIntersection,s.clipShadows=this.clipShadows,s.stencilWriteMask=this.stencilWriteMask,s.stencilFunc=this.stencilFunc,s.stencilRef=this.stencilRef,s.stencilFuncMask=this.stencilFuncMask,s.stencilFail=this.stencilFail,s.stencilZFail=this.stencilZFail,s.stencilZPass=this.stencilZPass,s.stencilWrite=this.stencilWrite,s.polygonOffset=this.polygonOffset,s.polygonOffsetFactor=this.polygonOffsetFactor,s.polygonOffsetUnits=this.polygonOffsetUnits,s.dithering=this.dithering,s.alphaTest=this.alphaTest,s.alphaHash=this.alphaHash,s.alphaToCoverage=this.alphaToCoverage,s.premultipliedAlpha=this.premultipliedAlpha,s.forceSinglePass=this.forceSinglePass,s.allowOverride=this.allowOverride,s.visible=this.visible,s.toneMapped=this.toneMapped,s.name=this.name,this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(s.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(s.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(s.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(e).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(e).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(e).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(e).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(e).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(s.clippingPlanes=this.clippingPlanes.map(c=>c.toJSON())),this.rotation!==void 0&&(s.rotation=this.rotation),this.depthPacking!==void 0&&(s.depthPacking=this.depthPacking),this.linewidth!==void 0&&(s.linewidth=this.linewidth),this.linecap!==void 0&&(s.linecap=this.linecap),this.linejoin!==void 0&&(s.linejoin=this.linejoin),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.wireframe!==void 0&&(s.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(s.flatShading=this.flatShading),this.fog!==void 0&&(s.fog=this.fog),Object.keys(this.userData).length>0&&(s.userData=this.userData);function l(c){const h=[];for(const d in c){const g=c[d];delete g.metadata,h.push(g)}return h}if(i){const c=l(e.textures),h=l(e.images);c.length>0&&(s.textures=c),h.length>0&&(s.images=h)}return s}fromJSON(e,i){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new jt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(s=>new Dr().fromJSON(s))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=i[e.map]||null),e.matcap!==void 0&&(this.matcap=i[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=i[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=i[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=i[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let s=e.normalScale;Array.isArray(s)===!1&&(s=[s,s]),this.normalScale=new Pe().fromArray(s)}return e.displacementMap!==void 0&&(this.displacementMap=i[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=i[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=i[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=i[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=i[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=i[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=i[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=i[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=i[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=i[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=i[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=i[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=i[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=i[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Pe().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=i[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=i[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=i[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=i[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=i[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=i[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=i[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let s=null;if(i!==null){const l=i.length;s=new Array(l);for(let c=0;c!==l;++c)s[c]=i[c].clone()}return this.clippingPlanes=s,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Xs=new it,Up=new it,af=new it,sf=new it;class Xm{constructor(e=new it,i=new it(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Xs)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const s=i.dot(this.direction);return s<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=Xs.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(Xs.copy(this.origin).addScaledVector(this.direction,i),Xs.distanceToSquared(e))}distanceSqToSegment(e,i,s,l){Up.copy(e).add(i).multiplyScalar(.5),af.copy(i).sub(e).normalize(),sf.copy(this.origin).sub(Up);const c=e.distanceTo(i)*.5,h=-this.direction.dot(af),d=sf.dot(this.direction),g=-sf.dot(af),p=sf.lengthSq(),v=Math.abs(1-h*h);let m,_,M,T;if(v>0)if(m=h*g-d,_=h*d-g,T=c*v,m>=0)if(_>=-T)if(_<=T){const C=1/v;m*=C,_*=C,M=m*(m+h*_+2*d)+_*(h*m+_+2*g)+p}else _=c,m=Math.max(0,-(h*_+d)),M=-m*m+_*(_+2*g)+p;else _=-c,m=Math.max(0,-(h*_+d)),M=-m*m+_*(_+2*g)+p;else _<=-T?(m=Math.max(0,-(-h*c+d)),_=m>0?-c:Math.min(Math.max(-c,-g),c),M=-m*m+_*(_+2*g)+p):_<=T?(m=0,_=Math.min(Math.max(-c,-g),c),M=_*(_+2*g)+p):(m=Math.max(0,-(h*c+d)),_=m>0?c:Math.min(Math.max(-c,-g),c),M=-m*m+_*(_+2*g)+p);else _=h>0?-c:c,m=Math.max(0,-(h*_+d)),M=-m*m+_*(_+2*g)+p;return s&&s.copy(this.origin).addScaledVector(this.direction,m),l&&l.copy(Up).addScaledVector(af,_),M}intersectSphere(e,i){if(e.radius<0)return null;Xs.subVectors(e.center,this.origin);const s=Xs.dot(this.direction),l=Xs.dot(Xs)-s*s,c=e.radius*e.radius;if(l>c)return null;const h=Math.sqrt(c-l),d=s-h,g=s+h;return g<0?null:d<0?this.at(g,i):this.at(d,i)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(e.normal)+e.constant)/i;return s>=0?s:null}intersectPlane(e,i){const s=this.distanceToPlane(e);return s===null?null:this.at(s,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let s,l,c,h,d,g;const p=1/this.direction.x,v=1/this.direction.y,m=1/this.direction.z,_=this.origin;return p>=0?(s=(e.min.x-_.x)*p,l=(e.max.x-_.x)*p):(s=(e.max.x-_.x)*p,l=(e.min.x-_.x)*p),v>=0?(c=(e.min.y-_.y)*v,h=(e.max.y-_.y)*v):(c=(e.max.y-_.y)*v,h=(e.min.y-_.y)*v),s>h||c>l||((c>s||isNaN(s))&&(s=c),(h<l||isNaN(l))&&(l=h),m>=0?(d=(e.min.z-_.z)*m,g=(e.max.z-_.z)*m):(d=(e.max.z-_.z)*m,g=(e.min.z-_.z)*m),s>g||d>l)||((d>s||s!==s)&&(s=d),(g<l||l!==l)&&(l=g),l<0)?null:this.at(s>=0?s:l,i)}intersectsBox(e){return this.intersectBox(e,Xs)!==null}intersectTriangle(e,i,s,l,c){const h=this.origin,d=this.direction,g=d.x,p=d.y,v=d.z,m=e.x-h.x,_=e.y-h.y,M=e.z-h.z,T=i.x-h.x,C=i.y-h.y,y=i.z-h.z,S=s.x-h.x,P=s.y-h.y,B=s.z-h.z,w=Math.abs(g),U=Math.abs(p),D=Math.abs(v);let L,b,N,F,V,K,nt,k,Q,W,X,lt;if(w>=U&&w>=D?(N=g,K=m,Q=T,lt=S,g>=0?(L=p,b=v,F=_,V=M,nt=C,k=y,W=P,X=B):(L=v,b=p,F=M,V=_,nt=y,k=C,W=B,X=P)):U>=D?(N=p,K=_,Q=C,lt=P,p>=0?(L=v,b=g,F=M,V=m,nt=y,k=T,W=B,X=S):(L=g,b=v,F=m,V=M,nt=T,k=y,W=S,X=B)):(N=v,K=M,Q=y,lt=B,v>=0?(L=g,b=p,F=m,V=_,nt=T,k=C,W=S,X=P):(L=p,b=g,F=_,V=m,nt=C,k=T,W=P,X=S)),N===0)return null;const et=L/N,dt=b/N,pt=1/N,kt=F-et*K,Zt=V-dt*K,I=nt-et*Q,mt=k-dt*Q,Dt=W-et*lt,Z=X-dt*lt,ct=Dt*mt-Z*I,Rt=kt*Z-Zt*Dt,Ct=I*Zt-mt*kt;if(l){if(ct<0||Rt<0||Ct<0)return null}else if((ct<0||Rt<0||Ct<0)&&(ct>0||Rt>0||Ct>0))return null;const gt=ct+Rt+Ct;if(gt===0)return null;const Nt=pt*(ct*K+Rt*Q+Ct*lt);return(gt>0?Nt<0:Nt>0)?null:this.at(Nt/gt,c)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class km extends xl{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ho,this.combine=nS,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const gx=new ii,io=new Xm,rf=new Du,_x=new it,of=new it,lf=new it,uf=new it,Np=new it,cf=new it,vx=new it,ff=new it;class Ms extends ia{constructor(e=new $n,i=new km){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,h=l.length;c<h;c++){const d=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=c}}}}getVertexPosition(e,i){const s=this.geometry,l=s.attributes.position,c=s.morphAttributes.position,h=s.morphTargetsRelative;i.fromBufferAttribute(l,e);const d=this.morphTargetInfluences;if(c&&d){cf.set(0,0,0);for(let g=0,p=c.length;g<p;g++){const v=d[g],m=c[g];v!==0&&(Np.fromBufferAttribute(m,e),h?cf.addScaledVector(Np,v):cf.addScaledVector(Np.sub(i),v))}i.add(cf)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,i){const s=this.geometry,l=this.material,c=this.matrixWorld;l!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),rf.copy(s.boundingSphere),rf.applyMatrix4(c),io.copy(e.ray).recast(e.near),!(rf.containsPoint(io.origin)===!1&&(io.intersectSphere(rf,_x)===null||io.origin.distanceToSquared(_x)>(e.far-e.near)**2))&&(gx.copy(c).invert(),io.copy(e.ray).applyMatrix4(gx),!(s.boundingBox!==null&&io.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(e,i,io)))}_computeIntersections(e,i,s){let l;const c=this.geometry,h=this.material,d=c.index,g=c.attributes.position,p=c.attributes.uv,v=c.attributes.uv1,m=c.attributes.normal,_=c.groups,M=c.drawRange;if(d!==null)if(Array.isArray(h))for(let T=0,C=_.length;T<C;T++){const y=_[T],S=h[y.materialIndex],P=Math.max(y.start,M.start),B=Math.min(d.count,Math.min(y.start+y.count,M.start+M.count));for(let w=P,U=B;w<U;w+=3){const D=d.getX(w),L=d.getX(w+1),b=d.getX(w+2);l=hf(this,S,e,s,p,v,m,D,L,b),l&&(l.faceIndex=Math.floor(w/3),l.face.materialIndex=y.materialIndex,i.push(l))}}else{const T=Math.max(0,M.start),C=Math.min(d.count,M.start+M.count);for(let y=T,S=C;y<S;y+=3){const P=d.getX(y),B=d.getX(y+1),w=d.getX(y+2);l=hf(this,h,e,s,p,v,m,P,B,w),l&&(l.faceIndex=Math.floor(y/3),i.push(l))}}else if(g!==void 0)if(Array.isArray(h))for(let T=0,C=_.length;T<C;T++){const y=_[T],S=h[y.materialIndex],P=Math.max(y.start,M.start),B=Math.min(g.count,Math.min(y.start+y.count,M.start+M.count));for(let w=P,U=B;w<U;w+=3){const D=w,L=w+1,b=w+2;l=hf(this,S,e,s,p,v,m,D,L,b),l&&(l.faceIndex=Math.floor(w/3),l.face.materialIndex=y.materialIndex,i.push(l))}}else{const T=Math.max(0,M.start),C=Math.min(g.count,M.start+M.count);for(let y=T,S=C;y<S;y+=3){const P=y,B=y+1,w=y+2;l=hf(this,h,e,s,p,v,m,P,B,w),l&&(l.faceIndex=Math.floor(y/3),i.push(l))}}}}function Tb(o,e,i,s,l,c,h,d){let g;if(e.side===da?g=s.intersectTriangle(h,c,l,!0,d):g=s.intersectTriangle(l,c,h,e.side===uo,d),g===null)return null;ff.copy(d),ff.applyMatrix4(o.matrixWorld);const p=i.ray.origin.distanceTo(ff);return p<i.near||p>i.far?null:{distance:p,point:ff.clone(),object:o}}function hf(o,e,i,s,l,c,h,d,g,p){o.getVertexPosition(d,of),o.getVertexPosition(g,lf),o.getVertexPosition(p,uf);const v=Tb(o,e,i,s,of,lf,uf,vx);if(v){const m=new it;Ka.getBarycoord(vx,of,lf,uf,m),l&&(v.uv=Ka.getInterpolatedAttribute(l,d,g,p,m,new Pe)),c&&(v.uv1=Ka.getInterpolatedAttribute(c,d,g,p,m,new Pe)),h&&(v.normal=Ka.getInterpolatedAttribute(h,d,g,p,m,new it),v.normal.dot(s.direction)>0&&v.normal.multiplyScalar(-1));const _={a:d,b:g,c:p,normal:new it,materialIndex:0};Ka.getNormal(of,lf,uf,_.normal),v.face=_,v.barycoord=m}return v}class Ab extends Vi{constructor(e=null,i=1,s=1,l,c,h,d,g,p=Li,v=Li,m,_){super(null,h,d,g,p,v,l,c,m,_),this.isDataTexture=!0,this.image={data:e,width:i,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const ao=new Du,Rb=new Pe(.5,.5),df=new it;class bS{constructor(e=new Dr,i=new Dr,s=new Dr,l=new Dr,c=new Dr,h=new Dr){this.planes=[e,i,s,l,c,h]}set(e,i,s,l,c,h){const d=this.planes;return d[0].copy(e),d[1].copy(i),d[2].copy(s),d[3].copy(l),d[4].copy(c),d[5].copy(h),this}copy(e){const i=this.planes;for(let s=0;s<6;s++)i[s].copy(e.planes[s]);return this}setFromProjectionMatrix(e,i=_s,s=!1){const l=this.planes,c=e.elements,h=c[0],d=c[1],g=c[2],p=c[3],v=c[4],m=c[5],_=c[6],M=c[7],T=c[8],C=c[9],y=c[10],S=c[11],P=c[12],B=c[13],w=c[14],U=c[15];if(l[0].setComponents(p-h,M-v,S-T,U-P).normalize(),l[1].setComponents(p+h,M+v,S+T,U+P).normalize(),l[2].setComponents(p+d,M+m,S+C,U+B).normalize(),l[3].setComponents(p-d,M-m,S-C,U-B).normalize(),s)l[4].setComponents(g,_,y,w).normalize(),l[5].setComponents(p-g,M-_,S-y,U-w).normalize();else if(l[4].setComponents(p-g,M-_,S-y,U-w).normalize(),i===_s)l[5].setComponents(p+g,M+_,S+y,U+w).normalize();else if(i===Pf)l[5].setComponents(g,_,y,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ao.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),ao.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ao)}intersectsSprite(e){ao.center.set(0,0,0);const i=Rb.distanceTo(e.center);return ao.radius=.7071067811865476+i,ao.applyMatrix4(e.matrixWorld),this.intersectsSphere(ao)}intersectsSphere(e){const i=this.planes,s=e.center,l=-e.radius;for(let c=0;c<6;c++)if(i[c].distanceToPoint(s)<l)return!1;return!0}intersectsBox(e){const i=this.planes;for(let s=0;s<6;s++){const l=i[s];if(df.x=l.normal.x>0?e.max.x:e.min.x,df.y=l.normal.y>0?e.max.y:e.min.y,df.z=l.normal.z>0?e.max.z:e.min.z,l.distanceToPoint(df)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let s=0;s<6;s++)if(i[s].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Cf extends xl{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new jt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const If=new it,Bf=new it,xx=new ii,gu=new Xm,pf=new Du,Lp=new it,Sx=new it;class Cb extends ia{constructor(e=new $n,i=new Cf){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const i=e.attributes.position,s=[0];for(let l=1,c=i.count;l<c;l++)If.fromBufferAttribute(i,l-1),Bf.fromBufferAttribute(i,l),s[l]=s[l-1],s[l]+=If.distanceTo(Bf);e.setAttribute("lineDistance",new Ra(s,1))}else Te("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,i){const s=this.geometry,l=this.matrixWorld,c=e.params.Line.threshold,h=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),pf.copy(s.boundingSphere),pf.applyMatrix4(l),pf.radius+=c,e.ray.intersectsSphere(pf)===!1)return;xx.copy(l).invert(),gu.copy(e.ray).applyMatrix4(xx);const d=c/((this.scale.x+this.scale.y+this.scale.z)/3),g=d*d,p=this.isLineSegments?2:1,v=s.index,_=s.attributes.position;if(v!==null){const M=Math.max(0,h.start),T=Math.min(v.count,h.start+h.count);for(let C=M,y=T-1;C<y;C+=p){const S=v.getX(C),P=v.getX(C+1),B=mf(this,e,gu,g,S,P,C);B&&i.push(B)}if(this.isLineLoop){const C=v.getX(T-1),y=v.getX(M),S=mf(this,e,gu,g,C,y,T-1);S&&i.push(S)}}else{const M=Math.max(0,h.start),T=Math.min(_.count,h.start+h.count);for(let C=M,y=T-1;C<y;C+=p){const S=mf(this,e,gu,g,C,C+1,C);S&&i.push(S)}if(this.isLineLoop){const C=mf(this,e,gu,g,T-1,M,T-1);C&&i.push(C)}}}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,h=l.length;c<h;c++){const d=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=c}}}}}function mf(o,e,i,s,l,c,h){const d=o.geometry.attributes.position;if(If.fromBufferAttribute(d,l),Bf.fromBufferAttribute(d,c),i.distanceSqToSegment(If,Bf,Lp,Sx)>s)return;Lp.applyMatrix4(o.matrixWorld);const p=e.ray.origin.distanceTo(Lp);if(!(p<e.near||p>e.far))return{distance:p,point:Sx.clone().applyMatrix4(o.matrixWorld),index:h,face:null,faceIndex:null,barycoord:null,object:o}}const Mx=new it,yx=new it;class Op extends Cb{constructor(e,i){super(e,i),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const i=e.attributes.position,s=[];for(let l=0,c=i.count;l<c;l+=2)Mx.fromBufferAttribute(i,l),yx.fromBufferAttribute(i,l+1),s[l]=l===0?0:s[l-1],s[l+1]=s[l]+Mx.distanceTo(yx);e.setAttribute("lineDistance",new Ra(s,1))}else Te("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class ks extends xl{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new jt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Ex=new ii,Cm=new Xm,gf=new Du,_f=new it;class Rr extends ia{constructor(e=new $n,i=new ks){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,i){const s=this.geometry,l=this.matrixWorld,c=e.params.Points.threshold,h=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),gf.copy(s.boundingSphere),gf.applyMatrix4(l),gf.radius+=c,e.ray.intersectsSphere(gf)===!1)return;Ex.copy(l).invert(),Cm.copy(e.ray).applyMatrix4(Ex);const d=c/((this.scale.x+this.scale.y+this.scale.z)/3),g=d*d,p=s.index,m=s.attributes.position;if(p!==null){const _=Math.max(0,h.start),M=Math.min(p.count,h.start+h.count);for(let T=_,C=M;T<C;T++){const y=p.getX(T);_f.fromBufferAttribute(m,y),bx(_f,y,g,l,e,i,this)}}else{const _=Math.max(0,h.start),M=Math.min(m.count,h.start+h.count);for(let T=_,C=M;T<C;T++)_f.fromBufferAttribute(m,T),bx(_f,T,g,l,e,i,this)}}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,h=l.length;c<h;c++){const d=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=c}}}}}function bx(o,e,i,s,l,c,h){const d=Cm.distanceSqToPoint(o);if(d<i){const g=new it;Cm.closestPointToPoint(o,g),g.applyMatrix4(s);const p=l.ray.origin.distanceTo(g);if(p<l.near||p>l.far)return;c.push({distance:p,distanceToRay:Math.sqrt(d),point:g,index:e,face:null,faceIndex:null,barycoord:null,object:h})}}class TS extends Vi{constructor(e=[],i=co,s,l,c,h,d,g,p,v){super(e,i,s,l,c,h,d,g,p,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Tx extends Vi{constructor(e,i,s,l,c,h,d,g,p){super(e,i,s,l,c,h,d,g,p),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Cu extends Vi{constructor(e,i,s=Ss,l,c,h,d=Li,g=Li,p,v=Zs,m=1){if(v!==Zs&&v!==oo)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const _={width:e,height:i,depth:m};super(_,l,c,h,d,g,v,s,p),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Vm(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return i.compareFunction=this.compareFunction,i}}class wb extends Cu{constructor(e,i=Ss,s=co,l,c,h=Li,d=Li,g,p=Zs){const v={width:e,height:e,depth:1},m=[v,v,v,v,v,v];super(e,e,i,s,l,c,h,d,g,p),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class AS extends Vi{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Uu extends $n{constructor(e=1,i=1,s=1,l=1,c=1,h=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:s,widthSegments:l,heightSegments:c,depthSegments:h};const d=this;l=Math.floor(l),c=Math.floor(c),h=Math.floor(h);const g=[],p=[],v=[],m=[];let _=0,M=0;T("z","y","x",-1,-1,s,i,e,h,c,0),T("z","y","x",1,-1,s,i,-e,h,c,1),T("x","z","y",1,1,e,s,i,l,h,2),T("x","z","y",1,-1,e,s,-i,l,h,3),T("x","y","z",1,-1,e,i,s,l,c,4),T("x","y","z",-1,-1,e,i,-s,l,c,5),this.setIndex(g),this.setAttribute("position",new Ra(p,3)),this.setAttribute("normal",new Ra(v,3)),this.setAttribute("uv",new Ra(m,2));function T(C,y,S,P,B,w,U,D,L,b,N){const F=w/L,V=U/b,K=w/2,nt=U/2,k=D/2,Q=L+1,W=b+1;let X=0,lt=0;const et=new it;for(let dt=0;dt<W;dt++){const pt=dt*V-nt;for(let kt=0;kt<Q;kt++){const Zt=kt*F-K;et[C]=Zt*P,et[y]=pt*B,et[S]=k,p.push(et.x,et.y,et.z),et[C]=0,et[y]=0,et[S]=D>0?1:-1,v.push(et.x,et.y,et.z),m.push(kt/L),m.push(1-dt/b),X+=1}}for(let dt=0;dt<b;dt++)for(let pt=0;pt<L;pt++){const kt=_+pt+Q*dt,Zt=_+pt+Q*(dt+1),I=_+(pt+1)+Q*(dt+1),mt=_+(pt+1)+Q*dt;g.push(kt,Zt,mt),g.push(Zt,I,mt),lt+=6}d.addGroup(M,lt,N),M+=lt,_+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Uu(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Vf extends $n{constructor(e=1,i=1,s=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:s,heightSegments:l};const c=e/2,h=i/2,d=Math.floor(s),g=Math.floor(l),p=d+1,v=g+1,m=e/d,_=i/g,M=[],T=[],C=[],y=[];for(let S=0;S<v;S++){const P=S*_-h;for(let B=0;B<p;B++){const w=B*m-c;T.push(w,-P,0),C.push(0,0,1),y.push(B/d),y.push(1-S/g)}}for(let S=0;S<g;S++)for(let P=0;P<d;P++){const B=P+p*S,w=P+p*(S+1),U=P+1+p*(S+1),D=P+1+p*S;M.push(B,w,D),M.push(w,U,D)}this.setIndex(M),this.setAttribute("position",new Ra(T,3)),this.setAttribute("normal",new Ra(C,3)),this.setAttribute("uv",new Ra(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vf(e.width,e.height,e.widthSegments,e.heightSegments)}}function ml(o){const e={};for(const i in o){e[i]={};for(const s in o[i]){const l=o[i][s];if(Ax(l))l.isRenderTargetTexture?(Te("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][s]=null):e[i][s]=l.clone();else if(Array.isArray(l))if(Ax(l[0])){const c=[];for(let h=0,d=l.length;h<d;h++)c[h]=l[h].clone();e[i][s]=c}else e[i][s]=l.slice();else e[i][s]=l}}return e}function ea(o){const e={};for(let i=0;i<o.length;i++){const s=ml(o[i]);for(const l in s)e[l]=s[l]}return e}function Ax(o){return o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)}function Db(o){const e=[];for(let i=0;i<o.length;i++)e.push(o[i].clone());return e}function RS(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:hn.workingColorSpace}const Ff={clone:ml,merge:ea};var Ub=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Nb=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Gi extends xl{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ub,this.fragmentShader=Nb,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ml(e.uniforms),this.uniformsGroups=Db(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const h=this.uniforms[l].value;h&&h.isTexture?i.uniforms[l]={type:"t",value:h.toJSON(e).uuid}:h&&h.isColor?i.uniforms[l]={type:"c",value:h.getHex()}:h&&h.isVector2?i.uniforms[l]={type:"v2",value:h.toArray()}:h&&h.isVector3?i.uniforms[l]={type:"v3",value:h.toArray()}:h&&h.isVector4?i.uniforms[l]={type:"v4",value:h.toArray()}:h&&h.isMatrix3?i.uniforms[l]={type:"m3",value:h.toArray()}:h&&h.isMatrix4?i.uniforms[l]={type:"m4",value:h.toArray()}:i.uniforms[l]={value:h}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const s={};for(const l in this.extensions)this.extensions[l]===!0&&(s[l]=!0);return Object.keys(s).length>0&&(i.extensions=s),i}fromJSON(e,i){if(super.fromJSON(e,i),e.uniforms!==void 0)for(const s in e.uniforms){const l=e.uniforms[s];switch(this.uniforms[s]={},l.type){case"t":this.uniforms[s].value=i[l.value]||null;break;case"c":this.uniforms[s].value=new jt().setHex(l.value);break;case"v2":this.uniforms[s].value=new Pe().fromArray(l.value);break;case"v3":this.uniforms[s].value=new it().fromArray(l.value);break;case"v4":this.uniforms[s].value=new ni().fromArray(l.value);break;case"m3":this.uniforms[s].value=new Ne().fromArray(l.value);break;case"m4":this.uniforms[s].value=new ii().fromArray(l.value);break;default:this.uniforms[s].value=l.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const s in e.extensions)this.extensions[s]=e.extensions[s];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Lb extends Gi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Ob extends xl{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=wE,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Pb extends xl{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const vf=new it,xf=new vl,hs=new it;class CS extends ia{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ii,this.projectionMatrix=new ii,this.projectionMatrixInverse=new ii,this.coordinateSystem=_s,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(vf,xf,hs),hs.x===1&&hs.y===1&&hs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vf,xf,hs.set(1,1,1)).invert()}updateWorldMatrix(e,i,s=!1){super.updateWorldMatrix(e,i,s),this.matrixWorld.decompose(vf,xf,hs),hs.x===1&&hs.y===1&&hs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vf,xf,hs.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Cr=new it,Rx=new Pe,Cx=new Pe;class Ba extends CS{constructor(e=50,i=1,s=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=s,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=Ru*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(yu*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ru*2*Math.atan(Math.tan(yu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,s){Cr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Cr.x,Cr.y).multiplyScalar(-e/Cr.z),Cr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(Cr.x,Cr.y).multiplyScalar(-e/Cr.z)}getViewSize(e,i){return this.getViewBounds(e,Rx,Cx),i.subVectors(Cx,Rx)}setViewOffset(e,i,s,l,c,h){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=c,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(yu*.5*this.fov)/this.zoom,s=2*i,l=this.aspect*s,c=-.5*l;const h=this.view;if(this.view!==null&&this.view.enabled){const g=h.fullWidth,p=h.fullHeight;c+=h.offsetX*l/g,i-=h.offsetY*s/p,l*=h.width/g,s*=h.height/p}const d=this.filmOffset;d!==0&&(c+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(c,c+l,i,i-s,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}class Wm extends CS{constructor(e=-1,i=1,s=1,l=-1,c=.1,h=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=s,this.bottom=l,this.near=c,this.far=h,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,s,l,c,h){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=c,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let c=s-e,h=s+e,d=l+i,g=l-i;if(this.view!==null&&this.view.enabled){const p=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;c+=p*this.view.offsetX,h=c+p*this.view.width,d-=v*this.view.offsetY,g=d-v*this.view.height}this.projectionMatrix.makeOrthographic(c,h,d,g,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}const rl=-90,ol=1;class zb extends ia{constructor(e,i,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new Ba(rl,ol,e,i);l.layers=this.layers,this.add(l);const c=new Ba(rl,ol,e,i);c.layers=this.layers,this.add(c);const h=new Ba(rl,ol,e,i);h.layers=this.layers,this.add(h);const d=new Ba(rl,ol,e,i);d.layers=this.layers,this.add(d);const g=new Ba(rl,ol,e,i);g.layers=this.layers,this.add(g);const p=new Ba(rl,ol,e,i);p.layers=this.layers,this.add(p)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[s,l,c,h,d,g]=i;for(const p of i)this.remove(p);if(e===_s)s.up.set(0,1,0),s.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),c.up.set(0,0,-1),c.lookAt(0,1,0),h.up.set(0,0,1),h.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),g.up.set(0,1,0),g.lookAt(0,0,-1);else if(e===Pf)s.up.set(0,-1,0),s.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),c.up.set(0,0,1),c.lookAt(0,1,0),h.up.set(0,0,-1),h.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),g.up.set(0,-1,0),g.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const p of i)this.add(p),p.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:l}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[c,h,d,g,p,v]=this.children,m=e.getRenderTarget(),_=e.getActiveCubeFace(),M=e.getActiveMipmapLevel(),T=e.xr.enabled;e.xr.enabled=!1;const C=s.texture.generateMipmaps;s.texture.generateMipmaps=!1;let y=!1;e.isWebGLRenderer===!0?y=e.state.buffers.depth.getReversed():y=e.reversedDepthBuffer,e.setRenderTarget(s,0,l),y&&e.autoClear===!1&&e.clearDepth(),e.render(i,c),e.setRenderTarget(s,1,l),y&&e.autoClear===!1&&e.clearDepth(),e.render(i,h),e.setRenderTarget(s,2,l),y&&e.autoClear===!1&&e.clearDepth(),e.render(i,d),e.setRenderTarget(s,3,l),y&&e.autoClear===!1&&e.clearDepth(),e.render(i,g),e.setRenderTarget(s,4,l),y&&e.autoClear===!1&&e.clearDepth(),e.render(i,p),s.texture.generateMipmaps=C,e.setRenderTarget(s,5,l),y&&e.autoClear===!1&&e.clearDepth(),e.render(i,v),e.setRenderTarget(m,_,M),e.xr.enabled=T,s.texture.needsPMREMUpdate=!0}}class Ib extends Ba{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class Bb{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Fb.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function Fb(){this._document.hidden===!1&&this.reset()}class Hb{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Te("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const i=performance.now();e=(i-this.oldTime)/1e3,this.oldTime=i,this.elapsedTime+=e}return e}}const Qm=class Qm{constructor(e,i,s,l){this.elements=[1,0,0,1],e!==void 0&&this.set(e,i,s,l)}identity(){return this.set(1,0,0,1),this}fromArray(e,i=0){for(let s=0;s<4;s++)this.elements[s]=e[s+i];return this}set(e,i,s,l){const c=this.elements;return c[0]=e,c[2]=i,c[1]=s,c[3]=l,this}};Qm.prototype.isMatrix2=!0;let wx=Qm;function Dx(o,e,i,s){const l=Gb(s);switch(i){case mS:return o*e;case _S:return o*e/l.components*l.byteLength;case zm:return o*e/l.components*l.byteLength;case fo:return o*e*2/l.components*l.byteLength;case Im:return o*e*2/l.components*l.byteLength;case gS:return o*e*3/l.components*l.byteLength;case Qa:return o*e*4/l.components*l.byteLength;case Bm:return o*e*4/l.components*l.byteLength;case bf:case Tf:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Af:case Rf:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case $p:case em:return Math.max(o,16)*Math.max(e,8)/4;case jp:case tm:return Math.max(o,8)*Math.max(e,8)/2;case nm:case im:case sm:case rm:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case am:case Uf:case om:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case lm:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case um:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case cm:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case fm:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case hm:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case dm:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case pm:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case mm:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case gm:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case _m:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case vm:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case xm:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case Sm:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case Mm:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case ym:case Em:case bm:return Math.ceil(o/4)*Math.ceil(e/4)*16;case Tm:case Am:return Math.ceil(o/4)*Math.ceil(e/4)*8;case Nf:case Rm:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function Gb(o){switch(o){case Fa:case fS:return{byteLength:1,components:1};case Tu:case hS:case pa:return{byteLength:2,components:1};case Om:case Pm:return{byteLength:2,components:4};case Ss:case Lm:case gs:return{byteLength:4,components:1};case dS:case pS:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Nm}}));typeof window<"u"&&(window.__THREE__?Te("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Nm);function wS(){let o=null,e=!1,i=null,s=null;function l(c,h){s=o.requestAnimationFrame(l),i(c,h)}return{start:function(){e!==!0&&i!==null&&o!==null&&(s=o.requestAnimationFrame(l),e=!0)},stop:function(){o!==null&&o.cancelAnimationFrame(s),e=!1},setAnimationLoop:function(c){i=c},setContext:function(c){o=c}}}function Vb(o){const e=new WeakMap;function i(d,g){const p=d.array,v=d.usage,m=p.byteLength,_=o.createBuffer();o.bindBuffer(g,_),o.bufferData(g,p,v),d.onUploadCallback();let M;if(p instanceof Float32Array)M=o.FLOAT;else if(typeof Float16Array<"u"&&p instanceof Float16Array)M=o.HALF_FLOAT;else if(p instanceof Uint16Array)d.isFloat16BufferAttribute?M=o.HALF_FLOAT:M=o.UNSIGNED_SHORT;else if(p instanceof Int16Array)M=o.SHORT;else if(p instanceof Uint32Array)M=o.UNSIGNED_INT;else if(p instanceof Int32Array)M=o.INT;else if(p instanceof Int8Array)M=o.BYTE;else if(p instanceof Uint8Array)M=o.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)M=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:_,type:M,bytesPerElement:p.BYTES_PER_ELEMENT,version:d.version,size:m}}function s(d,g,p){const v=g.array,m=g.updateRanges;if(o.bindBuffer(p,d),m.length===0)o.bufferSubData(p,0,v);else{m.sort((M,T)=>M.start-T.start);let _=0;for(let M=1;M<m.length;M++){const T=m[_],C=m[M];C.start<=T.start+T.count+1?T.count=Math.max(T.count,C.start+C.count-T.start):(++_,m[_]=C)}m.length=_+1;for(let M=0,T=m.length;M<T;M++){const C=m[M];o.bufferSubData(p,C.start*v.BYTES_PER_ELEMENT,v,C.start,C.count)}g.clearUpdateRanges()}g.onUploadCallback()}function l(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function c(d){d.isInterleavedBufferAttribute&&(d=d.data);const g=e.get(d);g&&(o.deleteBuffer(g.buffer),e.delete(d))}function h(d,g){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const v=e.get(d);(!v||v.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const p=e.get(d);if(p===void 0)e.set(d,i(d,g));else if(p.version<d.version){if(p.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(p.buffer,d,g),p.version=d.version}}return{get:l,remove:c,update:h}}var Xb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,kb=`#ifdef USE_ALPHAHASH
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
#endif`,Wb=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,qb=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Yb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Zb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Kb=`#ifdef USE_AOMAP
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
#endif`,Qb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Jb=`#ifdef USE_BATCHING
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
#endif`,jb=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$b=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,tT=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,eT=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,nT=`#ifdef USE_IRIDESCENCE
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
#endif`,iT=`#ifdef USE_BUMPMAP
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
#endif`,aT=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,sT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,rT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,oT=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,lT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,uT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,cT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,fT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,hT=`#define PI 3.141592653589793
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
} // validated`,dT=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,pT=`vec3 transformedNormal = objectNormal;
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
#endif`,mT=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,gT=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_T=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,vT=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xT="gl_FragColor = linearToOutputTexel( gl_FragColor );",ST=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,MT=`#ifdef USE_ENVMAP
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
#endif`,yT=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,ET=`#ifdef USE_ENVMAP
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
#endif`,bT=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,TT=`#ifdef USE_ENVMAP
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
#endif`,AT=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,RT=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,CT=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,wT=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,DT=`#ifdef USE_GRADIENTMAP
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
}`,UT=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,NT=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,LT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,OT=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,PT=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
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
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,zT=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,IT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,BT=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,FT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,HT=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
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
#endif`,GT=`uniform sampler2D dfgLUT;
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
	vec3 f0 = material.specularColorBlended;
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
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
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
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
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
}`,VT=`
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,XT=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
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
#endif`,kT=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,WT=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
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
#endif`,qT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,YT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ZT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,KT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,QT=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,JT=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,jT=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$T=`#if defined( USE_POINTS_UV )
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
#endif`,t1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,e1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,n1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,i1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,a1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,s1=`#ifdef USE_MORPHTARGETS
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
#endif`,r1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,o1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,l1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,u1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,c1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,f1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,h1=`#ifdef USE_NORMALMAP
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
#endif`,d1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,p1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,m1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,g1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,v1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,x1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,S1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,M1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,y1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,E1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,b1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,T1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
#endif`,A1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,R1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,C1=`float getShadowMask() {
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
}`,w1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,D1=`#ifdef USE_SKINNING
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
#endif`,U1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,N1=`#ifdef USE_SKINNING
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
#endif`,L1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,O1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,P1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,z1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,I1=`#ifdef USE_TRANSMISSION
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
#endif`,B1=`#ifdef USE_TRANSMISSION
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
#endif`,F1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,H1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,G1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,V1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const X1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,k1=`uniform sampler2D t2D;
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
}`,W1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,q1=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Y1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Z1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,K1=`#include <common>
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
}`,Q1=`#if DEPTH_PACKING == 3200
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
}`,J1=`#define DISTANCE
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
}`,j1=`#define DISTANCE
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
}`,$1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,tA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,eA=`uniform float scale;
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
}`,nA=`uniform vec3 diffuse;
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
}`,iA=`#include <common>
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
}`,aA=`uniform vec3 diffuse;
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
}`,sA=`#define LAMBERT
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
}`,rA=`#define LAMBERT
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
#include <cube_uv_reflection_fragment>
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
}`,oA=`#define MATCAP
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
}`,lA=`#define MATCAP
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
}`,uA=`#define NORMAL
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
}`,cA=`#define NORMAL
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
}`,fA=`#define PHONG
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
}`,hA=`#define PHONG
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
#include <cube_uv_reflection_fragment>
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
}`,dA=`#define STANDARD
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
}`,pA=`#define STANDARD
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
}`,mA=`#define TOON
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
}`,gA=`#define TOON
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
}`,_A=`uniform float size;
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
}`,vA=`uniform vec3 diffuse;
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
}`,xA=`#include <common>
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
}`,SA=`uniform vec3 color;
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
}`,MA=`uniform float rotation;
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
}`,yA=`uniform vec3 diffuse;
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
}`,Xe={alphahash_fragment:Xb,alphahash_pars_fragment:kb,alphamap_fragment:Wb,alphamap_pars_fragment:qb,alphatest_fragment:Yb,alphatest_pars_fragment:Zb,aomap_fragment:Kb,aomap_pars_fragment:Qb,batching_pars_vertex:Jb,batching_vertex:jb,begin_vertex:$b,beginnormal_vertex:tT,bsdfs:eT,iridescence_fragment:nT,bumpmap_pars_fragment:iT,clipping_planes_fragment:aT,clipping_planes_pars_fragment:sT,clipping_planes_pars_vertex:rT,clipping_planes_vertex:oT,color_fragment:lT,color_pars_fragment:uT,color_pars_vertex:cT,color_vertex:fT,common:hT,cube_uv_reflection_fragment:dT,defaultnormal_vertex:pT,displacementmap_pars_vertex:mT,displacementmap_vertex:gT,emissivemap_fragment:_T,emissivemap_pars_fragment:vT,colorspace_fragment:xT,colorspace_pars_fragment:ST,envmap_fragment:MT,envmap_common_pars_fragment:yT,envmap_pars_fragment:ET,envmap_pars_vertex:bT,envmap_physical_pars_fragment:PT,envmap_vertex:TT,fog_vertex:AT,fog_pars_vertex:RT,fog_fragment:CT,fog_pars_fragment:wT,gradientmap_pars_fragment:DT,lightmap_pars_fragment:UT,lights_lambert_fragment:NT,lights_lambert_pars_fragment:LT,lights_pars_begin:OT,lights_toon_fragment:zT,lights_toon_pars_fragment:IT,lights_phong_fragment:BT,lights_phong_pars_fragment:FT,lights_physical_fragment:HT,lights_physical_pars_fragment:GT,lights_fragment_begin:VT,lights_fragment_maps:XT,lights_fragment_end:kT,lightprobes_pars_fragment:WT,logdepthbuf_fragment:qT,logdepthbuf_pars_fragment:YT,logdepthbuf_pars_vertex:ZT,logdepthbuf_vertex:KT,map_fragment:QT,map_pars_fragment:JT,map_particle_fragment:jT,map_particle_pars_fragment:$T,metalnessmap_fragment:t1,metalnessmap_pars_fragment:e1,morphinstance_vertex:n1,morphcolor_vertex:i1,morphnormal_vertex:a1,morphtarget_pars_vertex:s1,morphtarget_vertex:r1,normal_fragment_begin:o1,normal_fragment_maps:l1,normal_pars_fragment:u1,normal_pars_vertex:c1,normal_vertex:f1,normalmap_pars_fragment:h1,clearcoat_normal_fragment_begin:d1,clearcoat_normal_fragment_maps:p1,clearcoat_pars_fragment:m1,iridescence_pars_fragment:g1,opaque_fragment:_1,packing:v1,premultiplied_alpha_fragment:x1,project_vertex:S1,dithering_fragment:M1,dithering_pars_fragment:y1,roughnessmap_fragment:E1,roughnessmap_pars_fragment:b1,shadowmap_pars_fragment:T1,shadowmap_pars_vertex:A1,shadowmap_vertex:R1,shadowmask_pars_fragment:C1,skinbase_vertex:w1,skinning_pars_vertex:D1,skinning_vertex:U1,skinnormal_vertex:N1,specularmap_fragment:L1,specularmap_pars_fragment:O1,tonemapping_fragment:P1,tonemapping_pars_fragment:z1,transmission_fragment:I1,transmission_pars_fragment:B1,uv_pars_fragment:F1,uv_pars_vertex:H1,uv_vertex:G1,worldpos_vertex:V1,background_vert:X1,background_frag:k1,backgroundCube_vert:W1,backgroundCube_frag:q1,cube_vert:Y1,cube_frag:Z1,depth_vert:K1,depth_frag:Q1,distance_vert:J1,distance_frag:j1,equirect_vert:$1,equirect_frag:tA,linedashed_vert:eA,linedashed_frag:nA,meshbasic_vert:iA,meshbasic_frag:aA,meshlambert_vert:sA,meshlambert_frag:rA,meshmatcap_vert:oA,meshmatcap_frag:lA,meshnormal_vert:uA,meshnormal_frag:cA,meshphong_vert:fA,meshphong_frag:hA,meshphysical_vert:dA,meshphysical_frag:pA,meshtoon_vert:mA,meshtoon_frag:gA,points_vert:_A,points_frag:vA,shadow_vert:xA,shadow_frag:SA,sprite_vert:MA,sprite_frag:yA},Yt={common:{diffuse:{value:new jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ne},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ne}},envmap:{envMap:{value:null},envMapRotation:{value:new Ne},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ne},normalScale:{value:new Pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new jt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new it},probesMax:{value:new it},probesResolution:{value:new it}},points:{diffuse:{value:new jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0},uvTransform:{value:new Ne}},sprite:{diffuse:{value:new jt(16777215)},opacity:{value:1},center:{value:new Pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ne},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0}}},ms={basic:{uniforms:ea([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.fog]),vertexShader:Xe.meshbasic_vert,fragmentShader:Xe.meshbasic_frag},lambert:{uniforms:ea([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,Yt.lights,{emissive:{value:new jt(0)},envMapIntensity:{value:1}}]),vertexShader:Xe.meshlambert_vert,fragmentShader:Xe.meshlambert_frag},phong:{uniforms:ea([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,Yt.lights,{emissive:{value:new jt(0)},specular:{value:new jt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphong_vert,fragmentShader:Xe.meshphong_frag},standard:{uniforms:ea([Yt.common,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.roughnessmap,Yt.metalnessmap,Yt.fog,Yt.lights,{emissive:{value:new jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag},toon:{uniforms:ea([Yt.common,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.gradientmap,Yt.fog,Yt.lights,{emissive:{value:new jt(0)}}]),vertexShader:Xe.meshtoon_vert,fragmentShader:Xe.meshtoon_frag},matcap:{uniforms:ea([Yt.common,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,{matcap:{value:null}}]),vertexShader:Xe.meshmatcap_vert,fragmentShader:Xe.meshmatcap_frag},points:{uniforms:ea([Yt.points,Yt.fog]),vertexShader:Xe.points_vert,fragmentShader:Xe.points_frag},dashed:{uniforms:ea([Yt.common,Yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xe.linedashed_vert,fragmentShader:Xe.linedashed_frag},depth:{uniforms:ea([Yt.common,Yt.displacementmap]),vertexShader:Xe.depth_vert,fragmentShader:Xe.depth_frag},normal:{uniforms:ea([Yt.common,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,{opacity:{value:1}}]),vertexShader:Xe.meshnormal_vert,fragmentShader:Xe.meshnormal_frag},sprite:{uniforms:ea([Yt.sprite,Yt.fog]),vertexShader:Xe.sprite_vert,fragmentShader:Xe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xe.background_vert,fragmentShader:Xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ne}},vertexShader:Xe.backgroundCube_vert,fragmentShader:Xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xe.cube_vert,fragmentShader:Xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xe.equirect_vert,fragmentShader:Xe.equirect_frag},distance:{uniforms:ea([Yt.common,Yt.displacementmap,{referencePosition:{value:new it},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xe.distance_vert,fragmentShader:Xe.distance_frag},shadow:{uniforms:ea([Yt.lights,Yt.fog,{color:{value:new jt(0)},opacity:{value:1}}]),vertexShader:Xe.shadow_vert,fragmentShader:Xe.shadow_frag}};ms.physical={uniforms:ea([ms.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ne},clearcoatNormalScale:{value:new Pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ne},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ne},sheen:{value:0},sheenColor:{value:new jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ne},transmissionSamplerSize:{value:new Pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ne},attenuationDistance:{value:0},attenuationColor:{value:new jt(0)},specularColor:{value:new jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ne},anisotropyVector:{value:new Pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ne}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag};const Sf={r:0,b:0,g:0},EA=new ii,DS=new Ne;DS.set(-1,0,0,0,1,0,0,0,1);function bA(o,e,i,s,l,c){const h=new jt(0);let d=l===!0?0:1,g,p,v=null,m=0,_=null;function M(P){let B=P.isScene===!0?P.background:null;if(B&&B.isTexture){const w=P.backgroundBlurriness>0;B=e.get(B,w)}return B}function T(P){let B=!1;const w=M(P);w===null?y(h,d):w&&w.isColor&&(y(w,1),B=!0);const U=o.xr.getEnvironmentBlendMode();U==="additive"?i.buffers.color.setClear(0,0,0,1,c):U==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,c),(o.autoClear||B)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function C(P,B){const w=M(B);w&&(w.isCubeTexture||w.mapping===Gf)?(p===void 0&&(p=new Ms(new Uu(1,1,1),new Gi({name:"BackgroundCubeMaterial",uniforms:ml(ms.backgroundCube.uniforms),vertexShader:ms.backgroundCube.vertexShader,fragmentShader:ms.backgroundCube.fragmentShader,side:da,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(U,D,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(p)),p.material.uniforms.envMap.value=w,p.material.uniforms.backgroundBlurriness.value=B.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=B.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4(EA.makeRotationFromEuler(B.backgroundRotation)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&p.material.uniforms.backgroundRotation.value.premultiply(DS),p.material.toneMapped=hn.getTransfer(w.colorSpace)!==Bn,(v!==w||m!==w.version||_!==o.toneMapping)&&(p.material.needsUpdate=!0,v=w,m=w.version,_=o.toneMapping),p.layers.enableAll(),P.unshift(p,p.geometry,p.material,0,0,null)):w&&w.isTexture&&(g===void 0&&(g=new Ms(new Vf(2,2),new Gi({name:"BackgroundMaterial",uniforms:ml(ms.background.uniforms),vertexShader:ms.background.vertexShader,fragmentShader:ms.background.fragmentShader,side:uo,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),g.geometry.deleteAttribute("normal"),Object.defineProperty(g.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(g)),g.material.uniforms.t2D.value=w,g.material.uniforms.backgroundIntensity.value=B.backgroundIntensity,g.material.toneMapped=hn.getTransfer(w.colorSpace)!==Bn,w.matrixAutoUpdate===!0&&w.updateMatrix(),g.material.uniforms.uvTransform.value.copy(w.matrix),(v!==w||m!==w.version||_!==o.toneMapping)&&(g.material.needsUpdate=!0,v=w,m=w.version,_=o.toneMapping),g.layers.enableAll(),P.unshift(g,g.geometry,g.material,0,0,null))}function y(P,B){P.getRGB(Sf,RS(o)),i.buffers.color.setClear(Sf.r,Sf.g,Sf.b,B,c)}function S(){p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0),g!==void 0&&(g.geometry.dispose(),g.material.dispose(),g=void 0)}return{getClearColor:function(){return h},setClearColor:function(P,B=1){h.set(P),d=B,y(h,d)},getClearAlpha:function(){return d},setClearAlpha:function(P){d=P,y(h,d)},render:T,addToRenderList:C,dispose:S}}function TA(o,e){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),s={},l=_(null);let c=l,h=!1;function d(V,K,nt,k,Q){let W=!1;const X=m(V,k,nt,K);c!==X&&(c=X,p(c.object)),W=M(V,k,nt,Q),W&&T(V,k,nt,Q),Q!==null&&e.update(Q,o.ELEMENT_ARRAY_BUFFER),(W||h)&&(h=!1,w(V,K,nt,k),Q!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(Q).buffer))}function g(){return o.createVertexArray()}function p(V){return o.bindVertexArray(V)}function v(V){return o.deleteVertexArray(V)}function m(V,K,nt,k){const Q=k.wireframe===!0;let W=s[K.id];W===void 0&&(W={},s[K.id]=W);const X=V.isInstancedMesh===!0?V.id:0;let lt=W[X];lt===void 0&&(lt={},W[X]=lt);let et=lt[nt.id];et===void 0&&(et={},lt[nt.id]=et);let dt=et[Q];return dt===void 0&&(dt=_(g()),et[Q]=dt),dt}function _(V){const K=[],nt=[],k=[];for(let Q=0;Q<i;Q++)K[Q]=0,nt[Q]=0,k[Q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:K,enabledAttributes:nt,attributeDivisors:k,object:V,attributes:{},index:null}}function M(V,K,nt,k){const Q=c.attributes,W=K.attributes;let X=0;const lt=nt.getAttributes();for(const et in lt)if(lt[et].location>=0){const pt=Q[et];let kt=W[et];if(kt===void 0&&(et==="instanceMatrix"&&V.instanceMatrix&&(kt=V.instanceMatrix),et==="instanceColor"&&V.instanceColor&&(kt=V.instanceColor)),pt===void 0||pt.attribute!==kt||kt&&pt.data!==kt.data)return!0;X++}return c.attributesNum!==X||c.index!==k}function T(V,K,nt,k){const Q={},W=K.attributes;let X=0;const lt=nt.getAttributes();for(const et in lt)if(lt[et].location>=0){let pt=W[et];pt===void 0&&(et==="instanceMatrix"&&V.instanceMatrix&&(pt=V.instanceMatrix),et==="instanceColor"&&V.instanceColor&&(pt=V.instanceColor));const kt={};kt.attribute=pt,pt&&pt.data&&(kt.data=pt.data),Q[et]=kt,X++}c.attributes=Q,c.attributesNum=X,c.index=k}function C(){const V=c.newAttributes;for(let K=0,nt=V.length;K<nt;K++)V[K]=0}function y(V){S(V,0)}function S(V,K){const nt=c.newAttributes,k=c.enabledAttributes,Q=c.attributeDivisors;nt[V]=1,k[V]===0&&(o.enableVertexAttribArray(V),k[V]=1),Q[V]!==K&&(o.vertexAttribDivisor(V,K),Q[V]=K)}function P(){const V=c.newAttributes,K=c.enabledAttributes;for(let nt=0,k=K.length;nt<k;nt++)K[nt]!==V[nt]&&(o.disableVertexAttribArray(nt),K[nt]=0)}function B(V,K,nt,k,Q,W,X){X===!0?o.vertexAttribIPointer(V,K,nt,Q,W):o.vertexAttribPointer(V,K,nt,k,Q,W)}function w(V,K,nt,k){C();const Q=k.attributes,W=nt.getAttributes(),X=K.defaultAttributeValues;for(const lt in W){const et=W[lt];if(et.location>=0){let dt=Q[lt];if(dt===void 0&&(lt==="instanceMatrix"&&V.instanceMatrix&&(dt=V.instanceMatrix),lt==="instanceColor"&&V.instanceColor&&(dt=V.instanceColor)),dt!==void 0){const pt=dt.normalized,kt=dt.itemSize,Zt=e.get(dt);if(Zt===void 0)continue;const I=Zt.buffer,mt=Zt.type,Dt=Zt.bytesPerElement,Z=mt===o.INT||mt===o.UNSIGNED_INT||dt.gpuType===Lm;if(dt.isInterleavedBufferAttribute){const ct=dt.data,Rt=ct.stride,Ct=dt.offset;if(ct.isInstancedInterleavedBuffer){for(let gt=0;gt<et.locationSize;gt++)S(et.location+gt,ct.meshPerAttribute);V.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let gt=0;gt<et.locationSize;gt++)y(et.location+gt);o.bindBuffer(o.ARRAY_BUFFER,I);for(let gt=0;gt<et.locationSize;gt++)B(et.location+gt,kt/et.locationSize,mt,pt,Rt*Dt,(Ct+kt/et.locationSize*gt)*Dt,Z)}else{if(dt.isInstancedBufferAttribute){for(let ct=0;ct<et.locationSize;ct++)S(et.location+ct,dt.meshPerAttribute);V.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let ct=0;ct<et.locationSize;ct++)y(et.location+ct);o.bindBuffer(o.ARRAY_BUFFER,I);for(let ct=0;ct<et.locationSize;ct++)B(et.location+ct,kt/et.locationSize,mt,pt,kt*Dt,kt/et.locationSize*ct*Dt,Z)}}else if(X!==void 0){const pt=X[lt];if(pt!==void 0)switch(pt.length){case 2:o.vertexAttrib2fv(et.location,pt);break;case 3:o.vertexAttrib3fv(et.location,pt);break;case 4:o.vertexAttrib4fv(et.location,pt);break;default:o.vertexAttrib1fv(et.location,pt)}}}}P()}function U(){N();for(const V in s){const K=s[V];for(const nt in K){const k=K[nt];for(const Q in k){const W=k[Q];for(const X in W)v(W[X].object),delete W[X];delete k[Q]}}delete s[V]}}function D(V){if(s[V.id]===void 0)return;const K=s[V.id];for(const nt in K){const k=K[nt];for(const Q in k){const W=k[Q];for(const X in W)v(W[X].object),delete W[X];delete k[Q]}}delete s[V.id]}function L(V){for(const K in s){const nt=s[K];for(const k in nt){const Q=nt[k];if(Q[V.id]===void 0)continue;const W=Q[V.id];for(const X in W)v(W[X].object),delete W[X];delete Q[V.id]}}}function b(V){for(const K in s){const nt=s[K],k=V.isInstancedMesh===!0?V.id:0,Q=nt[k];if(Q!==void 0){for(const W in Q){const X=Q[W];for(const lt in X)v(X[lt].object),delete X[lt];delete Q[W]}delete nt[k],Object.keys(nt).length===0&&delete s[K]}}}function N(){F(),h=!0,c!==l&&(c=l,p(c.object))}function F(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:d,reset:N,resetDefaultState:F,dispose:U,releaseStatesOfGeometry:D,releaseStatesOfObject:b,releaseStatesOfProgram:L,initAttributes:C,enableAttribute:y,disableUnusedAttributes:P}}function AA(o,e,i){let s;function l(g){s=g}function c(g,p){o.drawArrays(s,g,p),i.update(p,s,1)}function h(g,p,v){v!==0&&(o.drawArraysInstanced(s,g,p,v),i.update(p,s,v))}function d(g,p,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,g,0,p,0,v);let _=0;for(let M=0;M<v;M++)_+=p[M];i.update(_,s,1)}this.setMode=l,this.render=c,this.renderInstances=h,this.renderMultiDraw=d}function RA(o,e,i,s){let l;function c(){if(l!==void 0)return l;if(e.has("EXT_texture_filter_anisotropic")===!0){const L=e.get("EXT_texture_filter_anisotropic");l=o.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function h(L){return!(L!==Qa&&s.convert(L)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(L){const b=L===pa&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(L!==Fa&&L!==gs&&!b&&s.convert(L)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE))}function g(L){if(L==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let p=i.precision!==void 0?i.precision:"highp";const v=g(p);v!==p&&(Te("WebGLRenderer:",p,"not supported, using",v,"instead."),p=v);const m=i.logarithmicDepthBuffer===!0,_=i.reversedDepthBuffer===!0&&e.has("EXT_clip_control");i.reversedDepthBuffer===!0&&_===!1&&Te("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const M=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),T=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),C=o.getParameter(o.MAX_TEXTURE_SIZE),y=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),S=o.getParameter(o.MAX_VERTEX_ATTRIBS),P=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),B=o.getParameter(o.MAX_VARYING_VECTORS),w=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),U=o.getParameter(o.MAX_SAMPLES),D=o.getParameter(o.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:c,getMaxPrecision:g,textureFormatReadable:h,textureTypeReadable:d,precision:p,logarithmicDepthBuffer:m,reversedDepthBuffer:_,maxTextures:M,maxVertexTextures:T,maxTextureSize:C,maxCubemapSize:y,maxAttributes:S,maxVertexUniforms:P,maxVaryings:B,maxFragmentUniforms:w,maxSamples:U,samples:D}}function CA(o){const e=this;let i=null,s=0,l=!1,c=!1;const h=new Dr,d=new Ne,g={value:null,needsUpdate:!1};this.uniform=g,this.numPlanes=0,this.numIntersection=0,this.init=function(m,_){const M=m.length!==0||_||s!==0||l;return l=_,s=m.length,M},this.beginShadows=function(){c=!0,v(null)},this.endShadows=function(){c=!1},this.setGlobalState=function(m,_){i=v(m,_,0)},this.setState=function(m,_,M){const T=m.clippingPlanes,C=m.clipIntersection,y=m.clipShadows,S=o.get(m);if(!l||T===null||T.length===0||c&&!y)c?v(null):p();else{const P=c?0:s,B=P*4;let w=S.clippingState||null;g.value=w,w=v(T,_,B,M);for(let U=0;U!==B;++U)w[U]=i[U];S.clippingState=w,this.numIntersection=C?this.numPlanes:0,this.numPlanes+=P}};function p(){g.value!==i&&(g.value=i,g.needsUpdate=s>0),e.numPlanes=s,e.numIntersection=0}function v(m,_,M,T){const C=m!==null?m.length:0;let y=null;if(C!==0){if(y=g.value,T!==!0||y===null){const S=M+C*4,P=_.matrixWorldInverse;d.getNormalMatrix(P),(y===null||y.length<S)&&(y=new Float32Array(S));for(let B=0,w=M;B!==C;++B,w+=4)h.copy(m[B]).applyMatrix4(P,d),h.normal.toArray(y,w),y[w+3]=h.constant}g.value=y,g.needsUpdate=!0}return e.numPlanes=C,e.numIntersection=0,y}}const fl=4,wA=6,DA=20,UA=256,_u=new Wm,Ux=new jt;let Pp=null,zp=0,Ip=0,Bp=!1;const NA=new it,so=new it;class Nx{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,i=0,s=.1,l=100,c={}){const{size:h=256,position:d=NA}=c;Pp=this._renderer.getRenderTarget(),zp=this._renderer.getActiveCubeFace(),Ip=this._renderer.getActiveMipmapLevel(),Bp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(h);const g=this._allocateTargets();return g.depthBuffer=!0,this._sceneToCubeUV(e,s,l,g,d),i>0&&this._blur(g,0,0,i),this._applyPMREM(g),this._cleanup(g),g}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Px(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ox(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Pp,zp,Ip),this._renderer.xr.enabled=Bp,e.scissorTest=!1,ll(e,0,0,e.width,e.height)}_fromTexture(e,i){e.mapping===co||e.mapping===pl?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Pp=this._renderer.getRenderTarget(),zp=this._renderer.getActiveCubeFace(),Ip=this._renderer.getActiveMipmapLevel(),Bp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=i||this._allocateTargets();return this._textureToCubeUV(e,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,s={magFilter:hi,minFilter:hi,generateMipmaps:!1,type:pa,format:Qa,colorSpace:Lf,depthBuffer:!1},l=Lx(e,i,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Lx(e,i,s);const{_lodMax:c}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=LA(c)),this._blurMaterial=PA(c,e,i),this._ggxMaterial=OA(c,e,i)}return l}_compileMaterial(e){const i=new Ms(new $n,e);this._renderer.compile(i,_u)}_sceneToCubeUV(e,i,s,l,c){const g=new Ba(90,1,i,s),p=[1,-1,1,1,1,1],v=[1,1,1,-1,-1,-1],m=this._renderer,_=m.autoClear,M=m.toneMapping;m.getClearColor(Ux),m.toneMapping=xs,m.autoClear=!1,m.state.buffers.depth.getReversed()&&(m.setRenderTarget(l),m.clearDepth(),m.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Ms(new Uu,new km({name:"PMREM.Background",side:da,depthWrite:!1,depthTest:!1})));const C=this._backgroundBox,y=C.material;let S=!1;const P=e.background;P?P.isColor&&(y.color.copy(P),e.background=null,S=!0):(y.color.copy(Ux),S=!0);for(let B=0;B<6;B++){const w=B%3;w===0?(g.up.set(0,p[B],0),g.position.set(c.x,c.y,c.z),g.lookAt(c.x+v[B],c.y,c.z)):w===1?(g.up.set(0,0,p[B]),g.position.set(c.x,c.y,c.z),g.lookAt(c.x,c.y+v[B],c.z)):(g.up.set(0,p[B],0),g.position.set(c.x,c.y,c.z),g.lookAt(c.x,c.y,c.z+v[B]));const U=this._cubeSize;ll(l,w*U,B>2?U:0,U,U),m.setRenderTarget(l),S&&m.render(C,g),m.render(e,g)}m.toneMapping=M,m.autoClear=_,e.background=P}_textureToCubeUV(e,i){const s=this._renderer,l=e.mapping===co||e.mapping===pl;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=Px()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ox());const c=l?this._cubemapMaterial:this._equirectMaterial,h=this._lodMeshes[0];h.material=c;const d=c.uniforms;d.envMap.value=e;const g=this._cubeSize;ll(i,0,0,3*g,2*g),s.setRenderTarget(i),s.render(h,_u)}_applyPMREM(e){const i=this._renderer,s=i.autoClear;i.autoClear=!1;const l=this._lodMeshes.length;for(let c=1;c<l;c++)this._applyGGXFilter(e,c-1,c);i.autoClear=s}_applyGGXFilter(e,i,s){const l=this._renderer,c=this._pingPongRenderTarget,h=this._ggxMaterial,d=this._lodMeshes[s];d.material=h;const g=h.uniforms,p=s/(this._lodMeshes.length-1),v=i/(this._lodMeshes.length-1),m=Math.sqrt(p*p-v*v),_=p*1.25,M=m*_,{_lodMax:T}=this,C=this._sizeLods[s],y=3*C*(s>T-fl?s-T+fl:0),S=4*(this._cubeSize-C);g.envMap.value=e.texture,g.roughness.value=M,g.mipInt.value=T-i,ll(c,y,S,3*C,2*C),l.setRenderTarget(c),l.render(d,_u),g.envMap.value=c.texture,g.roughness.value=0,g.mipInt.value=T-s,ll(e,y,S,3*C,2*C),l.setRenderTarget(e),l.render(d,_u)}_blur(e,i,s,l){const c=this._pingPongRenderTarget,h=Math.min(l,Math.PI)/Math.SQRT2;this._blurPass(e,c,i,s,h),this._blurPass(c,e,s,s,h)}_blurPass(e,i,s,l,c){const h=this._renderer,d=this._blurMaterial,g=this._lodMeshes[l];g.material=d;const p=d.uniforms;p.envMap.value=e.texture,p.sigma.value=c,p.mipInt.value=this._lodMax-s;const v=this._sizeLods[l],m=3*v*(l>this._lodMax-fl?l-this._lodMax+fl:0),_=4*(this._cubeSize-v);ll(i,m,_,3*v,2*v),h.setRenderTarget(i),h.render(g,_u)}}function LA(o){const e=[],i=[];let s=o;const l=o-fl+1+wA;for(let c=0;c<l;c++){const h=Math.pow(2,s);e.push(h);const d=1/(h-2),g=-d,p=1+d,v=[g,g,p,g,p,p,g,g,p,p,g,p],m=6,_=6,M=3,T=new Float32Array(M*_*m),C=new Float32Array(M*_*m);for(let S=0;S<m;S++){const P=S%3*2/3-1,B=S>2?0:-1,w=[P,B,0,P+2/3,B,0,P+2/3,B+1,0,P,B,0,P+2/3,B+1,0,P,B+1,0];T.set(w,M*_*S);for(let U=0;U<_;U++){const D=v[U*2]*2-1,L=v[U*2+1]*2-1;S===0?so.set(1,L,D):S===1?so.set(-D,1,-L):S===2?so.set(-D,L,1):S===3?so.set(-1,L,-D):S===4?so.set(-D,-1,L):so.set(D,L,-1),so.toArray(C,(S*_+U)*M)}}const y=new $n;y.setAttribute("position",new yn(T,M)),y.setAttribute("outputDirection",new yn(C,M)),i.push(new Ms(y,null)),s>fl&&s--}return{lodMeshes:i,sizeLods:e}}function Lx(o,e,i){const s=new na(o,e,i);return s.texture.mapping=Gf,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function ll(o,e,i,s,l){o.viewport.set(e,i,s,l),o.scissor.set(e,i,s,l)}function OA(o,e,i){return new Gi({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:UA,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Xf(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:vs,depthTest:!1,depthWrite:!1})}function PA(o,e,i){return new Gi({name:"SphericalGaussianBlur",defines:{SAMPLES:DA,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Xf(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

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

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:vs,depthTest:!1,depthWrite:!1})}function Ox(){return new Gi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Xf(),fragmentShader:`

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
		`,blending:vs,depthTest:!1,depthWrite:!1})}function Px(){return new Gi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Xf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:vs,depthTest:!1,depthWrite:!1})}function Xf(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}class US extends na{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const s={width:e,height:e,depth:1},l=[s,s,s,s,s,s];this.texture=new TS(l),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new Uu(5,5,5),c=new Gi({name:"CubemapFromEquirect",uniforms:ml(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:da,blending:vs});c.uniforms.tEquirect.value=i;const h=new Ms(l,c),d=i.minFilter;return i.minFilter===ro&&(i.minFilter=hi),new zb(1,10,this).update(e,h),i.minFilter=d,h.geometry.dispose(),h.material.dispose(),this}clear(e,i=!0,s=!0,l=!0){const c=e.getRenderTarget();for(let h=0;h<6;h++)e.setRenderTarget(this,h),e.clear(i,s,l);e.setRenderTarget(c)}}function zA(o){let e=new WeakMap,i=new WeakMap,s=null;function l(_,M=!1){return _==null?null:M?h(_):c(_)}function c(_){if(_&&_.isTexture){const M=_.mapping;if(M===lp||M===up)if(e.has(_)){const T=e.get(_).texture;return d(T,_.mapping)}else{const T=_.image;if(T&&T.height>0){const C=new US(T.height);return C.fromEquirectangularTexture(o,_),e.set(_,C),_.addEventListener("dispose",p),d(C.texture,_.mapping)}else return null}}return _}function h(_){if(_&&_.isTexture){const M=_.mapping,T=M===lp||M===up,C=M===co||M===pl;if(T||C){let y=i.get(_);const S=y!==void 0?y.texture.pmremVersion:0;if(_.isRenderTargetTexture&&_.pmremVersion!==S)return s===null&&(s=new Nx(o)),y=T?s.fromEquirectangular(_,y):s.fromCubemap(_,y),y.texture.pmremVersion=_.pmremVersion,i.set(_,y),y.texture;if(y!==void 0)return y.texture;{const P=_.image;return T&&P&&P.height>0||C&&P&&g(P)?(s===null&&(s=new Nx(o)),y=T?s.fromEquirectangular(_):s.fromCubemap(_),y.texture.pmremVersion=_.pmremVersion,i.set(_,y),_.addEventListener("dispose",v),y.texture):null}}}return _}function d(_,M){return M===lp?_.mapping=co:M===up&&(_.mapping=pl),_}function g(_){let M=0;const T=6;for(let C=0;C<T;C++)_[C]!==void 0&&M++;return M===T}function p(_){const M=_.target;M.removeEventListener("dispose",p);const T=e.get(M);T!==void 0&&(e.delete(M),T.dispose())}function v(_){const M=_.target;M.removeEventListener("dispose",v);const T=i.get(M);T!==void 0&&(i.delete(M),T.dispose())}function m(){e=new WeakMap,i=new WeakMap,s!==null&&(s.dispose(),s=null)}return{get:l,dispose:m}}function IA(o){const e={};function i(s){if(e[s]!==void 0)return e[s];const l=o.getExtension(s);return e[s]=l,l}return{has:function(s){return i(s)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(s){const l=i(s);return l===null&&hl("WebGLRenderer: "+s+" extension not supported."),l}}}function BA(o,e,i,s){const l={},c=new WeakMap;function h(m){const _=m.target;_.index!==null&&e.remove(_.index);for(const T in _.attributes)e.remove(_.attributes[T]);_.removeEventListener("dispose",h),delete l[_.id];const M=c.get(_);M&&(e.remove(M),c.delete(_)),s.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,i.memory.geometries--}function d(m,_){return l[_.id]===!0||(_.addEventListener("dispose",h),l[_.id]=!0,i.memory.geometries++),_}function g(m){const _=m.attributes;for(const M in _)e.update(_[M],o.ARRAY_BUFFER)}function p(m){const _=[],M=m.index,T=m.attributes.position;let C=0;if(T===void 0)return;if(M!==null){const P=M.array;C=M.version;for(let B=0,w=P.length;B<w;B+=3){const U=P[B+0],D=P[B+1],L=P[B+2];_.push(U,D,D,L,L,U)}}else{const P=T.array;C=T.version;for(let B=0,w=P.length/3-1;B<w;B+=3){const U=B+0,D=B+1,L=B+2;_.push(U,D,D,L,L,U)}}const y=new(T.count>=65535?ES:yS)(_,1);y.version=C;const S=c.get(m);S&&e.remove(S),c.set(m,y)}function v(m){const _=c.get(m);if(_){const M=m.index;M!==null&&_.version<M.version&&p(m)}else p(m);return c.get(m)}return{get:d,update:g,getWireframeAttribute:v}}function FA(o,e,i){let s;function l(m){s=m}let c,h;function d(m){c=m.type,h=m.bytesPerElement}function g(m,_){o.drawElements(s,_,c,m*h),i.update(_,s,1)}function p(m,_,M){M!==0&&(o.drawElementsInstanced(s,_,c,m*h,M),i.update(_,s,M))}function v(m,_,M){if(M===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,_,0,c,m,0,M);let C=0;for(let y=0;y<M;y++)C+=_[y];i.update(C,s,1)}this.setMode=l,this.setIndex=d,this.render=g,this.renderInstances=p,this.renderMultiDraw=v}function HA(o){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function s(c,h,d){switch(i.calls++,h){case o.TRIANGLES:i.triangles+=d*(c/3);break;case o.LINES:i.lines+=d*(c/2);break;case o.LINE_STRIP:i.lines+=d*(c-1);break;case o.LINE_LOOP:i.lines+=d*c;break;case o.POINTS:i.points+=d*c;break;default:_n("WebGLInfo: Unknown draw mode:",h);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:l,update:s}}function GA(o,e,i){const s=new WeakMap,l=new ni;function c(h,d,g){const p=h.morphTargetInfluences,v=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,m=v!==void 0?v.length:0;let _=s.get(d);if(_===void 0||_.count!==m){let F=function(){b.dispose(),s.delete(d),d.removeEventListener("dispose",F)};var M=F;_!==void 0&&_.texture.dispose();const T=d.morphAttributes.position!==void 0,C=d.morphAttributes.normal!==void 0,y=d.morphAttributes.color!==void 0,S=d.morphAttributes.position||[],P=d.morphAttributes.normal||[],B=d.morphAttributes.color||[];let w=0;T===!0&&(w=1),C===!0&&(w=2),y===!0&&(w=3);let U=d.attributes.position.count*w,D=1;U>e.maxTextureSize&&(D=Math.ceil(U/e.maxTextureSize),U=e.maxTextureSize);const L=new Float32Array(U*D*4*m),b=new xS(L,U,D,m);b.type=gs,b.needsUpdate=!0;const N=w*4;for(let V=0;V<m;V++){const K=S[V],nt=P[V],k=B[V],Q=U*D*4*V;for(let W=0;W<K.count;W++){const X=W*N;T===!0&&(l.fromBufferAttribute(K,W),L[Q+X+0]=l.x,L[Q+X+1]=l.y,L[Q+X+2]=l.z,L[Q+X+3]=0),C===!0&&(l.fromBufferAttribute(nt,W),L[Q+X+4]=l.x,L[Q+X+5]=l.y,L[Q+X+6]=l.z,L[Q+X+7]=0),y===!0&&(l.fromBufferAttribute(k,W),L[Q+X+8]=l.x,L[Q+X+9]=l.y,L[Q+X+10]=l.z,L[Q+X+11]=k.itemSize===4?l.w:1)}}_={count:m,texture:b,size:new Pe(U,D)},s.set(d,_),d.addEventListener("dispose",F)}if(h.isInstancedMesh===!0&&h.morphTexture!==null)g.getUniforms().setValue(o,"morphTexture",h.morphTexture,i);else{let T=0;for(let y=0;y<p.length;y++)T+=p[y];const C=d.morphTargetsRelative?1:1-T;g.getUniforms().setValue(o,"morphTargetBaseInfluence",C),g.getUniforms().setValue(o,"morphTargetInfluences",p)}g.getUniforms().setValue(o,"morphTargetsTexture",_.texture,i),g.getUniforms().setValue(o,"morphTargetsTextureSize",_.size)}return{update:c}}function VA(o,e,i,s,l){let c=new WeakMap;function h(p){const v=l.render.frame,m=p.geometry,_=e.get(p,m);if(c.get(_)!==v&&(e.update(_),c.set(_,v)),p.isInstancedMesh&&(p.hasEventListener("dispose",g)===!1&&p.addEventListener("dispose",g),c.get(p)!==v&&(i.update(p.instanceMatrix,o.ARRAY_BUFFER),p.instanceColor!==null&&i.update(p.instanceColor,o.ARRAY_BUFFER),c.set(p,v))),p.isSkinnedMesh){const M=p.skeleton;c.get(M)!==v&&(M.update(),c.set(M,v))}return _}function d(){c=new WeakMap}function g(p){const v=p.target;v.removeEventListener("dispose",g),s.releaseStatesOfObject(v),i.remove(v.instanceMatrix),v.instanceColor!==null&&i.remove(v.instanceColor)}return{update:h,dispose:d}}const XA={[iS]:"LINEAR_TONE_MAPPING",[aS]:"REINHARD_TONE_MAPPING",[sS]:"CINEON_TONE_MAPPING",[rS]:"ACES_FILMIC_TONE_MAPPING",[lS]:"AGX_TONE_MAPPING",[uS]:"NEUTRAL_TONE_MAPPING",[oS]:"CUSTOM_TONE_MAPPING"};function kA(o,e,i,s,l,c){const h=new na(e,i,{type:o,depthBuffer:l,stencilBuffer:c,samples:s?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let d=null,g=null;const p=new $n;p.setAttribute("position",new Ra([-1,3,0,-1,-1,0,3,-1,0],3)),p.setAttribute("uv",new Ra([0,2,0,0,2,0],2));const v=new Lb({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),m=new Ms(p,v),_=new Wm(-1,1,1,-1,0,1);let M=null,T=null,C=!1,y,S=null,P=[],B=!1;this.setSize=function(w,U){h.setSize(w,U),d!==null&&d.setSize(w,U),g!==null&&g.setSize(w,U);for(let D=0;D<P.length;D++){const L=P[D];L.setSize&&L.setSize(w,U)}},this.setEffects=function(w){P=w,B=P.length>0&&P[0].isRenderPass===!0;const U=h.width,D=h.height;P.length>0&&d===null&&(d=new na(U,D,{type:pa,depthBuffer:!1,stencilBuffer:!1}),g=new na(U,D,{type:pa,depthBuffer:!1,stencilBuffer:!1}));for(let L=0;L<P.length;L++){const b=P[L];b.setSize&&b.setSize(U,D)}},this.begin=function(w,U){if(C||w.toneMapping===xs&&P.length===0)return!1;if(S=U,U!==null){const D=U.width,L=U.height;(h.width!==D||h.height!==L)&&this.setSize(D,L)}return B===!1&&w.setRenderTarget(h),y=w.toneMapping,w.toneMapping=xs,!0},this.hasRenderPass=function(){return B},this.end=function(w,U){w.toneMapping=y,C=!0;let D=h,L=d;for(let b=0;b<P.length;b++){const N=P[b];N.enabled!==!1&&(N.render(w,L,D,U),N.needsSwap!==!1&&(D=L,L=L===d?g:d))}if(M!==w.outputColorSpace||T!==w.toneMapping){M=w.outputColorSpace,T=w.toneMapping,v.defines={},hn.getTransfer(M)===Bn&&(v.defines.SRGB_TRANSFER="");const b=XA[T];b&&(v.defines[b]=""),v.needsUpdate=!0}v.uniforms.tDiffuse.value=D.texture,w.setRenderTarget(S),w.render(m,_),S=null,C=!1},this.isCompositing=function(){return C},this.dispose=function(){h.dispose(),d!==null&&d.dispose(),g!==null&&g.dispose(),p.dispose(),v.dispose()}}const NS=new Vi,wm=new Cu(1,1),LS=new xS,OS=new cb,PS=new TS,zx=[],Ix=[],Bx=new Float32Array(16),Fx=new Float32Array(9),Hx=new Float32Array(4);function Sl(o,e,i){const s=o[0];if(s<=0||s>0)return o;const l=e*i;let c=zx[l];if(c===void 0&&(c=new Float32Array(l),zx[l]=c),e!==0){s.toArray(c,0);for(let h=1,d=0;h!==e;++h)d+=i,o[h].toArray(c,d)}return c}function pi(o,e){if(o.length!==e.length)return!1;for(let i=0,s=o.length;i<s;i++)if(o[i]!==e[i])return!1;return!0}function mi(o,e){for(let i=0,s=e.length;i<s;i++)o[i]=e[i]}function kf(o,e){let i=Ix[e];i===void 0&&(i=new Int32Array(e),Ix[e]=i);for(let s=0;s!==e;++s)i[s]=o.allocateTextureUnit();return i}function WA(o,e){const i=this.cache;i[0]!==e&&(o.uniform1f(this.addr,e),i[0]=e)}function qA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(pi(i,e))return;o.uniform2fv(this.addr,e),mi(i,e)}}function YA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(pi(i,e))return;o.uniform3fv(this.addr,e),mi(i,e)}}function ZA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(pi(i,e))return;o.uniform4fv(this.addr,e),mi(i,e)}}function KA(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(pi(i,e))return;o.uniformMatrix2fv(this.addr,!1,e),mi(i,e)}else{if(pi(i,s))return;Hx.set(s),o.uniformMatrix2fv(this.addr,!1,Hx),mi(i,s)}}function QA(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(pi(i,e))return;o.uniformMatrix3fv(this.addr,!1,e),mi(i,e)}else{if(pi(i,s))return;Fx.set(s),o.uniformMatrix3fv(this.addr,!1,Fx),mi(i,s)}}function JA(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(pi(i,e))return;o.uniformMatrix4fv(this.addr,!1,e),mi(i,e)}else{if(pi(i,s))return;Bx.set(s),o.uniformMatrix4fv(this.addr,!1,Bx),mi(i,s)}}function jA(o,e){const i=this.cache;i[0]!==e&&(o.uniform1i(this.addr,e),i[0]=e)}function $A(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(pi(i,e))return;o.uniform2iv(this.addr,e),mi(i,e)}}function t3(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(pi(i,e))return;o.uniform3iv(this.addr,e),mi(i,e)}}function e3(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(pi(i,e))return;o.uniform4iv(this.addr,e),mi(i,e)}}function n3(o,e){const i=this.cache;i[0]!==e&&(o.uniform1ui(this.addr,e),i[0]=e)}function i3(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(pi(i,e))return;o.uniform2uiv(this.addr,e),mi(i,e)}}function a3(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(pi(i,e))return;o.uniform3uiv(this.addr,e),mi(i,e)}}function s3(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(pi(i,e))return;o.uniform4uiv(this.addr,e),mi(i,e)}}function r3(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l);let c;this.type===o.SAMPLER_2D_SHADOW?(wm.compareFunction=i.isReversedDepthBuffer()?Hm:Fm,c=wm):c=NS,i.setTexture2D(e||c,l)}function o3(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture3D(e||OS,l)}function l3(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTextureCube(e||PS,l)}function u3(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture2DArray(e||LS,l)}function c3(o){switch(o){case 5126:return WA;case 35664:return qA;case 35665:return YA;case 35666:return ZA;case 35674:return KA;case 35675:return QA;case 35676:return JA;case 5124:case 35670:return jA;case 35667:case 35671:return $A;case 35668:case 35672:return t3;case 35669:case 35673:return e3;case 5125:return n3;case 36294:return i3;case 36295:return a3;case 36296:return s3;case 35678:case 36198:case 36298:case 36306:case 35682:return r3;case 35679:case 36299:case 36307:return o3;case 35680:case 36300:case 36308:case 36293:return l3;case 36289:case 36303:case 36311:case 36292:return u3}}function f3(o,e){o.uniform1fv(this.addr,e)}function h3(o,e){const i=Sl(e,this.size,2);o.uniform2fv(this.addr,i)}function d3(o,e){const i=Sl(e,this.size,3);o.uniform3fv(this.addr,i)}function p3(o,e){const i=Sl(e,this.size,4);o.uniform4fv(this.addr,i)}function m3(o,e){const i=Sl(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function g3(o,e){const i=Sl(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function _3(o,e){const i=Sl(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function v3(o,e){o.uniform1iv(this.addr,e)}function x3(o,e){o.uniform2iv(this.addr,e)}function S3(o,e){o.uniform3iv(this.addr,e)}function M3(o,e){o.uniform4iv(this.addr,e)}function y3(o,e){o.uniform1uiv(this.addr,e)}function E3(o,e){o.uniform2uiv(this.addr,e)}function b3(o,e){o.uniform3uiv(this.addr,e)}function T3(o,e){o.uniform4uiv(this.addr,e)}function A3(o,e,i){const s=this.cache,l=e.length,c=kf(i,l);pi(s,c)||(o.uniform1iv(this.addr,c),mi(s,c));let h;this.type===o.SAMPLER_2D_SHADOW?h=wm:h=NS;for(let d=0;d!==l;++d)i.setTexture2D(e[d]||h,c[d])}function R3(o,e,i){const s=this.cache,l=e.length,c=kf(i,l);pi(s,c)||(o.uniform1iv(this.addr,c),mi(s,c));for(let h=0;h!==l;++h)i.setTexture3D(e[h]||OS,c[h])}function C3(o,e,i){const s=this.cache,l=e.length,c=kf(i,l);pi(s,c)||(o.uniform1iv(this.addr,c),mi(s,c));for(let h=0;h!==l;++h)i.setTextureCube(e[h]||PS,c[h])}function w3(o,e,i){const s=this.cache,l=e.length,c=kf(i,l);pi(s,c)||(o.uniform1iv(this.addr,c),mi(s,c));for(let h=0;h!==l;++h)i.setTexture2DArray(e[h]||LS,c[h])}function D3(o){switch(o){case 5126:return f3;case 35664:return h3;case 35665:return d3;case 35666:return p3;case 35674:return m3;case 35675:return g3;case 35676:return _3;case 5124:case 35670:return v3;case 35667:case 35671:return x3;case 35668:case 35672:return S3;case 35669:case 35673:return M3;case 5125:return y3;case 36294:return E3;case 36295:return b3;case 36296:return T3;case 35678:case 36198:case 36298:case 36306:case 35682:return A3;case 35679:case 36299:case 36307:return R3;case 35680:case 36300:case 36308:case 36293:return C3;case 36289:case 36303:case 36311:case 36292:return w3}}class U3{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.setValue=c3(i.type)}}class N3{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=D3(i.type)}}class L3{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,s){const l=this.seq;for(let c=0,h=l.length;c!==h;++c){const d=l[c];d.setValue(e,i[d.id],s)}}}const Fp=/(\w+)(\])?(\[|\.)?/g;function Gx(o,e){o.seq.push(e),o.map[e.id]=e}function O3(o,e,i){const s=o.name,l=s.length;for(Fp.lastIndex=0;;){const c=Fp.exec(s),h=Fp.lastIndex;let d=c[1];const g=c[2]==="]",p=c[3];if(g&&(d=d|0),p===void 0||p==="["&&h+2===l){Gx(i,p===void 0?new U3(d,o,e):new N3(d,o,e));break}else{let m=i.map[d];m===void 0&&(m=new L3(d),Gx(i,m)),i=m}}}class wf{constructor(e,i){this.seq=[],this.map={};const s=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let h=0;h<s;++h){const d=e.getActiveUniform(i,h),g=e.getUniformLocation(i,d.name);O3(d,g,this)}const l=[],c=[];for(const h of this.seq)h.type===e.SAMPLER_2D_SHADOW||h.type===e.SAMPLER_CUBE_SHADOW||h.type===e.SAMPLER_2D_ARRAY_SHADOW?l.push(h):c.push(h);l.length>0&&(this.seq=l.concat(c))}setValue(e,i,s,l){const c=this.map[i];c!==void 0&&c.setValue(e,s,l)}setOptional(e,i,s){const l=i[s];l!==void 0&&this.setValue(e,s,l)}static upload(e,i,s,l){for(let c=0,h=i.length;c!==h;++c){const d=i[c],g=s[d.id];g.needsUpdate!==!1&&d.setValue(e,g.value,l)}}static seqWithValue(e,i){const s=[];for(let l=0,c=e.length;l!==c;++l){const h=e[l];h.id in i&&s.push(h)}return s}}function Vx(o,e,i){const s=o.createShader(e);return o.shaderSource(s,i),o.compileShader(s),s}const P3=37297;let z3=0;function I3(o,e){const i=o.split(`
`),s=[],l=Math.max(e-6,0),c=Math.min(e+6,i.length);for(let h=l;h<c;h++){const d=h+1;s.push(`${d===e?">":" "} ${d}: ${i[h]}`)}return s.join(`
`)}const Xx=new Ne;function B3(o){hn._getMatrix(Xx,hn.workingColorSpace,o);const e=`mat3( ${Xx.elements.map(i=>i.toFixed(4))} )`;switch(hn.getTransfer(o)){case Of:return[e,"LinearTransferOETF"];case Bn:return[e,"sRGBTransferOETF"];default:return Te("WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function kx(o,e,i){const s=o.getShaderParameter(e,o.COMPILE_STATUS),c=(o.getShaderInfoLog(e)||"").trim();if(s&&c==="")return"";const h=/ERROR: 0:(\d+)/.exec(c);if(h){const d=parseInt(h[1]);return i.toUpperCase()+`

`+c+`

`+I3(o.getShaderSource(e),d)}else return c}function F3(o,e){const i=B3(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}const H3={[iS]:"Linear",[aS]:"Reinhard",[sS]:"Cineon",[rS]:"ACESFilmic",[lS]:"AgX",[uS]:"Neutral",[oS]:"Custom"};function G3(o,e){const i=H3[e];return i===void 0?(Te("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+o+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const Mf=new it;function V3(){hn.getLuminanceCoefficients(Mf);const o=Mf.x.toFixed(4),e=Mf.y.toFixed(4),i=Mf.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function X3(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Su).join(`
`)}function k3(o){const e=[];for(const i in o){const s=o[i];s!==!1&&e.push("#define "+i+" "+s)}return e.join(`
`)}function W3(o,e){const i={},s=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let l=0;l<s;l++){const c=o.getActiveAttrib(e,l),h=c.name;let d=1;c.type===o.FLOAT_MAT2&&(d=2),c.type===o.FLOAT_MAT3&&(d=3),c.type===o.FLOAT_MAT4&&(d=4),i[h]={type:c.type,location:o.getAttribLocation(e,h),locationSize:d}}return i}function Su(o){return o!==""}function Wx(o,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function qx(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const q3=/^[ \t]*#include +<([\w\d./]+)>/gm;function Dm(o){return o.replace(q3,Z3)}const Y3=new Map;function Z3(o,e){let i=Xe[e];if(i===void 0){const s=Y3.get(e);if(s!==void 0)i=Xe[s],Te('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,s);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return Dm(i)}const K3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yx(o){return o.replace(K3,Q3)}function Q3(o,e,i,s){let l="";for(let c=parseInt(e);c<parseInt(i);c++)l+=s.replace(/\[\s*i\s*\]/g,"[ "+c+" ]").replace(/UNROLLED_LOOP_INDEX/g,c);return l}function Zx(o){let e=`precision ${o.precision} float;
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
#define LOW_PRECISION`),e}const J3={[Ef]:"SHADOWMAP_TYPE_PCF",[xu]:"SHADOWMAP_TYPE_VSM"};function j3(o){return J3[o.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const $3={[co]:"ENVMAP_TYPE_CUBE",[pl]:"ENVMAP_TYPE_CUBE",[Gf]:"ENVMAP_TYPE_CUBE_UV"};function tR(o){return o.envMap===!1?"ENVMAP_TYPE_CUBE":$3[o.envMapMode]||"ENVMAP_TYPE_CUBE"}const eR={[pl]:"ENVMAP_MODE_REFRACTION"};function nR(o){return o.envMap===!1?"ENVMAP_MODE_REFLECTION":eR[o.envMapMode]||"ENVMAP_MODE_REFLECTION"}const iR={[nS]:"ENVMAP_BLENDING_MULTIPLY",[AE]:"ENVMAP_BLENDING_MIX",[RE]:"ENVMAP_BLENDING_ADD"};function aR(o){return o.envMap===!1?"ENVMAP_BLENDING_NONE":iR[o.combine]||"ENVMAP_BLENDING_NONE"}function sR(o){const e=o.envMapCubeUVHeight;if(e===null)return null;const i=Math.log2(e)-2,s=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:s,maxMip:i}}function rR(o,e,i,s){const l=o.getContext(),c=i.defines;let h=i.vertexShader,d=i.fragmentShader;const g=j3(i),p=tR(i),v=nR(i),m=aR(i),_=sR(i),M=X3(i),T=k3(c),C=l.createProgram();let y,S,P=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(y=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T].filter(Su).join(`
`),y.length>0&&(y+=`
`),S=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T].filter(Su).join(`
`),S.length>0&&(S+=`
`)):(y=[Zx(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+v:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexNormals?"#define HAS_NORMAL":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+g:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Su).join(`
`),S=[Zx(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+p:"",i.envMap?"#define "+v:"",i.envMap?"#define "+m:"",_?"#define CUBEUV_TEXEL_WIDTH "+_.texelWidth:"",_?"#define CUBEUV_TEXEL_HEIGHT "+_.texelHeight:"",_?"#define CUBEUV_MAX_MIP "+_.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.retroreflection?"#define USE_RETROREFLECTION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas||i.batchingColor?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+g:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==xs?"#define TONE_MAPPING":"",i.toneMapping!==xs?Xe.tonemapping_pars_fragment:"",i.toneMapping!==xs?G3("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",Xe.colorspace_pars_fragment,F3("linearToOutputTexel",i.outputColorSpace),V3(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(Su).join(`
`)),h=Dm(h),h=Wx(h,i),h=qx(h,i),d=Dm(d),d=Wx(d,i),d=qx(d,i),h=Yx(h),d=Yx(d),i.isRawShaderMaterial!==!0&&(P=`#version 300 es
`,y=[M,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,S=["#define varying in",i.glslVersion===ex?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===ex?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+S);const B=P+y+h,w=P+S+d,U=Vx(l,l.VERTEX_SHADER,B),D=Vx(l,l.FRAGMENT_SHADER,w);l.attachShader(C,U),l.attachShader(C,D),i.index0AttributeName!==void 0?l.bindAttribLocation(C,0,i.index0AttributeName):i.hasPositionAttribute===!0&&l.bindAttribLocation(C,0,"position"),l.linkProgram(C);function L(V){if(o.debug.checkShaderErrors){const K=l.getProgramInfoLog(C)||"",nt=l.getShaderInfoLog(U)||"",k=l.getShaderInfoLog(D)||"",Q=K.trim(),W=nt.trim(),X=k.trim();let lt=!0,et=!0;if(l.getProgramParameter(C,l.LINK_STATUS)===!1)if(lt=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(l,C,U,D);else{const dt=kx(l,U,"vertex"),pt=kx(l,D,"fragment");_n("WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(C,l.VALIDATE_STATUS)+`

Material Name: `+V.name+`
Material Type: `+V.type+`

Program Info Log: `+Q+`
`+dt+`
`+pt)}else Q!==""?Te("WebGLProgram: Program Info Log:",Q):(W===""||X==="")&&(et=!1);et&&(V.diagnostics={runnable:lt,programLog:Q,vertexShader:{log:W,prefix:y},fragmentShader:{log:X,prefix:S}})}l.deleteShader(U),l.deleteShader(D),b=new wf(l,C),N=W3(l,C)}let b;this.getUniforms=function(){return b===void 0&&L(this),b};let N;this.getAttributes=function(){return N===void 0&&L(this),N};let F=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=l.getProgramParameter(C,P3)),F},this.destroy=function(){s.releaseStatesOfProgram(this),l.deleteProgram(C),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=z3++,this.cacheKey=e,this.usedTimes=1,this.program=C,this.vertexShader=U,this.fragmentShader=D,this}let oR=0;class lR{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,i,s){const l=this._getShaderCacheForMaterial(e);return l.has(i)===!1&&(l.add(i),i.usedTimes++),l.has(s)===!1&&(l.add(s),s.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const s of i)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let s=i.get(e);return s===void 0&&(s=new Set,i.set(e,s)),s}_getShaderStage(e){const i=this.shaderCache;let s=i.get(e);return s===void 0&&(s=new uR(e),i.set(e,s)),s}}class uR{constructor(e){this.id=oR++,this.code=e,this.usedTimes=0}}function cR(o){return o===fo||o===Uf||o===Nf}function fR(o,e,i,s,l,c){const h=new SS,d=new lR,g=new Set,p=[],v=new Map,m=s.logarithmicDepthBuffer;let _=s.precision;const M={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function T(b){return g.add(b),b===0?"uv":`uv${b}`}function C(b,N,F,V,K,nt){const k=V.fog,Q=K.geometry,W=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?V.environment:null,X=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,lt=e.get(b.envMap||W,X),et=lt&&lt.mapping===Gf?lt.image.height:null,dt=M[b.type];b.precision!==null&&(_=s.getMaxPrecision(b.precision),_!==b.precision&&Te("WebGLProgram.getParameters:",b.precision,"not supported, using",_,"instead."));const pt=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,kt=pt!==void 0?pt.length:0;let Zt=0;Q.morphAttributes.position!==void 0&&(Zt=1),Q.morphAttributes.normal!==void 0&&(Zt=2),Q.morphAttributes.color!==void 0&&(Zt=3);let I,mt,Dt,Z;if(dt){const ze=ms[dt];I=ze.vertexShader,mt=ze.fragmentShader}else{I=b.vertexShader,mt=b.fragmentShader;const ze=d.getVertexShaderStage(b),Re=d.getFragmentShaderStage(b);d.update(b,ze,Re),Dt=ze.id,Z=Re.id}const ct=o.getRenderTarget(),Rt=o.state.buffers.depth.getReversed(),Ct=K.isInstancedMesh===!0,gt=K.isBatchedMesh===!0,Nt=!!b.map,dn=!!b.matcap,Se=!!lt,Le=!!b.aoMap,ke=!!b.lightMap,fe=!!b.bumpMap&&b.wireframe===!1,me=!!b.normalMap,en=!!b.displacementMap,Yn=!!b.emissiveMap,ln=!!b.metalnessMap,un=!!b.roughnessMap,Y=b.anisotropy>0,vn=b.clearcoat>0,He=b.dispersion>0,O=b.retroreflectivity>0,E=b.iridescence>0,tt=b.sheen>0,rt=b.transmission>0,_t=Y&&!!b.anisotropyMap,wt=vn&&!!b.clearcoatMap,zt=vn&&!!b.clearcoatNormalMap,vt=vn&&!!b.clearcoatRoughnessMap,Et=E&&!!b.iridescenceMap,Ot=E&&!!b.iridescenceThicknessMap,ee=tt&&!!b.sheenColorMap,Ht=tt&&!!b.sheenRoughnessMap,Ft=!!b.specularMap,Kt=!!b.specularColorMap,ge=!!b.specularIntensityMap,Ae=rt&&!!b.transmissionMap,q=rt&&!!b.thicknessMap,Lt=!!b.gradientMap,St=!!b.alphaMap,Pt=b.alphaTest>0,qt=!!b.alphaHash,At=!!b.extensions;let oe=xs;b.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(oe=o.toneMapping);const Wt={shaderID:dt,shaderType:b.type,shaderName:b.name,vertexShader:I,fragmentShader:mt,defines:b.defines,customVertexShaderID:Dt,customFragmentShaderID:Z,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:_,batching:gt,batchingColor:gt&&K._colorsTexture!==null,instancing:Ct,instancingColor:Ct&&K.instanceColor!==null,instancingMorph:Ct&&K.morphTexture!==null,outputColorSpace:ct===null?o.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:hn.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:Nt,matcap:dn,envMap:Se,envMapMode:Se&&lt.mapping,envMapCubeUVHeight:et,aoMap:Le,lightMap:ke,bumpMap:fe,normalMap:me,displacementMap:en,emissiveMap:Yn,normalMapObjectSpace:me&&b.normalMapType===DE,normalMapTangentSpace:me&&b.normalMapType===tx,packedNormalMap:me&&b.normalMapType===tx&&cR(b.normalMap.format),metalnessMap:ln,roughnessMap:un,anisotropy:Y,anisotropyMap:_t,clearcoat:vn,clearcoatMap:wt,clearcoatNormalMap:zt,clearcoatRoughnessMap:vt,dispersion:He,retroreflection:O,iridescence:E,iridescenceMap:Et,iridescenceThicknessMap:Ot,sheen:tt,sheenColorMap:ee,sheenRoughnessMap:Ht,specularMap:Ft,specularColorMap:Kt,specularIntensityMap:ge,transmission:rt,transmissionMap:Ae,thicknessMap:q,gradientMap:Lt,opaque:b.transparent===!1&&b.blending===Mu&&b.alphaToCoverage===!1,alphaMap:St,alphaTest:Pt,alphaHash:qt,combine:b.combine,mapUv:Nt&&T(b.map.channel),aoMapUv:Le&&T(b.aoMap.channel),lightMapUv:ke&&T(b.lightMap.channel),bumpMapUv:fe&&T(b.bumpMap.channel),normalMapUv:me&&T(b.normalMap.channel),displacementMapUv:en&&T(b.displacementMap.channel),emissiveMapUv:Yn&&T(b.emissiveMap.channel),metalnessMapUv:ln&&T(b.metalnessMap.channel),roughnessMapUv:un&&T(b.roughnessMap.channel),anisotropyMapUv:_t&&T(b.anisotropyMap.channel),clearcoatMapUv:wt&&T(b.clearcoatMap.channel),clearcoatNormalMapUv:zt&&T(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:vt&&T(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Et&&T(b.iridescenceMap.channel),iridescenceThicknessMapUv:Ot&&T(b.iridescenceThicknessMap.channel),sheenColorMapUv:ee&&T(b.sheenColorMap.channel),sheenRoughnessMapUv:Ht&&T(b.sheenRoughnessMap.channel),specularMapUv:Ft&&T(b.specularMap.channel),specularColorMapUv:Kt&&T(b.specularColorMap.channel),specularIntensityMapUv:ge&&T(b.specularIntensityMap.channel),transmissionMapUv:Ae&&T(b.transmissionMap.channel),thicknessMapUv:q&&T(b.thicknessMap.channel),alphaMapUv:St&&T(b.alphaMap.channel),vertexTangents:!!Q.attributes.tangent&&(me||Y),vertexNormals:!!Q.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,pointsUvs:K.isPoints===!0&&!!Q.attributes.uv&&(Nt||St),fog:!!k,useFog:b.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||Q.attributes.normal===void 0&&me===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:Rt,skinning:K.isSkinnedMesh===!0,hasPositionAttribute:Q.attributes.position!==void 0,morphTargets:Q.morphAttributes.position!==void 0,morphNormals:Q.morphAttributes.normal!==void 0,morphColors:Q.morphAttributes.color!==void 0,morphTargetsCount:kt,morphTextureStride:Zt,numSunLights:N.sun.length,numDirLights:N.directional.length,numPointLights:N.point.length,numSpotLights:N.spot.length,numSpotLightMaps:N.spotLightMap.length,numRectAreaLights:N.rectArea.length,numHemiLights:N.hemi.length,numSunLightShadows:N.sunShadowMap.length,numDirLightShadows:N.directionalShadowMap.length,numPointLightShadows:N.pointShadowMap.length,numSpotLightShadows:N.spotShadowMap.length,numSpotLightShadowsWithMaps:N.numSpotLightShadowsWithMaps,numLightProbes:N.numLightProbes,numLightProbeGrids:nt.length,numClippingPlanes:c.numPlanes,numClipIntersection:c.numIntersection,dithering:b.dithering,shadowMapEnabled:o.shadowMap.enabled&&F.length>0,shadowMapType:o.shadowMap.type,toneMapping:oe,decodeVideoTexture:Nt&&b.map.isVideoTexture===!0&&hn.getTransfer(b.map.colorSpace)===Bn,decodeVideoTextureEmissive:Yn&&b.emissiveMap.isVideoTexture===!0&&hn.getTransfer(b.emissiveMap.colorSpace)===Bn,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Ws,flipSided:b.side===da,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:At&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(At&&b.extensions.multiDraw===!0||gt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Wt.vertexUv1s=g.has(1),Wt.vertexUv2s=g.has(2),Wt.vertexUv3s=g.has(3),g.clear(),Wt}function y(b){const N=[];if(b.shaderID?N.push(b.shaderID):(N.push(b.customVertexShaderID),N.push(b.customFragmentShaderID)),b.defines!==void 0)for(const F in b.defines)N.push(F),N.push(b.defines[F]);return b.isRawShaderMaterial===!1&&(S(N,b),P(N,b),N.push(o.outputColorSpace)),N.push(b.customProgramCacheKey),N.join()}function S(b,N){b.push(N.precision),b.push(N.outputColorSpace),b.push(N.envMapMode),b.push(N.envMapCubeUVHeight),b.push(N.mapUv),b.push(N.alphaMapUv),b.push(N.lightMapUv),b.push(N.aoMapUv),b.push(N.bumpMapUv),b.push(N.normalMapUv),b.push(N.displacementMapUv),b.push(N.emissiveMapUv),b.push(N.metalnessMapUv),b.push(N.roughnessMapUv),b.push(N.anisotropyMapUv),b.push(N.clearcoatMapUv),b.push(N.clearcoatNormalMapUv),b.push(N.clearcoatRoughnessMapUv),b.push(N.iridescenceMapUv),b.push(N.iridescenceThicknessMapUv),b.push(N.sheenColorMapUv),b.push(N.sheenRoughnessMapUv),b.push(N.specularMapUv),b.push(N.specularColorMapUv),b.push(N.specularIntensityMapUv),b.push(N.transmissionMapUv),b.push(N.thicknessMapUv),b.push(N.combine),b.push(N.fogExp2),b.push(N.sizeAttenuation),b.push(N.morphTargetsCount),b.push(N.morphAttributeCount),b.push(N.numSunLights),b.push(N.numDirLights),b.push(N.numPointLights),b.push(N.numSpotLights),b.push(N.numSpotLightMaps),b.push(N.numHemiLights),b.push(N.numRectAreaLights),b.push(N.numSunLightShadows),b.push(N.numDirLightShadows),b.push(N.numPointLightShadows),b.push(N.numSpotLightShadows),b.push(N.numSpotLightShadowsWithMaps),b.push(N.numLightProbes),b.push(N.shadowMapType),b.push(N.toneMapping),b.push(N.numClippingPlanes),b.push(N.numClipIntersection),b.push(N.depthPacking)}function P(b,N){h.disableAll(),N.instancing&&h.enable(0),N.instancingColor&&h.enable(1),N.instancingMorph&&h.enable(2),N.matcap&&h.enable(3),N.envMap&&h.enable(4),N.normalMapObjectSpace&&h.enable(5),N.normalMapTangentSpace&&h.enable(6),N.clearcoat&&h.enable(7),N.iridescence&&h.enable(8),N.alphaTest&&h.enable(9),N.vertexColors&&h.enable(10),N.vertexAlphas&&h.enable(11),N.vertexUv1s&&h.enable(12),N.vertexUv2s&&h.enable(13),N.vertexUv3s&&h.enable(14),N.vertexTangents&&h.enable(15),N.anisotropy&&h.enable(16),N.alphaHash&&h.enable(17),N.batching&&h.enable(18),N.dispersion&&h.enable(19),N.retroreflection&&h.enable(24),N.batchingColor&&h.enable(20),N.gradientMap&&h.enable(21),N.packedNormalMap&&h.enable(22),N.vertexNormals&&h.enable(23),b.push(h.mask),h.disableAll(),N.fog&&h.enable(0),N.useFog&&h.enable(1),N.flatShading&&h.enable(2),N.logarithmicDepthBuffer&&h.enable(3),N.reversedDepthBuffer&&h.enable(4),N.skinning&&h.enable(5),N.morphTargets&&h.enable(6),N.morphNormals&&h.enable(7),N.morphColors&&h.enable(8),N.premultipliedAlpha&&h.enable(9),N.shadowMapEnabled&&h.enable(10),N.doubleSided&&h.enable(11),N.flipSided&&h.enable(12),N.useDepthPacking&&h.enable(13),N.dithering&&h.enable(14),N.transmission&&h.enable(15),N.sheen&&h.enable(16),N.opaque&&h.enable(17),N.pointsUvs&&h.enable(18),N.decodeVideoTexture&&h.enable(19),N.decodeVideoTextureEmissive&&h.enable(20),N.alphaToCoverage&&h.enable(21),N.numLightProbeGrids>0&&h.enable(22),N.hasPositionAttribute&&h.enable(23),b.push(h.mask)}function B(b){const N=M[b.type];let F;if(N){const V=ms[N];F=Ff.clone(V.uniforms)}else F=b.uniforms;return F}function w(b,N){let F=v.get(N);return F!==void 0?++F.usedTimes:(F=new rR(o,N,b,l),p.push(F),v.set(N,F)),F}function U(b){if(--b.usedTimes===0){const N=p.indexOf(b);p[N]=p[p.length-1],p.pop(),v.delete(b.cacheKey),b.destroy()}}function D(b){d.remove(b)}function L(){d.dispose()}return{getParameters:C,getProgramCacheKey:y,getUniforms:B,acquireProgram:w,releaseProgram:U,releaseShaderCache:D,programs:p,dispose:L}}function hR(){let o=new WeakMap;function e(h){return o.has(h)}function i(h){let d=o.get(h);return d===void 0&&(d={},o.set(h,d)),d}function s(h){o.delete(h)}function l(h,d,g){o.get(h)[d]=g}function c(){o=new WeakMap}return{has:e,get:i,remove:s,update:l,dispose:c}}function dR(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.materialVariant!==e.materialVariant?o.materialVariant-e.materialVariant:o.z!==e.z?o.z-e.z:o.id-e.id}function Kx(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function Qx(){const o=[];let e=0;const i=[],s=[],l=[];function c(){e=0,i.length=0,s.length=0,l.length=0}function h(_){let M=0;return _.isInstancedMesh&&(M+=2),_.isSkinnedMesh&&(M+=1),M}function d(_,M,T,C,y,S){let P=o[e];return P===void 0?(P={id:_.id,object:_,geometry:M,material:T,materialVariant:h(_),groupOrder:C,renderOrder:_.renderOrder,z:y,group:S},o[e]=P):(P.id=_.id,P.object=_,P.geometry=M,P.material=T,P.materialVariant=h(_),P.groupOrder=C,P.renderOrder=_.renderOrder,P.z=y,P.group=S),e++,P}function g(_,M,T,C,y,S,P){P.reversedDepth===!0&&(y=-y);const B=d(_,M,T,C,y,S);T.transmission>0?s.push(B):T.transparent===!0?l.push(B):i.push(B)}function p(_,M,T,C,y,S){const P=d(_,M,T,C,y,S);T.transmission>0?s.unshift(P):T.transparent===!0?l.unshift(P):i.unshift(P)}function v(_,M){i.length>1&&i.sort(_||dR),s.length>1&&s.sort(M||Kx),l.length>1&&l.sort(M||Kx)}function m(){for(let _=e,M=o.length;_<M;_++){const T=o[_];if(T.id===null)break;T.id=null,T.object=null,T.geometry=null,T.material=null,T.group=null}}return{opaque:i,transmissive:s,transparent:l,init:c,push:g,unshift:p,finish:m,sort:v}}function pR(){let o=new WeakMap;function e(s,l){const c=o.get(s);let h;return c===void 0?(h=new Qx,o.set(s,[h])):l>=c.length?(h=new Qx,c.push(h)):h=c[l],h}function i(){o=new WeakMap}return{get:e,dispose:i}}function mR(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"SunLight":case"DirectionalLight":i={direction:new it,color:new jt};break;case"SpotLight":i={position:new it,direction:new it,color:new jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new it,color:new jt,distance:0,decay:0};break;case"HemisphereLight":i={direction:new it,skyColor:new jt,groundColor:new jt};break;case"RectAreaLight":i={color:new jt,position:new it,halfWidth:new it,halfHeight:new it};break}return o[e.id]=i,i}}}function gR(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"SunLight":case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=i,i}}}let _R=0;function vR(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function xR(o){const e=new mR,i=gR(),s={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let p=0;p<9;p++)s.probe.push(new it);const l=new it,c=new ii,h=new ii;function d(p){let v=0,m=0,_=0;for(let K=0;K<9;K++)s.probe[K].set(0,0,0);let M=0,T=0,C=0,y=0,S=0,P=0,B=0,w=0,U=0,D=0,L=0,b=0,N=0,F=0;p.sort(vR);for(let K=0,nt=p.length;K<nt;K++){const k=p[K],Q=k.color,W=k.intensity,X=k.distance;let lt=null;if(k.shadow&&k.shadow.map&&(k.shadow.map.texture.format===fo?lt=k.shadow.map.texture:lt=k.shadow.map.depthTexture||k.shadow.map.texture),k.isAmbientLight)v+=Q.r*W,m+=Q.g*W,_+=Q.b*W;else if(k.isLightProbe){for(let et=0;et<9;et++)s.probe[et].addScaledVector(k.sh.coefficients[et],W);F++}else if(k.isSunLight){const et=e.get(k);if(et.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){const dt=k.shadow,pt=i.get(k);pt.shadowIntensity=dt.intensity,pt.shadowBias=dt.bias,pt.shadowNormalBias=dt.normalBias,pt.shadowRadius=dt.radius,pt.shadowMapSize.copy(dt.mapSize).multiply(dt.getFrameExtents()),s.sunShadow[T]=pt,s.sunShadowMap[T]=lt;const kt=dt.getViewportCount();for(let Zt=0;Zt<kt;Zt++)s.sunShadowMatrix[C+Zt]=dt.getMatrix(Zt),s.sunShadowCascade[C+Zt]=dt._cascadeData[Zt];C+=kt,T++}s.sun[M]=et,M++}else if(k.isDirectionalLight){const et=e.get(k);if(et.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){const dt=k.shadow,pt=i.get(k);pt.shadowIntensity=dt.intensity,pt.shadowBias=dt.bias,pt.shadowNormalBias=dt.normalBias,pt.shadowRadius=dt.radius,pt.shadowMapSize=dt.mapSize,s.directionalShadow[y]=pt,s.directionalShadowMap[y]=lt,s.directionalShadowMatrix[y]=k.shadow.matrix,U++}s.directional[y]=et,y++}else if(k.isSpotLight){const et=e.get(k);et.position.setFromMatrixPosition(k.matrixWorld),et.color.copy(Q).multiplyScalar(W),et.distance=X,et.coneCos=Math.cos(k.angle),et.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),et.decay=k.decay,s.spot[P]=et;const dt=k.shadow;if(k.map&&(s.spotLightMap[b]=k.map,b++,dt.updateMatrices(k),k.castShadow&&N++),s.spotLightMatrix[P]=dt.matrix,k.castShadow){const pt=i.get(k);pt.shadowIntensity=dt.intensity,pt.shadowBias=dt.bias,pt.shadowNormalBias=dt.normalBias,pt.shadowRadius=dt.radius,pt.shadowMapSize=dt.mapSize,s.spotShadow[P]=pt,s.spotShadowMap[P]=lt,L++}P++}else if(k.isRectAreaLight){const et=e.get(k);et.color.copy(Q).multiplyScalar(W),et.halfWidth.set(k.width*.5,0,0),et.halfHeight.set(0,k.height*.5,0),s.rectArea[B]=et,B++}else if(k.isPointLight){const et=e.get(k);if(et.color.copy(k.color).multiplyScalar(k.intensity),et.distance=k.distance,et.decay=k.decay,k.castShadow){const dt=k.shadow,pt=i.get(k);pt.shadowIntensity=dt.intensity,pt.shadowBias=dt.bias,pt.shadowNormalBias=dt.normalBias,pt.shadowRadius=dt.radius,pt.shadowMapSize=dt.mapSize,pt.shadowCameraNear=dt.camera.near,pt.shadowCameraFar=dt.camera.far,s.pointShadow[S]=pt,s.pointShadowMap[S]=lt,s.pointShadowMatrix[S]=k.shadow.matrix,D++}s.point[S]=et,S++}else if(k.isHemisphereLight){const et=e.get(k);et.skyColor.copy(k.color).multiplyScalar(W),et.groundColor.copy(k.groundColor).multiplyScalar(W),s.hemi[w]=et,w++}}B>0&&(o.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Yt.LTC_FLOAT_1,s.rectAreaLTC2=Yt.LTC_FLOAT_2):(s.rectAreaLTC1=Yt.LTC_HALF_1,s.rectAreaLTC2=Yt.LTC_HALF_2)),s.ambient[0]=v,s.ambient[1]=m,s.ambient[2]=_;const V=s.hash;(V.sunLength!==M||V.directionalLength!==y||V.pointLength!==S||V.spotLength!==P||V.rectAreaLength!==B||V.hemiLength!==w||V.numSunShadows!==T||V.numDirectionalShadows!==U||V.numPointShadows!==D||V.numSpotShadows!==L||V.numSpotMaps!==b||V.numLightProbes!==F)&&(s.sun.length=M,s.directional.length=y,s.spot.length=P,s.rectArea.length=B,s.point.length=S,s.hemi.length=w,s.sunShadow.length=T,s.sunShadowMap.length=T,s.sunShadowMatrix.length=C,s.sunShadowCascade.length=C,s.directionalShadow.length=U,s.directionalShadowMap.length=U,s.directionalShadowMatrix.length=U,s.pointShadow.length=D,s.pointShadowMap.length=D,s.pointShadowMatrix.length=D,s.spotShadow.length=L,s.spotShadowMap.length=L,s.spotLightMatrix.length=L+b-N,s.spotLightMap.length=b,s.numSpotLightShadowsWithMaps=N,s.numLightProbes=F,V.sunLength=M,V.directionalLength=y,V.pointLength=S,V.spotLength=P,V.rectAreaLength=B,V.hemiLength=w,V.numSunShadows=T,V.numDirectionalShadows=U,V.numPointShadows=D,V.numSpotShadows=L,V.numSpotMaps=b,V.numLightProbes=F,s.version=_R++)}function g(p,v){let m=0,_=0,M=0,T=0,C=0,y=0;const S=v.matrixWorldInverse;for(let P=0,B=p.length;P<B;P++){const w=p[P];if(w.isSunLight){const U=s.sun[m];U.direction.setFromMatrixPosition(w.matrixWorld),U.direction.transformDirection(S),m++}else if(w.isDirectionalLight){const U=s.directional[_];U.direction.setFromMatrixPosition(w.matrixWorld),l.setFromMatrixPosition(w.target.matrixWorld),U.direction.sub(l),U.direction.transformDirection(S),_++}else if(w.isSpotLight){const U=s.spot[T];U.position.setFromMatrixPosition(w.matrixWorld),U.position.applyMatrix4(S),U.direction.setFromMatrixPosition(w.matrixWorld),l.setFromMatrixPosition(w.target.matrixWorld),U.direction.sub(l),U.direction.transformDirection(S),T++}else if(w.isRectAreaLight){const U=s.rectArea[C];U.position.setFromMatrixPosition(w.matrixWorld),U.position.applyMatrix4(S),h.identity(),c.copy(w.matrixWorld),c.premultiply(S),h.extractRotation(c),U.halfWidth.set(w.width*.5,0,0),U.halfHeight.set(0,w.height*.5,0),U.halfWidth.applyMatrix4(h),U.halfHeight.applyMatrix4(h),C++}else if(w.isPointLight){const U=s.point[M];U.position.setFromMatrixPosition(w.matrixWorld),U.position.applyMatrix4(S),M++}else if(w.isHemisphereLight){const U=s.hemi[y];U.direction.setFromMatrixPosition(w.matrixWorld),U.direction.transformDirection(S),y++}}}return{setup:d,setupView:g,state:s}}function Jx(o){const e=new xR(o),i=[],s=[],l=[];function c(_){m.camera=_,i.length=0,s.length=0,l.length=0}function h(_){i.push(_)}function d(_){s.push(_)}function g(_){l.push(_)}function p(){e.setup(i)}function v(_){e.setupView(i,_)}const m={lightsArray:i,shadowsArray:s,lightProbeGridArray:l,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:c,state:m,setupLights:p,setupLightsView:v,pushLight:h,pushShadow:d,pushLightProbeGrid:g}}function SR(o){let e=new WeakMap;function i(l,c=0){const h=e.get(l);let d;return h===void 0?(d=new Jx(o),e.set(l,[d])):c>=h.length?(d=new Jx(o),h.push(d)):d=h[c],d}function s(){e=new WeakMap}return{get:i,dispose:s}}const MR=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,yR=`uniform sampler2D shadow_pass;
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
}`,ER=[new it(1,0,0),new it(-1,0,0),new it(0,1,0),new it(0,-1,0),new it(0,0,1),new it(0,0,-1)],bR=[new it(0,-1,0),new it(0,-1,0),new it(0,0,1),new it(0,0,-1),new it(0,-1,0),new it(0,-1,0)],jx=new ii,vu=new it,Hp=new it;function TR(o,e,i){let s=new bS;const l=new Pe,c=new Pe,h=new ni,d=new Ob,g=new Pb,p={},v=i.maxTextureSize,m={[uo]:da,[da]:uo,[Ws]:Ws},_=new Gi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pe},radius:{value:4}},vertexShader:MR,fragmentShader:yR}),M=_.clone();M.defines.HORIZONTAL_PASS=1;const T=new $n;T.setAttribute("position",new yn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const C=new Ms(T,_),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ef;let S=this.type;this.render=function(D,L,b){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||D.length===0)return;this.type===oE&&(Te("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ef);const N=o.getRenderTarget(),F=o.getActiveCubeFace(),V=o.getActiveMipmapLevel(),K=o.state;K.setBlending(vs),K.buffers.depth.getReversed()===!0?K.buffers.color.setClear(0,0,0,0):K.buffers.color.setClear(1,1,1,1),K.buffers.depth.setTest(!0),K.setScissorTest(!1);const nt=S!==this.type;nt&&L.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(Q=>Q.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,Q=D.length;k<Q;k++){const W=D[k],X=W.shadow;if(X===void 0){Te("WebGLShadowMap:",W,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;l.copy(X.mapSize);const lt=X.getFrameExtents();l.multiply(lt),c.copy(X.mapSize),(l.x>v||l.y>v)&&(l.x>v&&(c.x=Math.floor(v/lt.x),l.x=c.x*lt.x,X.mapSize.x=c.x),l.y>v&&(c.y=Math.floor(v/lt.y),l.y=c.y*lt.y,X.mapSize.y=c.y));const et=o.state.buffers.depth.getReversed();if(X.camera._reversedDepth=et,X.map===null||nt===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===xu){if(W.isPointLight){Te("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new na(l.x,l.y,{format:fo,type:pa,minFilter:hi,magFilter:hi,generateMipmaps:!1}),X.map.texture.name=W.name+".shadowMap",X.map.depthTexture=new Cu(l.x,l.y,gs),X.map.depthTexture.name=W.name+".shadowMapDepth",X.map.depthTexture.format=Zs,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Li,X.map.depthTexture.magFilter=Li}else W.isPointLight?(X.map=new US(l.x),X.map.depthTexture=new wb(l.x,Ss)):(X.map=new na(l.x,l.y),X.map.depthTexture=new Cu(l.x,l.y,Ss)),X.map.depthTexture.name=W.name+".shadowMap",X.map.depthTexture.format=Zs,this.type===Ef?(X.map.depthTexture.compareFunction=et?Hm:Fm,X.map.depthTexture.minFilter=hi,X.map.depthTexture.magFilter=hi):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Li,X.map.depthTexture.magFilter=Li);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==l.x||X.map.height!==l.y)&&X.map.setSize(l.x,l.y);const dt=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();W.isPointLight!==!0&&X.updateMatrices(W,b);for(let pt=0;pt<dt;pt++){const kt=X.getCamera(pt);if(W.isPointLight){const Zt=X.camera,I=X.matrix,mt=W.distance||Zt.far;mt!==Zt.far&&(Zt.far=mt,Zt.updateProjectionMatrix()),vu.setFromMatrixPosition(W.matrixWorld),Zt.position.copy(vu),Hp.copy(Zt.position),Hp.add(ER[pt]),Zt.up.copy(bR[pt]),Zt.lookAt(Hp),Zt.updateMatrixWorld(),I.makeTranslation(-vu.x,-vu.y,-vu.z),jx.multiplyMatrices(Zt.projectionMatrix,Zt.matrixWorldInverse),X._frustum.setFromProjectionMatrix(jx,Zt.coordinateSystem,Zt.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)o.setRenderTarget(X.map,pt),o.clear();else{pt===0&&(o.setRenderTarget(X.map),o.clear());const Zt=X.getViewport(pt);h.set(c.x*Zt.x,c.y*Zt.y,c.x*Zt.z,c.y*Zt.w),K.viewport(h)}s=X.getFrustum(pt),w(L,b,kt,W,this.type)}X.isPointLightShadow!==!0&&this.type===xu&&P(X,b),X.needsUpdate=!1}S=this.type,y.needsUpdate=!1,o.setRenderTarget(N,F,V)};function P(D,L){const b=e.update(C);_.defines.VSM_SAMPLES!==D.blurSamples&&(_.defines.VSM_SAMPLES=D.blurSamples,M.defines.VSM_SAMPLES=D.blurSamples,_.needsUpdate=!0,M.needsUpdate=!0),D.mapPass===null?D.mapPass=new na(l.x,l.y,{format:fo,type:pa}):(D.mapPass.width!==D.map.width||D.mapPass.height!==D.map.height)&&D.mapPass.setSize(D.map.width,D.map.height),_.uniforms.shadow_pass.value=D.map.depthTexture,_.uniforms.resolution.value.set(D.map.width,D.map.height),_.uniforms.radius.value=D.radius,o.setRenderTarget(D.mapPass),o.clear(),o.renderBufferDirect(L,null,b,_,C,null),M.uniforms.shadow_pass.value=D.mapPass.texture,M.uniforms.resolution.value.set(D.map.width,D.map.height),M.uniforms.radius.value=D.radius,o.setRenderTarget(D.map),o.clear(),o.renderBufferDirect(L,null,b,M,C,null)}function B(D,L,b,N){let F=null;const V=b.isPointLight===!0?D.customDistanceMaterial:D.customDepthMaterial;if(V!==void 0)F=V;else if(F=b.isPointLight===!0?g:d,o.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0||L.alphaToCoverage===!0){const K=F.uuid,nt=L.uuid;let k=p[K];k===void 0&&(k={},p[K]=k);let Q=k[nt];Q===void 0&&(Q=F.clone(),k[nt]=Q,L.addEventListener("dispose",U)),F=Q}if(F.visible=L.visible,F.wireframe=L.wireframe,N===xu?F.side=L.shadowSide!==null?L.shadowSide:L.side:F.side=L.shadowSide!==null?L.shadowSide:m[L.side],F.alphaMap=L.alphaMap,F.alphaTest=L.alphaToCoverage===!0?.5:L.alphaTest,F.map=L.map,F.clipShadows=L.clipShadows,F.clippingPlanes=L.clippingPlanes,F.clipIntersection=L.clipIntersection,F.displacementMap=L.displacementMap,F.displacementScale=L.displacementScale,F.displacementBias=L.displacementBias,F.wireframeLinewidth=L.wireframeLinewidth,F.linewidth=L.linewidth,b.isPointLight===!0&&F.isMeshDistanceMaterial===!0){const K=o.properties.get(F);K.light=b}return F}function w(D,L,b,N,F){if(D.visible===!1)return;if(D.layers.test(L.layers)&&(D.isMesh||D.isLine||D.isPoints)&&(D.castShadow||D.receiveShadow&&F===xu)&&(!D.frustumCulled||D.intersectsFrustum(s))){D.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,D.matrixWorld);const nt=e.update(D),k=D.material;if(Array.isArray(k)){const Q=nt.groups;for(let W=0,X=Q.length;W<X;W++){const lt=Q[W],et=k[lt.materialIndex];if(et&&et.visible){const dt=B(D,et,N,F);D.onBeforeShadow(o,D,L,b,nt,dt,lt),o.renderBufferDirect(b,null,nt,dt,D,lt),D.onAfterShadow(o,D,L,b,nt,dt,lt)}}}else if(k.visible){const Q=B(D,k,N,F);D.onBeforeShadow(o,D,L,b,nt,Q,null),o.renderBufferDirect(b,null,nt,Q,D,null),D.onAfterShadow(o,D,L,b,nt,Q,null)}}const K=D.children;for(let nt=0,k=K.length;nt<k;nt++)w(K[nt],L,b,N,F)}function U(D){D.target.removeEventListener("dispose",U);for(const b in p){const N=p[b],F=D.target.uuid;F in N&&(N[F].dispose(),delete N[F])}}}function AR(o,e){function i(){let q=!1;const Lt=new ni;let St=null;const Pt=new ni(0,0,0,0);return{setMask:function(qt){St!==qt&&!q&&(o.colorMask(qt,qt,qt,qt),St=qt)},setLocked:function(qt){q=qt},setClear:function(qt,At,oe,Wt,ze){ze===!0&&(qt*=Wt,At*=Wt,oe*=Wt),Lt.set(qt,At,oe,Wt),Pt.equals(Lt)===!1&&(o.clearColor(qt,At,oe,Wt),Pt.copy(Lt))},reset:function(){q=!1,St=null,Pt.set(-1,0,0,0)}}}function s(){let q=!1,Lt=!1,St=null,Pt=null,qt=null;return{setReversed:function(At){if(Lt!==At){const oe=e.get("EXT_clip_control");At?oe.clipControlEXT(oe.LOWER_LEFT_EXT,oe.ZERO_TO_ONE_EXT):oe.clipControlEXT(oe.LOWER_LEFT_EXT,oe.NEGATIVE_ONE_TO_ONE_EXT),Lt=At;const Wt=qt;qt=null,this.setClear(Wt)}},getReversed:function(){return Lt},setTest:function(At){At?ct(o.DEPTH_TEST):Rt(o.DEPTH_TEST)},setMask:function(At){St!==At&&!q&&(o.depthMask(At),St=At)},setFunc:function(At){if(Lt&&(At=VE[At]),Pt!==At){switch(At){case Xp:o.depthFunc(o.NEVER);break;case kp:o.depthFunc(o.ALWAYS);break;case Wp:o.depthFunc(o.LESS);break;case bu:o.depthFunc(o.LEQUAL);break;case qp:o.depthFunc(o.EQUAL);break;case Yp:o.depthFunc(o.GEQUAL);break;case Zp:o.depthFunc(o.GREATER);break;case Kp:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}Pt=At}},setLocked:function(At){q=At},setClear:function(At){qt!==At&&(qt=At,Lt&&(At=1-At),o.clearDepth(At))},reset:function(){q=!1,St=null,Pt=null,qt=null,Lt=!1}}}function l(){let q=!1,Lt=null,St=null,Pt=null,qt=null,At=null,oe=null,Wt=null,ze=null;return{setTest:function(Re){q||(Re?ct(o.STENCIL_TEST):Rt(o.STENCIL_TEST))},setMask:function(Re){Lt!==Re&&!q&&(o.stencilMask(Re),Lt=Re)},setFunc:function(Re,Oi,Xi){(St!==Re||Pt!==Oi||qt!==Xi)&&(o.stencilFunc(Re,Oi,Xi),St=Re,Pt=Oi,qt=Xi)},setOp:function(Re,Oi,Xi){(At!==Re||oe!==Oi||Wt!==Xi)&&(o.stencilOp(Re,Oi,Xi),At=Re,oe=Oi,Wt=Xi)},setLocked:function(Re){q=Re},setClear:function(Re){ze!==Re&&(o.clearStencil(Re),ze=Re)},reset:function(){q=!1,Lt=null,St=null,Pt=null,qt=null,At=null,oe=null,Wt=null,ze=null}}}const c=new i,h=new s,d=new l,g=new WeakMap,p=new WeakMap;let v={},m={},_={},M=new WeakMap,T=[],C=null,y=!1,S=null,P=null,B=null,w=null,U=null,D=null,L=null,b=new jt(0,0,0),N=0,F=!1,V=null,K=null,nt=null,k=null,Q=null;const W=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,lt=0;const et=o.getParameter(o.VERSION);et.indexOf("WebGL")!==-1?(lt=parseFloat(/^WebGL (\d)/.exec(et)[1]),X=lt>=1):et.indexOf("OpenGL ES")!==-1&&(lt=parseFloat(/^OpenGL ES (\d)/.exec(et)[1]),X=lt>=2);let dt=null,pt={};const kt=o.getParameter(o.SCISSOR_BOX),Zt=o.getParameter(o.VIEWPORT),I=new ni().fromArray(kt),mt=new ni().fromArray(Zt);function Dt(q,Lt,St,Pt){const qt=new Uint8Array(4),At=o.createTexture();o.bindTexture(q,At),o.texParameteri(q,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(q,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let oe=0;oe<St;oe++)q===o.TEXTURE_3D||q===o.TEXTURE_2D_ARRAY?o.texImage3D(Lt,0,o.RGBA,1,1,Pt,0,o.RGBA,o.UNSIGNED_BYTE,qt):o.texImage2D(Lt+oe,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,qt);return At}const Z={};Z[o.TEXTURE_2D]=Dt(o.TEXTURE_2D,o.TEXTURE_2D,1),Z[o.TEXTURE_CUBE_MAP]=Dt(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[o.TEXTURE_2D_ARRAY]=Dt(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),Z[o.TEXTURE_3D]=Dt(o.TEXTURE_3D,o.TEXTURE_3D,1,1),c.setClear(0,0,0,1),h.setClear(1),d.setClear(0),ct(o.DEPTH_TEST),h.setFunc(bu),fe(!1),me(Jv),ct(o.CULL_FACE),Le(vs);function ct(q){v[q]!==!0&&(o.enable(q),v[q]=!0)}function Rt(q){v[q]!==!1&&(o.disable(q),v[q]=!1)}function Ct(q,Lt){return _[q]!==Lt?(o.bindFramebuffer(q,Lt),_[q]=Lt,q===o.DRAW_FRAMEBUFFER&&(_[o.FRAMEBUFFER]=Lt),q===o.FRAMEBUFFER&&(_[o.DRAW_FRAMEBUFFER]=Lt),!0):!1}function gt(q,Lt){let St=T,Pt=!1;if(q){St=M.get(Lt),St===void 0&&(St=[],M.set(Lt,St));const qt=q.textures;if(St.length!==qt.length||St[0]!==o.COLOR_ATTACHMENT0){for(let At=0,oe=qt.length;At<oe;At++)St[At]=o.COLOR_ATTACHMENT0+At;St.length=qt.length,Pt=!0}}else St[0]!==o.BACK&&(St[0]=o.BACK,Pt=!0);Pt&&o.drawBuffers(St)}function Nt(q){return C!==q?(o.useProgram(q),C=q,!0):!1}const dn={[ul]:o.FUNC_ADD,[uE]:o.FUNC_SUBTRACT,[cE]:o.FUNC_REVERSE_SUBTRACT};dn[fE]=o.MIN,dn[hE]=o.MAX;const Se={[dE]:o.ZERO,[pE]:o.ONE,[mE]:o.SRC_COLOR,[tS]:o.SRC_ALPHA,[ME]:o.SRC_ALPHA_SATURATE,[xE]:o.DST_COLOR,[_E]:o.DST_ALPHA,[gE]:o.ONE_MINUS_SRC_COLOR,[eS]:o.ONE_MINUS_SRC_ALPHA,[SE]:o.ONE_MINUS_DST_COLOR,[vE]:o.ONE_MINUS_DST_ALPHA,[yE]:o.CONSTANT_COLOR,[EE]:o.ONE_MINUS_CONSTANT_COLOR,[bE]:o.CONSTANT_ALPHA,[TE]:o.ONE_MINUS_CONSTANT_ALPHA};function Le(q,Lt,St,Pt,qt,At,oe,Wt,ze,Re){if(q===vs){y===!0&&(Rt(o.BLEND),y=!1);return}if(y===!1&&(ct(o.BLEND),y=!0),q!==lE){if(q!==S||Re!==F){if((P!==ul||U!==ul)&&(o.blendEquation(o.FUNC_ADD),P=ul,U=ul),Re)switch(q){case Mu:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case ha:o.blendFunc(o.ONE,o.ONE);break;case jv:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case $v:o.blendFuncSeparate(o.DST_COLOR,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE);break;default:_n("WebGLState: Invalid blending: ",q);break}else switch(q){case Mu:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case ha:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE,o.ONE,o.ONE);break;case jv:_n("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case $v:_n("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:_n("WebGLState: Invalid blending: ",q);break}B=null,w=null,D=null,L=null,b.set(0,0,0),N=0,S=q,F=Re}return}qt=qt||Lt,At=At||St,oe=oe||Pt,(Lt!==P||qt!==U)&&(o.blendEquationSeparate(dn[Lt],dn[qt]),P=Lt,U=qt),(St!==B||Pt!==w||At!==D||oe!==L)&&(o.blendFuncSeparate(Se[St],Se[Pt],Se[At],Se[oe]),B=St,w=Pt,D=At,L=oe),(Wt.equals(b)===!1||ze!==N)&&(o.blendColor(Wt.r,Wt.g,Wt.b,ze),b.copy(Wt),N=ze),S=q,F=!1}function ke(q,Lt){q.side===Ws?Rt(o.CULL_FACE):ct(o.CULL_FACE);let St=q.side===da;Lt&&(St=!St),fe(St),q.blending===Mu&&q.transparent===!1?Le(vs):Le(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),h.setFunc(q.depthFunc),h.setTest(q.depthTest),h.setMask(q.depthWrite),c.setMask(q.colorWrite);const Pt=q.stencilWrite;d.setTest(Pt),Pt&&(d.setMask(q.stencilWriteMask),d.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),d.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),Yn(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?ct(o.SAMPLE_ALPHA_TO_COVERAGE):Rt(o.SAMPLE_ALPHA_TO_COVERAGE)}function fe(q){V!==q&&(q?o.frontFace(o.CW):o.frontFace(o.CCW),V=q)}function me(q){q!==sE?(ct(o.CULL_FACE),q!==K&&(q===Jv?o.cullFace(o.BACK):q===rE?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Rt(o.CULL_FACE),K=q}function en(q){q!==nt&&(X&&o.lineWidth(q),nt=q)}function Yn(q,Lt,St){q?(ct(o.POLYGON_OFFSET_FILL),(k!==Lt||Q!==St)&&(k=Lt,Q=St,h.getReversed()&&(Lt=-Lt),o.polygonOffset(Lt,St))):Rt(o.POLYGON_OFFSET_FILL)}function ln(q){q?ct(o.SCISSOR_TEST):Rt(o.SCISSOR_TEST)}function un(q){q===void 0&&(q=o.TEXTURE0+W-1),dt!==q&&(o.activeTexture(q),dt=q)}function Y(q,Lt,St){St===void 0&&(dt===null?St=o.TEXTURE0+W-1:St=dt);let Pt=pt[St];Pt===void 0&&(Pt={type:void 0,texture:void 0},pt[St]=Pt),(Pt.type!==q||Pt.texture!==Lt)&&(dt!==St&&(o.activeTexture(St),dt=St),o.bindTexture(q,Lt||Z[q]),Pt.type=q,Pt.texture=Lt)}function vn(){const q=pt[dt];q!==void 0&&q.type!==void 0&&(o.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function He(){try{o.compressedTexImage2D(...arguments)}catch(q){_n("WebGLState:",q)}}function O(){try{o.compressedTexImage3D(...arguments)}catch(q){_n("WebGLState:",q)}}function E(){try{o.texSubImage2D(...arguments)}catch(q){_n("WebGLState:",q)}}function tt(){try{o.texSubImage3D(...arguments)}catch(q){_n("WebGLState:",q)}}function rt(){try{o.compressedTexSubImage2D(...arguments)}catch(q){_n("WebGLState:",q)}}function _t(){try{o.compressedTexSubImage3D(...arguments)}catch(q){_n("WebGLState:",q)}}function wt(){try{o.texStorage2D(...arguments)}catch(q){_n("WebGLState:",q)}}function zt(){try{o.texStorage3D(...arguments)}catch(q){_n("WebGLState:",q)}}function vt(){try{o.texImage2D(...arguments)}catch(q){_n("WebGLState:",q)}}function Et(){try{o.texImage3D(...arguments)}catch(q){_n("WebGLState:",q)}}function Ot(q){return m[q]!==void 0?m[q]:o.getParameter(q)}function ee(q,Lt){m[q]!==Lt&&(o.pixelStorei(q,Lt),m[q]=Lt)}function Ht(q){I.equals(q)===!1&&(o.scissor(q.x,q.y,q.z,q.w),I.copy(q))}function Ft(q){mt.equals(q)===!1&&(o.viewport(q.x,q.y,q.z,q.w),mt.copy(q))}function Kt(q,Lt){let St=p.get(Lt);St===void 0&&(St=new WeakMap,p.set(Lt,St));let Pt=St.get(q);Pt===void 0&&(Pt=o.getUniformBlockIndex(Lt,q.name),St.set(q,Pt))}function ge(q,Lt){const Pt=p.get(Lt).get(q);g.get(Lt)!==Pt&&(o.uniformBlockBinding(Lt,Pt,q.__bindingPointIndex),g.set(Lt,Pt))}function Ae(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),h.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),o.pixelStorei(o.PACK_ALIGNMENT,4),o.pixelStorei(o.UNPACK_ALIGNMENT,4),o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,!1),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,o.BROWSER_DEFAULT_WEBGL),o.pixelStorei(o.PACK_ROW_LENGTH,0),o.pixelStorei(o.PACK_SKIP_PIXELS,0),o.pixelStorei(o.PACK_SKIP_ROWS,0),o.pixelStorei(o.UNPACK_ROW_LENGTH,0),o.pixelStorei(o.UNPACK_IMAGE_HEIGHT,0),o.pixelStorei(o.UNPACK_SKIP_PIXELS,0),o.pixelStorei(o.UNPACK_SKIP_ROWS,0),o.pixelStorei(o.UNPACK_SKIP_IMAGES,0),v={},m={},dt=null,pt={},_={},M=new WeakMap,T=[],C=null,y=!1,S=null,P=null,B=null,w=null,U=null,D=null,L=null,b=new jt(0,0,0),N=0,F=!1,V=null,K=null,nt=null,k=null,Q=null,I.set(0,0,o.canvas.width,o.canvas.height),mt.set(0,0,o.canvas.width,o.canvas.height),c.reset(),h.reset(),d.reset()}return{buffers:{color:c,depth:h,stencil:d},enable:ct,disable:Rt,bindFramebuffer:Ct,drawBuffers:gt,useProgram:Nt,setBlending:Le,setMaterial:ke,setFlipSided:fe,setCullFace:me,setLineWidth:en,setPolygonOffset:Yn,setScissorTest:ln,activeTexture:un,bindTexture:Y,unbindTexture:vn,compressedTexImage2D:He,compressedTexImage3D:O,texImage2D:vt,texImage3D:Et,pixelStorei:ee,getParameter:Ot,updateUBOMapping:Kt,uniformBlockBinding:ge,texStorage2D:wt,texStorage3D:zt,texSubImage2D:E,texSubImage3D:tt,compressedTexSubImage2D:rt,compressedTexSubImage3D:_t,scissor:Ht,viewport:Ft,reset:Ae}}function RR(o,e,i,s,l,c,h){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,g=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),p=new Pe,v=new WeakMap,m=new Set;let _;const M=new WeakMap;let T=!1;try{T=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function C(O,E){return T?new OffscreenCanvas(O,E):zf("canvas")}function y(O,E,tt){let rt=1;const _t=He(O);if((_t.width>tt||_t.height>tt)&&(rt=tt/Math.max(_t.width,_t.height)),rt<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){const wt=Math.floor(rt*_t.width),zt=Math.floor(rt*_t.height);_===void 0&&(_=C(wt,zt));const vt=E?C(wt,zt):_;return vt.width=wt,vt.height=zt,vt.getContext("2d").drawImage(O,0,0,wt,zt),Te("WebGLRenderer: Texture has been resized from ("+_t.width+"x"+_t.height+") to ("+wt+"x"+zt+")."),vt}else return"data"in O&&Te("WebGLRenderer: Image in DataTexture is too big ("+_t.width+"x"+_t.height+")."),O;return O}function S(O){return O.generateMipmaps}function P(O){o.generateMipmap(O)}function B(O){return O.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?o.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function w(O,E,tt,rt,_t,wt=!1){if(O!==null){if(o[O]!==void 0)return o[O];Te("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let zt;rt&&(zt=e.get("EXT_texture_norm16"),zt||Te("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let vt=E;if(E===o.RED&&(tt===o.FLOAT&&(vt=o.R32F),tt===o.HALF_FLOAT&&(vt=o.R16F),tt===o.UNSIGNED_BYTE&&(vt=o.R8),tt===o.UNSIGNED_SHORT&&zt&&(vt=zt.R16_EXT),tt===o.SHORT&&zt&&(vt=zt.R16_SNORM_EXT)),E===o.RED_INTEGER&&(tt===o.UNSIGNED_BYTE&&(vt=o.R8UI),tt===o.UNSIGNED_SHORT&&(vt=o.R16UI),tt===o.UNSIGNED_INT&&(vt=o.R32UI),tt===o.BYTE&&(vt=o.R8I),tt===o.SHORT&&(vt=o.R16I),tt===o.INT&&(vt=o.R32I)),E===o.RG&&(tt===o.FLOAT&&(vt=o.RG32F),tt===o.HALF_FLOAT&&(vt=o.RG16F),tt===o.UNSIGNED_BYTE&&(vt=o.RG8),tt===o.UNSIGNED_SHORT&&zt&&(vt=zt.RG16_EXT),tt===o.SHORT&&zt&&(vt=zt.RG16_SNORM_EXT)),E===o.RG_INTEGER&&(tt===o.UNSIGNED_BYTE&&(vt=o.RG8UI),tt===o.UNSIGNED_SHORT&&(vt=o.RG16UI),tt===o.UNSIGNED_INT&&(vt=o.RG32UI),tt===o.BYTE&&(vt=o.RG8I),tt===o.SHORT&&(vt=o.RG16I),tt===o.INT&&(vt=o.RG32I)),E===o.RGB_INTEGER&&(tt===o.UNSIGNED_BYTE&&(vt=o.RGB8UI),tt===o.UNSIGNED_SHORT&&(vt=o.RGB16UI),tt===o.UNSIGNED_INT&&(vt=o.RGB32UI),tt===o.BYTE&&(vt=o.RGB8I),tt===o.SHORT&&(vt=o.RGB16I),tt===o.INT&&(vt=o.RGB32I)),E===o.RGBA_INTEGER&&(tt===o.UNSIGNED_BYTE&&(vt=o.RGBA8UI),tt===o.UNSIGNED_SHORT&&(vt=o.RGBA16UI),tt===o.UNSIGNED_INT&&(vt=o.RGBA32UI),tt===o.BYTE&&(vt=o.RGBA8I),tt===o.SHORT&&(vt=o.RGBA16I),tt===o.INT&&(vt=o.RGBA32I)),E===o.RGB&&(tt===o.UNSIGNED_SHORT&&zt&&(vt=zt.RGB16_EXT),tt===o.SHORT&&zt&&(vt=zt.RGB16_SNORM_EXT),tt===o.UNSIGNED_INT_5_9_9_9_REV&&(vt=o.RGB9_E5),tt===o.UNSIGNED_INT_10F_11F_11F_REV&&(vt=o.R11F_G11F_B10F)),E===o.RGBA){const Et=wt?Of:hn.getTransfer(_t);tt===o.FLOAT&&(vt=o.RGBA32F),tt===o.HALF_FLOAT&&(vt=o.RGBA16F),tt===o.UNSIGNED_BYTE&&(vt=Et===Bn?o.SRGB8_ALPHA8:o.RGBA8),tt===o.UNSIGNED_SHORT&&zt&&(vt=zt.RGBA16_EXT),tt===o.SHORT&&zt&&(vt=zt.RGBA16_SNORM_EXT),tt===o.UNSIGNED_SHORT_4_4_4_4&&(vt=o.RGBA4),tt===o.UNSIGNED_SHORT_5_5_5_1&&(vt=o.RGB5_A1)}return(vt===o.R16F||vt===o.R32F||vt===o.RG16F||vt===o.RG32F||vt===o.RGBA16F||vt===o.RGBA32F)&&e.get("EXT_color_buffer_float"),vt}function U(O,E){let tt;return O?E===null||E===Ss||E===Au?tt=o.DEPTH24_STENCIL8:E===gs?tt=o.DEPTH32F_STENCIL8:E===Tu&&(tt=o.DEPTH24_STENCIL8,Te("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Ss||E===Au?tt=o.DEPTH_COMPONENT24:E===gs?tt=o.DEPTH_COMPONENT32F:E===Tu&&(tt=o.DEPTH_COMPONENT16),tt}function D(O,E){return S(O)===!0||O.isFramebufferTexture&&O.minFilter!==Li&&O.minFilter!==hi?Math.log2(Math.max(E.width,E.height))+1:O.mipmaps!==void 0&&O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?E.mipmaps.length:1}function L(O){const E=O.target;E.removeEventListener("dispose",L),N(E),E.isVideoTexture&&v.delete(E),E.isHTMLTexture&&m.delete(E)}function b(O){const E=O.target;E.removeEventListener("dispose",b),V(E)}function N(O){const E=s.get(O);if(E.__webglInit===void 0)return;const tt=O.source,rt=M.get(tt);if(rt){const _t=rt[E.__cacheKey];_t.usedTimes--,_t.usedTimes===0&&F(O),Object.keys(rt).length===0&&M.delete(tt)}s.remove(O)}function F(O){const E=s.get(O);o.deleteTexture(E.__webglTexture);const tt=O.source,rt=M.get(tt);delete rt[E.__cacheKey],h.memory.textures--}function V(O){const E=s.get(O);if(O.depthTexture&&(O.depthTexture.dispose(),s.remove(O.depthTexture)),O.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(E.__webglFramebuffer[rt]))for(let _t=0;_t<E.__webglFramebuffer[rt].length;_t++)o.deleteFramebuffer(E.__webglFramebuffer[rt][_t]);else o.deleteFramebuffer(E.__webglFramebuffer[rt]);E.__webglDepthbuffer&&o.deleteRenderbuffer(E.__webglDepthbuffer[rt])}else{if(Array.isArray(E.__webglFramebuffer))for(let rt=0;rt<E.__webglFramebuffer.length;rt++)o.deleteFramebuffer(E.__webglFramebuffer[rt]);else o.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&o.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&o.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let rt=0;rt<E.__webglColorRenderbuffer.length;rt++)E.__webglColorRenderbuffer[rt]&&o.deleteRenderbuffer(E.__webglColorRenderbuffer[rt]);E.__webglDepthRenderbuffer&&o.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const tt=O.textures;for(let rt=0,_t=tt.length;rt<_t;rt++){const wt=s.get(tt[rt]);wt.__webglTexture&&(o.deleteTexture(wt.__webglTexture),h.memory.textures--),s.remove(tt[rt])}s.remove(O)}let K=0;function nt(){K=0}function k(){return K}function Q(O){K=O}function W(){const O=K;return O>=l.maxTextures&&Te("WebGLTextures: Trying to use "+(O+1)+" texture units while this GPU supports only "+l.maxTextures),K+=1,O}function X(O){const E=[];return E.push(O.wrapS),E.push(O.wrapT),E.push(O.wrapR||0),E.push(O.magFilter),E.push(O.minFilter),E.push(O.anisotropy),E.push(O.internalFormat),E.push(O.format),E.push(O.type),E.push(O.generateMipmaps),E.push(O.premultiplyAlpha),E.push(O.flipY),E.push(O.unpackAlignment),E.push(O.colorSpace),E.join()}function lt(O,E){const tt=s.get(O);if(O.isVideoTexture&&Y(O),O.isRenderTargetTexture===!1&&O.isExternalTexture!==!0&&O.version>0&&tt.__version!==O.version){const rt=O.image;if(rt===null)Te("WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)Te("WebGLRenderer: Texture marked for update but image is incomplete");else{Rt(tt,O,E);return}}else O.isExternalTexture&&(tt.__webglTexture=O.sourceTexture?O.sourceTexture:null);i.bindTexture(o.TEXTURE_2D,tt.__webglTexture,o.TEXTURE0+E)}function et(O,E){const tt=s.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&tt.__version!==O.version){Rt(tt,O,E);return}else O.isExternalTexture&&(tt.__webglTexture=O.sourceTexture?O.sourceTexture:null);i.bindTexture(o.TEXTURE_2D_ARRAY,tt.__webglTexture,o.TEXTURE0+E)}function dt(O,E){const tt=s.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&tt.__version!==O.version){Rt(tt,O,E);return}i.bindTexture(o.TEXTURE_3D,tt.__webglTexture,o.TEXTURE0+E)}function pt(O,E){const tt=s.get(O);if(O.isCubeDepthTexture!==!0&&O.version>0&&tt.__version!==O.version){Ct(tt,O,E);return}i.bindTexture(o.TEXTURE_CUBE_MAP,tt.__webglTexture,o.TEXTURE0+E)}const kt={[Qp]:o.REPEAT,[qs]:o.CLAMP_TO_EDGE,[Jp]:o.MIRRORED_REPEAT},Zt={[Li]:o.NEAREST,[CE]:o.NEAREST_MIPMAP_NEAREST,[Kc]:o.NEAREST_MIPMAP_LINEAR,[hi]:o.LINEAR,[cp]:o.LINEAR_MIPMAP_NEAREST,[ro]:o.LINEAR_MIPMAP_LINEAR},I={[NE]:o.NEVER,[IE]:o.ALWAYS,[LE]:o.LESS,[Fm]:o.LEQUAL,[OE]:o.EQUAL,[Hm]:o.GEQUAL,[PE]:o.GREATER,[zE]:o.NOTEQUAL};function mt(O,E){if(E.type===gs&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===hi||E.magFilter===cp||E.magFilter===Kc||E.magFilter===ro||E.minFilter===hi||E.minFilter===cp||E.minFilter===Kc||E.minFilter===ro)&&Te("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(O,o.TEXTURE_WRAP_S,kt[E.wrapS]),o.texParameteri(O,o.TEXTURE_WRAP_T,kt[E.wrapT]),(O===o.TEXTURE_3D||O===o.TEXTURE_2D_ARRAY)&&o.texParameteri(O,o.TEXTURE_WRAP_R,kt[E.wrapR]),o.texParameteri(O,o.TEXTURE_MAG_FILTER,Zt[E.magFilter]),o.texParameteri(O,o.TEXTURE_MIN_FILTER,Zt[E.minFilter]),E.compareFunction&&(o.texParameteri(O,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(O,o.TEXTURE_COMPARE_FUNC,I[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Li||E.minFilter!==Kc&&E.minFilter!==ro||E.type===gs&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||s.get(E).__currentAnisotropy){const tt=e.get("EXT_texture_filter_anisotropic");o.texParameterf(O,tt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,l.getMaxAnisotropy())),s.get(E).__currentAnisotropy=E.anisotropy}}}function Dt(O,E){let tt=!1;O.__webglInit===void 0&&(O.__webglInit=!0,E.addEventListener("dispose",L));const rt=E.source;let _t=M.get(rt);_t===void 0&&(_t={},M.set(rt,_t));const wt=X(E);if(wt!==O.__cacheKey){_t[wt]===void 0&&(_t[wt]={texture:o.createTexture(),usedTimes:0},h.memory.textures++,tt=!0),_t[wt].usedTimes++;const zt=_t[O.__cacheKey];zt!==void 0&&(_t[O.__cacheKey].usedTimes--,zt.usedTimes===0&&F(E)),O.__cacheKey=wt,O.__webglTexture=_t[wt].texture}return tt}function Z(O,E,tt){return Math.floor(Math.floor(O/tt)/E)}function ct(O,E,tt,rt){const wt=O.updateRanges;if(wt.length===0)i.texSubImage2D(o.TEXTURE_2D,0,0,0,E.width,E.height,tt,rt,E.data);else{wt.sort((ee,Ht)=>ee.start-Ht.start);let zt=0;for(let ee=1;ee<wt.length;ee++){const Ht=wt[zt],Ft=wt[ee],Kt=Ht.start+Ht.count,ge=Z(Ft.start,E.width,4),Ae=Z(Ht.start,E.width,4);Ft.start<=Kt+1&&ge===Ae&&Z(Ft.start+Ft.count-1,E.width,4)===ge?Ht.count=Math.max(Ht.count,Ft.start+Ft.count-Ht.start):(++zt,wt[zt]=Ft)}wt.length=zt+1;const vt=i.getParameter(o.UNPACK_ROW_LENGTH),Et=i.getParameter(o.UNPACK_SKIP_PIXELS),Ot=i.getParameter(o.UNPACK_SKIP_ROWS);i.pixelStorei(o.UNPACK_ROW_LENGTH,E.width);for(let ee=0,Ht=wt.length;ee<Ht;ee++){const Ft=wt[ee],Kt=Math.floor(Ft.start/4),ge=Math.ceil(Ft.count/4),Ae=Kt%E.width,q=Math.floor(Kt/E.width),Lt=ge,St=1;i.pixelStorei(o.UNPACK_SKIP_PIXELS,Ae),i.pixelStorei(o.UNPACK_SKIP_ROWS,q),i.texSubImage2D(o.TEXTURE_2D,0,Ae,q,Lt,St,tt,rt,E.data)}O.clearUpdateRanges(),i.pixelStorei(o.UNPACK_ROW_LENGTH,vt),i.pixelStorei(o.UNPACK_SKIP_PIXELS,Et),i.pixelStorei(o.UNPACK_SKIP_ROWS,Ot)}}function Rt(O,E,tt){let rt=o.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(rt=o.TEXTURE_2D_ARRAY),E.isData3DTexture&&(rt=o.TEXTURE_3D);const _t=Dt(O,E),wt=E.source;i.bindTexture(rt,O.__webglTexture,o.TEXTURE0+tt);const zt=s.get(wt);if(wt.version!==zt.__version||_t===!0){if(i.activeTexture(o.TEXTURE0+tt),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){const St=hn.getPrimaries(hn.workingColorSpace),Pt=E.colorSpace===Ur?null:hn.getPrimaries(E.colorSpace),qt=E.colorSpace===Ur||St===Pt?o.NONE:o.BROWSER_DEFAULT_WEBGL;i.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt)}i.pixelStorei(o.UNPACK_ALIGNMENT,E.unpackAlignment);let Et=y(E.image,!1,l.maxTextureSize);Et=vn(E,Et);const Ot=c.convert(E.format,E.colorSpace),ee=c.convert(E.type);let Ht=w(E.internalFormat,Ot,ee,E.normalized,E.colorSpace,E.isVideoTexture);mt(rt,E);let Ft;const Kt=E.mipmaps,ge=E.isVideoTexture!==!0,Ae=zt.__version===void 0||_t===!0,q=wt.dataReady,Lt=D(E,Et);if(E.isDepthTexture)Ht=U(E.format===oo,E.type),Ae&&(ge?i.texStorage2D(o.TEXTURE_2D,1,Ht,Et.width,Et.height):i.texImage2D(o.TEXTURE_2D,0,Ht,Et.width,Et.height,0,Ot,ee,null));else if(E.isDataTexture)if(Kt.length>0){ge&&Ae&&i.texStorage2D(o.TEXTURE_2D,Lt,Ht,Kt[0].width,Kt[0].height);for(let St=0,Pt=Kt.length;St<Pt;St++)Ft=Kt[St],ge?q&&i.texSubImage2D(o.TEXTURE_2D,St,0,0,Ft.width,Ft.height,Ot,ee,Ft.data):i.texImage2D(o.TEXTURE_2D,St,Ht,Ft.width,Ft.height,0,Ot,ee,Ft.data);E.generateMipmaps=!1}else ge?(Ae&&i.texStorage2D(o.TEXTURE_2D,Lt,Ht,Et.width,Et.height),q&&ct(E,Et,Ot,ee)):i.texImage2D(o.TEXTURE_2D,0,Ht,Et.width,Et.height,0,Ot,ee,Et.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){ge&&Ae&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Lt,Ht,Kt[0].width,Kt[0].height,Et.depth);for(let St=0,Pt=Kt.length;St<Pt;St++)if(Ft=Kt[St],E.format!==Qa)if(Ot!==null)if(ge){if(q)if(E.layerUpdates.size>0){const qt=Dx(Ft.width,Ft.height,E.format,E.type);for(const At of E.layerUpdates){const oe=Ft.data.subarray(At*qt/Ft.data.BYTES_PER_ELEMENT,(At+1)*qt/Ft.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,St,0,0,At,Ft.width,Ft.height,1,Ot,oe)}}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,St,0,0,0,Ft.width,Ft.height,Et.depth,Ot,Ft.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,St,Ht,Ft.width,Ft.height,Et.depth,0,Ft.data,0,0);else Te("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ge?q&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,St,0,0,0,Ft.width,Ft.height,Et.depth,Ot,ee,Ft.data):i.texImage3D(o.TEXTURE_2D_ARRAY,St,Ht,Ft.width,Ft.height,Et.depth,0,Ot,ee,Ft.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{ge&&Ae&&i.texStorage2D(o.TEXTURE_2D,Lt,Ht,Kt[0].width,Kt[0].height);for(let St=0,Pt=Kt.length;St<Pt;St++)Ft=Kt[St],E.format!==Qa?Ot!==null?ge?q&&i.compressedTexSubImage2D(o.TEXTURE_2D,St,0,0,Ft.width,Ft.height,Ot,Ft.data):i.compressedTexImage2D(o.TEXTURE_2D,St,Ht,Ft.width,Ft.height,0,Ft.data):Te("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ge?q&&i.texSubImage2D(o.TEXTURE_2D,St,0,0,Ft.width,Ft.height,Ot,ee,Ft.data):i.texImage2D(o.TEXTURE_2D,St,Ht,Ft.width,Ft.height,0,Ot,ee,Ft.data)}else if(E.isDataArrayTexture)if(ge){if(Ae&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Lt,Ht,Et.width,Et.height,Et.depth),q)if(E.layerUpdates.size>0){const St=Dx(Et.width,Et.height,E.format,E.type);for(const Pt of E.layerUpdates){const qt=Et.data.subarray(Pt*St/Et.data.BYTES_PER_ELEMENT,(Pt+1)*St/Et.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,Pt,Et.width,Et.height,1,Ot,ee,qt)}E.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,Et.width,Et.height,Et.depth,Ot,ee,Et.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,Ht,Et.width,Et.height,Et.depth,0,Ot,ee,Et.data);else if(E.isData3DTexture)ge?(Ae&&i.texStorage3D(o.TEXTURE_3D,Lt,Ht,Et.width,Et.height,Et.depth),q&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,Et.width,Et.height,Et.depth,Ot,ee,Et.data)):i.texImage3D(o.TEXTURE_3D,0,Ht,Et.width,Et.height,Et.depth,0,Ot,ee,Et.data);else if(E.isFramebufferTexture){if(Ae)if(ge)i.texStorage2D(o.TEXTURE_2D,Lt,Ht,Et.width,Et.height);else{let St=Et.width,Pt=Et.height;for(let qt=0;qt<Lt;qt++)i.texImage2D(o.TEXTURE_2D,qt,Ht,St,Pt,0,Ot,ee,null),St>>=1,Pt>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in o){const St=o.canvas;if(St.hasAttribute("layoutsubtree")||St.setAttribute("layoutsubtree","true"),Et.parentNode!==St){St.appendChild(Et),m.add(E),St.onpaint=Pt=>{const qt=Pt.changedElements;for(const At of m)qt.includes(At.image)&&(At.needsUpdate=!0)},St.requestPaint();return}if(o.texElementImage2D.length===3)o.texElementImage2D(o.TEXTURE_2D,o.RGBA8,Et);else{const qt=o.RGBA,At=o.RGBA,oe=o.UNSIGNED_BYTE;o.texElementImage2D(o.TEXTURE_2D,0,qt,At,oe,Et)}o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE)}}else if(Kt.length>0){if(ge&&Ae){const St=He(Kt[0]);i.texStorage2D(o.TEXTURE_2D,Lt,Ht,St.width,St.height)}for(let St=0,Pt=Kt.length;St<Pt;St++)Ft=Kt[St],ge?q&&i.texSubImage2D(o.TEXTURE_2D,St,0,0,Ot,ee,Ft):i.texImage2D(o.TEXTURE_2D,St,Ht,Ot,ee,Ft);E.generateMipmaps=!1}else if(ge){if(Ae){const St=He(Et);i.texStorage2D(o.TEXTURE_2D,Lt,Ht,St.width,St.height)}q&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,Ot,ee,Et)}else i.texImage2D(o.TEXTURE_2D,0,Ht,Ot,ee,Et);S(E)&&P(rt),zt.__version=wt.version,E.onUpdate&&E.onUpdate(E)}O.__version=E.version}function Ct(O,E,tt){if(E.image.length!==6)return;const rt=Dt(O,E),_t=E.source;i.bindTexture(o.TEXTURE_CUBE_MAP,O.__webglTexture,o.TEXTURE0+tt);const wt=s.get(_t);if(_t.version!==wt.__version||rt===!0){i.activeTexture(o.TEXTURE0+tt);const zt=hn.getPrimaries(hn.workingColorSpace),vt=E.colorSpace===Ur?null:hn.getPrimaries(E.colorSpace),Et=E.colorSpace===Ur||zt===vt?o.NONE:o.BROWSER_DEFAULT_WEBGL;i.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(o.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);const Ot=E.isCompressedTexture||E.image[0].isCompressedTexture,ee=E.image[0]&&E.image[0].isDataTexture,Ht=[];for(let At=0;At<6;At++)!Ot&&!ee?Ht[At]=y(E.image[At],!0,l.maxCubemapSize):Ht[At]=ee?E.image[At].image:E.image[At],Ht[At]=vn(E,Ht[At]);const Ft=Ht[0],Kt=c.convert(E.format,E.colorSpace),ge=c.convert(E.type),Ae=w(E.internalFormat,Kt,ge,E.normalized,E.colorSpace),q=E.isVideoTexture!==!0,Lt=wt.__version===void 0||rt===!0,St=_t.dataReady;let Pt=D(E,Ft);mt(o.TEXTURE_CUBE_MAP,E);let qt;if(Ot){q&&Lt&&i.texStorage2D(o.TEXTURE_CUBE_MAP,Pt,Ae,Ft.width,Ft.height);for(let At=0;At<6;At++){qt=Ht[At].mipmaps;for(let oe=0;oe<qt.length;oe++){const Wt=qt[oe];E.format!==Qa?Kt!==null?q?St&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+At,oe,0,0,Wt.width,Wt.height,Kt,Wt.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+At,oe,Ae,Wt.width,Wt.height,0,Wt.data):Te("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):q?St&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+At,oe,0,0,Wt.width,Wt.height,Kt,ge,Wt.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+At,oe,Ae,Wt.width,Wt.height,0,Kt,ge,Wt.data)}}}else{if(qt=E.mipmaps,q&&Lt){qt.length>0&&Pt++;const At=He(Ht[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,Pt,Ae,At.width,At.height)}for(let At=0;At<6;At++)if(ee){q?St&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,Ht[At].width,Ht[At].height,Kt,ge,Ht[At].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,Ae,Ht[At].width,Ht[At].height,0,Kt,ge,Ht[At].data);for(let oe=0;oe<qt.length;oe++){const ze=qt[oe].image[At].image;q?St&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+At,oe+1,0,0,ze.width,ze.height,Kt,ge,ze.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+At,oe+1,Ae,ze.width,ze.height,0,Kt,ge,ze.data)}}else{q?St&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,Kt,ge,Ht[At]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,Ae,Kt,ge,Ht[At]);for(let oe=0;oe<qt.length;oe++){const Wt=qt[oe];q?St&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+At,oe+1,0,0,Kt,ge,Wt.image[At]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+At,oe+1,Ae,Kt,ge,Wt.image[At])}}}S(E)&&P(o.TEXTURE_CUBE_MAP),wt.__version=_t.version,E.onUpdate&&E.onUpdate(E)}O.__version=E.version}function gt(O,E,tt,rt,_t,wt){const zt=c.convert(tt.format,tt.colorSpace),vt=c.convert(tt.type),Et=w(tt.internalFormat,zt,vt,tt.normalized,tt.colorSpace),Ot=s.get(E),ee=s.get(tt);if(ee.__renderTarget=E,!Ot.__hasExternalTextures){const Ht=Math.max(1,E.width>>wt),Ft=Math.max(1,E.height>>wt);_t===o.TEXTURE_3D||_t===o.TEXTURE_2D_ARRAY?i.texImage3D(_t,wt,Et,Ht,Ft,E.depth,0,zt,vt,null):i.texImage2D(_t,wt,Et,Ht,Ft,0,zt,vt,null)}i.bindFramebuffer(o.FRAMEBUFFER,O),un(E)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,rt,_t,ee.__webglTexture,0,ln(E)):(_t===o.TEXTURE_2D||_t>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&_t<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,rt,_t,ee.__webglTexture,wt),i.bindFramebuffer(o.FRAMEBUFFER,null)}function Nt(O,E,tt){if(o.bindRenderbuffer(o.RENDERBUFFER,O),E.depthBuffer){const rt=E.depthTexture,_t=rt&&rt.isDepthTexture?rt.type:null,wt=U(E.stencilBuffer,_t),zt=E.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;un(E)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,ln(E),wt,E.width,E.height):tt?o.renderbufferStorageMultisample(o.RENDERBUFFER,ln(E),wt,E.width,E.height):o.renderbufferStorage(o.RENDERBUFFER,wt,E.width,E.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,zt,o.RENDERBUFFER,O)}else{const rt=E.textures;for(let _t=0;_t<rt.length;_t++){const wt=rt[_t],zt=c.convert(wt.format,wt.colorSpace),vt=c.convert(wt.type),Et=w(wt.internalFormat,zt,vt,wt.normalized,wt.colorSpace);un(E)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,ln(E),Et,E.width,E.height):tt?o.renderbufferStorageMultisample(o.RENDERBUFFER,ln(E),Et,E.width,E.height):o.renderbufferStorage(o.RENDERBUFFER,Et,E.width,E.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function dn(O,E,tt){const rt=E.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(o.FRAMEBUFFER,O),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const _t=s.get(E.depthTexture);if(_t.__renderTarget=E,(!_t.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),rt){if(_t.__webglInit===void 0&&(_t.__webglInit=!0,E.depthTexture.addEventListener("dispose",L)),_t.__webglTexture===void 0){_t.__webglTexture=o.createTexture(),i.bindTexture(o.TEXTURE_CUBE_MAP,_t.__webglTexture),mt(o.TEXTURE_CUBE_MAP,E.depthTexture);const Ot=c.convert(E.depthTexture.format),ee=c.convert(E.depthTexture.type);let Ht;E.depthTexture.format===Zs?Ht=o.DEPTH_COMPONENT24:E.depthTexture.format===oo&&(Ht=o.DEPTH24_STENCIL8);for(let Ft=0;Ft<6;Ft++)o.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,Ht,E.width,E.height,0,Ot,ee,null)}}else lt(E.depthTexture,0);const wt=_t.__webglTexture,zt=ln(E),vt=rt?o.TEXTURE_CUBE_MAP_POSITIVE_X+tt:o.TEXTURE_2D,Et=E.depthTexture.format===oo?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;if(E.depthTexture.format===Zs)un(E)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,Et,vt,wt,0,zt):o.framebufferTexture2D(o.FRAMEBUFFER,Et,vt,wt,0);else if(E.depthTexture.format===oo)un(E)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,Et,vt,wt,0,zt):o.framebufferTexture2D(o.FRAMEBUFFER,Et,vt,wt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Se(O){const E=s.get(O),tt=O.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==O.depthTexture){const rt=O.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),rt){const _t=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,rt.removeEventListener("dispose",_t)};rt.addEventListener("dispose",_t),E.__depthDisposeCallback=_t}E.__boundDepthTexture=rt}if(O.depthTexture&&!E.__autoAllocateDepthBuffer)if(tt)for(let rt=0;rt<6;rt++)dn(E.__webglFramebuffer[rt],O,rt);else{const rt=O.texture.mipmaps;rt&&rt.length>0?dn(E.__webglFramebuffer[0],O,0):dn(E.__webglFramebuffer,O,0)}else if(tt){E.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)if(i.bindFramebuffer(o.FRAMEBUFFER,E.__webglFramebuffer[rt]),E.__webglDepthbuffer[rt]===void 0)E.__webglDepthbuffer[rt]=o.createRenderbuffer(),Nt(E.__webglDepthbuffer[rt],O,!1);else{const _t=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,wt=E.__webglDepthbuffer[rt];o.bindRenderbuffer(o.RENDERBUFFER,wt),o.framebufferRenderbuffer(o.FRAMEBUFFER,_t,o.RENDERBUFFER,wt)}}else{const rt=O.texture.mipmaps;if(rt&&rt.length>0?i.bindFramebuffer(o.FRAMEBUFFER,E.__webglFramebuffer[0]):i.bindFramebuffer(o.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=o.createRenderbuffer(),Nt(E.__webglDepthbuffer,O,!1);else{const _t=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,wt=E.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,wt),o.framebufferRenderbuffer(o.FRAMEBUFFER,_t,o.RENDERBUFFER,wt)}}i.bindFramebuffer(o.FRAMEBUFFER,null)}function Le(O,E,tt){const rt=s.get(O);E!==void 0&&gt(rt.__webglFramebuffer,O,O.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),tt!==void 0&&Se(O)}function ke(O){const E=O.texture,tt=s.get(O),rt=s.get(E);O.addEventListener("dispose",b);const _t=O.textures,wt=O.isWebGLCubeRenderTarget===!0,zt=_t.length>1;if(zt||(rt.__webglTexture===void 0&&(rt.__webglTexture=o.createTexture()),rt.__version=E.version,h.memory.textures++),wt){tt.__webglFramebuffer=[];for(let vt=0;vt<6;vt++)if(E.mipmaps&&E.mipmaps.length>0){tt.__webglFramebuffer[vt]=[];for(let Et=0;Et<E.mipmaps.length;Et++)tt.__webglFramebuffer[vt][Et]=o.createFramebuffer()}else tt.__webglFramebuffer[vt]=o.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){tt.__webglFramebuffer=[];for(let vt=0;vt<E.mipmaps.length;vt++)tt.__webglFramebuffer[vt]=o.createFramebuffer()}else tt.__webglFramebuffer=o.createFramebuffer();if(zt)for(let vt=0,Et=_t.length;vt<Et;vt++){const Ot=s.get(_t[vt]);Ot.__webglTexture===void 0&&(Ot.__webglTexture=o.createTexture(),h.memory.textures++)}if(O.samples>0&&un(O)===!1){tt.__webglMultisampledFramebuffer=o.createFramebuffer(),tt.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,tt.__webglMultisampledFramebuffer);for(let vt=0;vt<_t.length;vt++){const Et=_t[vt];tt.__webglColorRenderbuffer[vt]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,tt.__webglColorRenderbuffer[vt]);const Ot=c.convert(Et.format,Et.colorSpace),ee=c.convert(Et.type),Ht=w(Et.internalFormat,Ot,ee,Et.normalized,Et.colorSpace,O.isXRRenderTarget===!0),Ft=ln(O);o.renderbufferStorageMultisample(o.RENDERBUFFER,Ft,Ht,O.width,O.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+vt,o.RENDERBUFFER,tt.__webglColorRenderbuffer[vt])}o.bindRenderbuffer(o.RENDERBUFFER,null),O.depthBuffer&&(tt.__webglDepthRenderbuffer=o.createRenderbuffer(),Nt(tt.__webglDepthRenderbuffer,O,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(wt){i.bindTexture(o.TEXTURE_CUBE_MAP,rt.__webglTexture),mt(o.TEXTURE_CUBE_MAP,E);for(let vt=0;vt<6;vt++)if(E.mipmaps&&E.mipmaps.length>0)for(let Et=0;Et<E.mipmaps.length;Et++)gt(tt.__webglFramebuffer[vt][Et],O,E,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Et);else gt(tt.__webglFramebuffer[vt],O,E,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0);S(E)&&P(o.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(zt){for(let vt=0,Et=_t.length;vt<Et;vt++){const Ot=_t[vt],ee=s.get(Ot);let Ht=o.TEXTURE_2D;(O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(Ht=O.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(Ht,ee.__webglTexture),mt(Ht,Ot),gt(tt.__webglFramebuffer,O,Ot,o.COLOR_ATTACHMENT0+vt,Ht,0),S(Ot)&&P(Ht)}i.unbindTexture()}else{let vt=o.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(vt=O.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(vt,rt.__webglTexture),mt(vt,E),E.mipmaps&&E.mipmaps.length>0)for(let Et=0;Et<E.mipmaps.length;Et++)gt(tt.__webglFramebuffer[Et],O,E,o.COLOR_ATTACHMENT0,vt,Et);else gt(tt.__webglFramebuffer,O,E,o.COLOR_ATTACHMENT0,vt,0);S(E)&&P(vt),i.unbindTexture()}O.depthBuffer&&Se(O)}function fe(O){const E=O.textures;for(let tt=0,rt=E.length;tt<rt;tt++){const _t=E[tt];if(S(_t)){const wt=B(O),zt=s.get(_t).__webglTexture;i.bindTexture(wt,zt),P(wt),i.unbindTexture()}}}const me=[],en=[];function Yn(O){if(O.samples>0){if(un(O)===!1){const E=O.textures,tt=O.width,rt=O.height;let _t=o.COLOR_BUFFER_BIT;const wt=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,zt=s.get(O),vt=E.length>1;if(vt)for(let Ot=0;Ot<E.length;Ot++)i.bindFramebuffer(o.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ot,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,zt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ot,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,zt.__webglMultisampledFramebuffer);const Et=O.texture.mipmaps;Et&&Et.length>0?i.bindFramebuffer(o.DRAW_FRAMEBUFFER,zt.__webglFramebuffer[0]):i.bindFramebuffer(o.DRAW_FRAMEBUFFER,zt.__webglFramebuffer);for(let Ot=0;Ot<E.length;Ot++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(_t|=o.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(_t|=o.STENCIL_BUFFER_BIT)),vt){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,zt.__webglColorRenderbuffer[Ot]);const ee=s.get(E[Ot]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,ee,0)}o.blitFramebuffer(0,0,tt,rt,0,0,tt,rt,_t,o.NEAREST),g===!0&&(me.length=0,en.length=0,me.push(o.COLOR_ATTACHMENT0+Ot),O.depthBuffer&&O.storeMultisampledDepthBuffer===!1&&(me.push(wt),en.push(wt),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,en)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,me))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),vt)for(let Ot=0;Ot<E.length;Ot++){i.bindFramebuffer(o.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ot,o.RENDERBUFFER,zt.__webglColorRenderbuffer[Ot]);const ee=s.get(E[Ot]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,zt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ot,o.TEXTURE_2D,ee,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,zt.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.storeMultisampledDepthBuffer===!1&&g){const E=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[E])}}}function ln(O){return Math.min(l.maxSamples,O.samples)}function un(O){const E=s.get(O);return O.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Y(O){const E=h.render.frame;v.get(O)!==E&&(v.set(O,E),O.update())}function vn(O,E){const tt=O.colorSpace,rt=O.format,_t=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||tt!==Lf&&tt!==Ur&&(hn.getTransfer(tt)===Bn?(rt!==Qa||_t!==Fa)&&Te("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):_n("WebGLTextures: Unsupported texture color space:",tt)),E}function He(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(p.width=O.naturalWidth||O.width,p.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(p.width=O.displayWidth,p.height=O.displayHeight):(p.width=O.width,p.height=O.height),p}this.allocateTextureUnit=W,this.resetTextureUnits=nt,this.getTextureUnits=k,this.setTextureUnits=Q,this.setTexture2D=lt,this.setTexture2DArray=et,this.setTexture3D=dt,this.setTextureCube=pt,this.rebindTextures=Le,this.setupRenderTarget=ke,this.updateRenderTargetMipmap=fe,this.updateMultisampleRenderTarget=Yn,this.setupDepthRenderbuffer=Se,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=un,this.isReversedDepthBuffer=function(){return i.buffers.depth.getReversed()}}function CR(o,e){function i(s,l=Ur){let c;const h=hn.getTransfer(l);if(s===Fa)return o.UNSIGNED_BYTE;if(s===Om)return o.UNSIGNED_SHORT_4_4_4_4;if(s===Pm)return o.UNSIGNED_SHORT_5_5_5_1;if(s===dS)return o.UNSIGNED_INT_5_9_9_9_REV;if(s===pS)return o.UNSIGNED_INT_10F_11F_11F_REV;if(s===fS)return o.BYTE;if(s===hS)return o.SHORT;if(s===Tu)return o.UNSIGNED_SHORT;if(s===Lm)return o.INT;if(s===Ss)return o.UNSIGNED_INT;if(s===gs)return o.FLOAT;if(s===pa)return o.HALF_FLOAT;if(s===mS)return o.ALPHA;if(s===gS)return o.RGB;if(s===Qa)return o.RGBA;if(s===Zs)return o.DEPTH_COMPONENT;if(s===oo)return o.DEPTH_STENCIL;if(s===_S)return o.RED;if(s===zm)return o.RED_INTEGER;if(s===fo)return o.RG;if(s===Im)return o.RG_INTEGER;if(s===Bm)return o.RGBA_INTEGER;if(s===bf||s===Tf||s===Af||s===Rf)if(h===Bn)if(c=e.get("WEBGL_compressed_texture_s3tc_srgb"),c!==null){if(s===bf)return c.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Tf)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Af)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Rf)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(c=e.get("WEBGL_compressed_texture_s3tc"),c!==null){if(s===bf)return c.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Tf)return c.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Af)return c.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Rf)return c.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===jp||s===$p||s===tm||s===em)if(c=e.get("WEBGL_compressed_texture_pvrtc"),c!==null){if(s===jp)return c.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===$p)return c.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===tm)return c.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===em)return c.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===nm||s===im||s===am||s===sm||s===rm||s===Uf||s===om)if(c=e.get("WEBGL_compressed_texture_etc"),c!==null){if(s===nm||s===im)return h===Bn?c.COMPRESSED_SRGB8_ETC2:c.COMPRESSED_RGB8_ETC2;if(s===am)return h===Bn?c.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:c.COMPRESSED_RGBA8_ETC2_EAC;if(s===sm)return c.COMPRESSED_R11_EAC;if(s===rm)return c.COMPRESSED_SIGNED_R11_EAC;if(s===Uf)return c.COMPRESSED_RG11_EAC;if(s===om)return c.COMPRESSED_SIGNED_RG11_EAC}else return null;if(s===lm||s===um||s===cm||s===fm||s===hm||s===dm||s===pm||s===mm||s===gm||s===_m||s===vm||s===xm||s===Sm||s===Mm)if(c=e.get("WEBGL_compressed_texture_astc"),c!==null){if(s===lm)return h===Bn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:c.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===um)return h===Bn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:c.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===cm)return h===Bn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:c.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===fm)return h===Bn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:c.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===hm)return h===Bn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:c.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===dm)return h===Bn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:c.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===pm)return h===Bn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:c.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===mm)return h===Bn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:c.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===gm)return h===Bn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:c.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===_m)return h===Bn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:c.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===vm)return h===Bn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:c.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===xm)return h===Bn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:c.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===Sm)return h===Bn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:c.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===Mm)return h===Bn?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:c.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===ym||s===Em||s===bm)if(c=e.get("EXT_texture_compression_bptc"),c!==null){if(s===ym)return h===Bn?c.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:c.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===Em)return c.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===bm)return c.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===Tm||s===Am||s===Nf||s===Rm)if(c=e.get("EXT_texture_compression_rgtc"),c!==null){if(s===Tm)return c.COMPRESSED_RED_RGTC1_EXT;if(s===Am)return c.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Nf)return c.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===Rm)return c.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===Au?o.UNSIGNED_INT_24_8:o[s]!==void 0?o[s]:null}return{convert:i}}const wR=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,DR=`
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

}`;class UR{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i){if(this.texture===null){const s=new AS(e.texture);(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,s=new Gi({vertexShader:wR,fragmentShader:DR,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new Ms(new Vf(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class NR extends po{constructor(e,i){super();const s=this;let l=null,c=1,h=null,d="local-floor",g=1,p=null,v=null,m=null,_=null,M=null,T=null;const C=typeof XRWebGLBinding<"u",y=new UR,S={},P=i.getContextAttributes();let B=null,w=null;const U=[],D=[],L=new Pe;let b=null,N=null;const F=new Ba;F.viewport=new ni;const V=new Ba;V.viewport=new ni;const K=[F,V],nt=new Ib;let k=null,Q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ct=U[Z];return ct===void 0&&(ct=new vp,U[Z]=ct),ct.getTargetRaySpace()},this.getControllerGrip=function(Z){let ct=U[Z];return ct===void 0&&(ct=new vp,U[Z]=ct),ct.getGripSpace()},this.getHand=function(Z){let ct=U[Z];return ct===void 0&&(ct=new vp,U[Z]=ct),ct.getHandSpace()};function W(Z){const ct=D.indexOf(Z.inputSource);if(ct===-1)return;const Rt=U[ct];Rt!==void 0&&(Rt.update(Z.inputSource,Z.frame,p||h),Rt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function X(){l.removeEventListener("select",W),l.removeEventListener("selectstart",W),l.removeEventListener("selectend",W),l.removeEventListener("squeeze",W),l.removeEventListener("squeezestart",W),l.removeEventListener("squeezeend",W),l.removeEventListener("end",X),l.removeEventListener("inputsourceschange",lt);for(let Z=0;Z<U.length;Z++){const ct=D[Z];ct!==null&&(D[Z]=null,U[Z].disconnect(ct))}k=null,Q=null,y.reset();for(const Z in S)delete S[Z];if(e.setRenderTarget(B),M=null,_=null,m=null,l=null,w=null,Dt.stop(),s.isPresenting=!1,e.setPixelRatio(b),e.setSize(L.width,L.height,!1),N!==null){const Z=N.camera;Z.fov=N.fov,Z.zoom=N.zoom,Z.updateProjectionMatrix(),N=null}s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){c=Z,s.isPresenting===!0&&Te("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){d=Z,s.isPresenting===!0&&Te("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return p||h},this.setReferenceSpace=function(Z){p=Z},this.getBaseLayer=function(){return _!==null?_:M},this.getBinding=function(){return m===null&&C&&(m=new XRWebGLBinding(l,i)),m},this.getFrame=function(){return T},this.getSession=function(){return l},this.setSession=async function(Z){if(l=Z,l!==null){if(B=e.getRenderTarget(),l.addEventListener("select",W),l.addEventListener("selectstart",W),l.addEventListener("selectend",W),l.addEventListener("squeeze",W),l.addEventListener("squeezestart",W),l.addEventListener("squeezeend",W),l.addEventListener("end",X),l.addEventListener("inputsourceschange",lt),P.xrCompatible!==!0&&await i.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(L),C&&"createProjectionLayer"in XRWebGLBinding.prototype){let Rt=null,Ct=null,gt=null;P.depth&&(gt=P.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,Rt=P.stencil?oo:Zs,Ct=P.stencil?Au:Ss);const Nt={colorFormat:i.RGBA8,depthFormat:gt,scaleFactor:c};m=this.getBinding(),_=m.createProjectionLayer(Nt),l.updateRenderState({layers:[_]}),e.setPixelRatio(1),e.setSize(_.textureWidth,_.textureHeight,!1),w=new na(_.textureWidth,_.textureHeight,{format:Qa,type:Fa,depthTexture:new Cu(_.textureWidth,_.textureHeight,Ct,void 0,void 0,void 0,void 0,void 0,void 0,Rt),stencilBuffer:P.stencil,colorSpace:e.outputColorSpace,samples:P.antialias?4:0,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1,storeMultisampledDepthBuffer:_.ignoreDepthValues===!1,storeMultisampledStencilBuffer:_.ignoreDepthValues===!1})}else{const Rt={antialias:P.antialias,alpha:!0,depth:P.depth,stencil:P.stencil,framebufferScaleFactor:c};M=new XRWebGLLayer(l,i,Rt),l.updateRenderState({baseLayer:M}),e.setPixelRatio(1),e.setSize(M.framebufferWidth,M.framebufferHeight,!1),w=new na(M.framebufferWidth,M.framebufferHeight,{format:Qa,type:Fa,colorSpace:e.outputColorSpace,stencilBuffer:P.stencil,resolveDepthBuffer:M.ignoreDepthValues===!1,resolveStencilBuffer:M.ignoreDepthValues===!1,storeMultisampledDepthBuffer:M.ignoreDepthValues===!1,storeMultisampledStencilBuffer:M.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(g),p=null,h=await l.requestReferenceSpace(d),Dt.setContext(l),Dt.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function lt(Z){for(let ct=0;ct<Z.removed.length;ct++){const Rt=Z.removed[ct],Ct=D.indexOf(Rt);Ct>=0&&(D[Ct]=null,U[Ct].disconnect(Rt))}for(let ct=0;ct<Z.added.length;ct++){const Rt=Z.added[ct];let Ct=D.indexOf(Rt);if(Ct===-1){for(let Nt=0;Nt<U.length;Nt++)if(Nt>=D.length){D.push(Rt),Ct=Nt;break}else if(D[Nt]===null){D[Nt]=Rt,Ct=Nt;break}if(Ct===-1)break}const gt=U[Ct];gt&&gt.connect(Rt)}}const et=new it,dt=new it;function pt(Z,ct,Rt){et.setFromMatrixPosition(ct.matrixWorld),dt.setFromMatrixPosition(Rt.matrixWorld);const Ct=et.distanceTo(dt),gt=ct.projectionMatrix.elements,Nt=Rt.projectionMatrix.elements,dn=gt[14]/(gt[10]-1),Se=gt[14]/(gt[10]+1),Le=(gt[9]+1)/gt[5],ke=(gt[9]-1)/gt[5],fe=(gt[8]-1)/gt[0],me=(Nt[8]+1)/Nt[0],en=dn*fe,Yn=dn*me,ln=Ct/(-fe+me),un=ln*-fe;if(ct.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(un),Z.translateZ(ln),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),gt[10]===-1)Z.projectionMatrix.copy(ct.projectionMatrix),Z.projectionMatrixInverse.copy(ct.projectionMatrixInverse);else{const Y=dn+ln,vn=Se+ln,He=en-un,O=Yn+(Ct-un),E=Le*Se/vn*Y,tt=ke*Se/vn*Y;Z.projectionMatrix.makePerspective(He,O,E,tt,Y,vn),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function kt(Z,ct){ct===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ct.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(l===null)return;let ct=Z.near,Rt=Z.far;y.texture!==null&&(y.depthNear>0&&(ct=y.depthNear),y.depthFar>0&&(Rt=y.depthFar)),nt.near=V.near=F.near=ct,nt.far=V.far=F.far=Rt,(k!==nt.near||Q!==nt.far)&&(l.updateRenderState({depthNear:nt.near,depthFar:nt.far}),k=nt.near,Q=nt.far),nt.layers.mask=Z.layers.mask|6,F.layers.mask=nt.layers.mask&-5,V.layers.mask=nt.layers.mask&-3;const Ct=Z.parent,gt=nt.cameras;kt(nt,Ct);for(let Nt=0;Nt<gt.length;Nt++)kt(gt[Nt],Ct);gt.length===2?pt(nt,F,V):nt.projectionMatrix.copy(F.projectionMatrix),N===null&&Z.isPerspectiveCamera&&(N={camera:Z,fov:Z.fov,zoom:Z.zoom}),Zt(Z,nt,Ct)};function Zt(Z,ct,Rt){Rt===null?Z.matrix.copy(ct.matrixWorld):(Z.matrix.copy(Rt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ct.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ct.projectionMatrix),Z.projectionMatrixInverse.copy(ct.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Ru*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return nt},this.getFoveation=function(){if(!(_===null&&M===null))return g},this.setFoveation=function(Z){g=Z,_!==null&&(_.fixedFoveation=Z),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=Z)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(nt)},this.getCameraTexture=function(Z){return S[Z]};let I=null;function mt(Z,ct){if(v=ct.getViewerPose(p||h),T=ct,v!==null){const Rt=v.views;M!==null&&(e.setRenderTargetFramebuffer(w,M.framebuffer),e.setRenderTarget(w));let Ct=!1;Rt.length!==nt.cameras.length&&(nt.cameras.length=0,Ct=!0);for(let Se=0;Se<Rt.length;Se++){const Le=Rt[Se];let ke=null;if(M!==null)ke=M.getViewport(Le);else{const me=m.getViewSubImage(_,Le);ke=me.viewport,Se===0&&(e.setRenderTargetTextures(w,me.colorTexture,me.depthStencilTexture),e.setRenderTarget(w))}let fe=K[Se];fe===void 0&&(fe=new Ba,fe.layers.enable(Se),fe.viewport=new ni,K[Se]=fe),fe.matrix.fromArray(Le.transform.matrix),fe.matrix.decompose(fe.position,fe.quaternion,fe.scale),fe.projectionMatrix.fromArray(Le.projectionMatrix),fe.projectionMatrixInverse.copy(fe.projectionMatrix).invert(),fe.viewport.set(ke.x,ke.y,ke.width,ke.height),Se===0&&(nt.matrix.copy(fe.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale)),Ct===!0&&nt.cameras.push(fe)}const gt=l.enabledFeatures;if(gt&&gt.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&C){m=s.getBinding();const Se=m.getDepthInformation(Rt[0]);Se&&Se.isValid&&Se.texture&&y.init(Se,l.renderState)}if(gt&&gt.includes("camera-access")&&C){e.state.unbindTexture(),m=s.getBinding();for(let Se=0;Se<Rt.length;Se++){const Le=Rt[Se].camera;if(Le){let ke=S[Le];ke||(ke=new AS,S[Le]=ke);const fe=m.getCameraImage(Le);ke.sourceTexture=fe}}}}for(let Rt=0;Rt<U.length;Rt++){const Ct=D[Rt],gt=U[Rt];Ct!==null&&gt!==void 0&&gt.update(Ct,ct,p||h)}I&&I(Z,ct),ct.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:ct}),T=null}const Dt=new wS;Dt.setAnimationLoop(mt),this.setAnimationLoop=function(Z){I=Z},this.dispose=function(){}}}const LR=new ii,zS=new Ne;zS.set(-1,0,0,0,1,0,0,0,1);function OR(o,e){function i(y,S){y.matrixAutoUpdate===!0&&y.updateMatrix(),S.value.copy(y.matrix)}function s(y,S){S.color.getRGB(y.fogColor.value,RS(o)),S.isFog?(y.fogNear.value=S.near,y.fogFar.value=S.far):S.isFogExp2&&(y.fogDensity.value=S.density)}function l(y,S,P,B,w){S.isNodeMaterial?S.uniformsNeedUpdate=!1:S.isMeshBasicMaterial?c(y,S):S.isMeshLambertMaterial?(c(y,S),S.envMap&&(y.envMapIntensity.value=S.envMapIntensity)):S.isMeshToonMaterial?(c(y,S),m(y,S)):S.isMeshPhongMaterial?(c(y,S),v(y,S),S.envMap&&(y.envMapIntensity.value=S.envMapIntensity)):S.isMeshStandardMaterial?(c(y,S),_(y,S),S.isMeshPhysicalMaterial&&M(y,S,w)):S.isMeshMatcapMaterial?(c(y,S),T(y,S)):S.isMeshDepthMaterial?c(y,S):S.isMeshDistanceMaterial?(c(y,S),C(y,S)):S.isMeshNormalMaterial?c(y,S):S.isLineBasicMaterial?(h(y,S),S.isLineDashedMaterial&&d(y,S)):S.isPointsMaterial?g(y,S,P,B):S.isSpriteMaterial?p(y,S):S.isShadowMaterial?(y.color.value.copy(S.color),y.opacity.value=S.opacity):S.isShaderMaterial&&(S.uniformsNeedUpdate=!1)}function c(y,S){y.opacity.value=S.opacity,S.color&&y.diffuse.value.copy(S.color),S.emissive&&y.emissive.value.copy(S.emissive).multiplyScalar(S.emissiveIntensity),S.map&&(y.map.value=S.map,i(S.map,y.mapTransform)),S.alphaMap&&(y.alphaMap.value=S.alphaMap,i(S.alphaMap,y.alphaMapTransform)),S.bumpMap&&(y.bumpMap.value=S.bumpMap,i(S.bumpMap,y.bumpMapTransform),y.bumpScale.value=S.bumpScale,S.side===da&&(y.bumpScale.value*=-1)),S.normalMap&&(y.normalMap.value=S.normalMap,i(S.normalMap,y.normalMapTransform),y.normalScale.value.copy(S.normalScale),S.side===da&&y.normalScale.value.negate()),S.displacementMap&&(y.displacementMap.value=S.displacementMap,i(S.displacementMap,y.displacementMapTransform),y.displacementScale.value=S.displacementScale,y.displacementBias.value=S.displacementBias),S.emissiveMap&&(y.emissiveMap.value=S.emissiveMap,i(S.emissiveMap,y.emissiveMapTransform)),S.specularMap&&(y.specularMap.value=S.specularMap,i(S.specularMap,y.specularMapTransform)),S.alphaTest>0&&(y.alphaTest.value=S.alphaTest);const P=e.get(S),B=P.envMap,w=P.envMapRotation;B&&(y.envMap.value=B,y.envMapRotation.value.setFromMatrix4(LR.makeRotationFromEuler(w)).transpose(),B.isCubeTexture&&B.isRenderTargetTexture===!1&&y.envMapRotation.value.premultiply(zS),y.reflectivity.value=S.reflectivity,y.ior.value=S.ior,y.refractionRatio.value=S.refractionRatio),S.lightMap&&(y.lightMap.value=S.lightMap,y.lightMapIntensity.value=S.lightMapIntensity,i(S.lightMap,y.lightMapTransform)),S.aoMap&&(y.aoMap.value=S.aoMap,y.aoMapIntensity.value=S.aoMapIntensity,i(S.aoMap,y.aoMapTransform))}function h(y,S){y.diffuse.value.copy(S.color),y.opacity.value=S.opacity,S.map&&(y.map.value=S.map,i(S.map,y.mapTransform))}function d(y,S){y.dashSize.value=S.dashSize,y.totalSize.value=S.dashSize+S.gapSize,y.scale.value=S.scale}function g(y,S,P,B){y.diffuse.value.copy(S.color),y.opacity.value=S.opacity,y.size.value=S.size*P,y.scale.value=B*.5,S.map&&(y.map.value=S.map,i(S.map,y.uvTransform)),S.alphaMap&&(y.alphaMap.value=S.alphaMap,i(S.alphaMap,y.alphaMapTransform)),S.alphaTest>0&&(y.alphaTest.value=S.alphaTest)}function p(y,S){y.diffuse.value.copy(S.color),y.opacity.value=S.opacity,y.rotation.value=S.rotation,S.map&&(y.map.value=S.map,i(S.map,y.mapTransform)),S.alphaMap&&(y.alphaMap.value=S.alphaMap,i(S.alphaMap,y.alphaMapTransform)),S.alphaTest>0&&(y.alphaTest.value=S.alphaTest)}function v(y,S){y.specular.value.copy(S.specular),y.shininess.value=Math.max(S.shininess,1e-4)}function m(y,S){S.gradientMap&&(y.gradientMap.value=S.gradientMap)}function _(y,S){y.metalness.value=S.metalness,S.metalnessMap&&(y.metalnessMap.value=S.metalnessMap,i(S.metalnessMap,y.metalnessMapTransform)),y.roughness.value=S.roughness,S.roughnessMap&&(y.roughnessMap.value=S.roughnessMap,i(S.roughnessMap,y.roughnessMapTransform)),S.envMap&&(y.envMapIntensity.value=S.envMapIntensity)}function M(y,S,P){y.ior.value=S.ior,S.sheen>0&&(y.sheenColor.value.copy(S.sheenColor).multiplyScalar(S.sheen),y.sheenRoughness.value=S.sheenRoughness,S.sheenColorMap&&(y.sheenColorMap.value=S.sheenColorMap,i(S.sheenColorMap,y.sheenColorMapTransform)),S.sheenRoughnessMap&&(y.sheenRoughnessMap.value=S.sheenRoughnessMap,i(S.sheenRoughnessMap,y.sheenRoughnessMapTransform))),S.clearcoat>0&&(y.clearcoat.value=S.clearcoat,y.clearcoatRoughness.value=S.clearcoatRoughness,S.clearcoatMap&&(y.clearcoatMap.value=S.clearcoatMap,i(S.clearcoatMap,y.clearcoatMapTransform)),S.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=S.clearcoatRoughnessMap,i(S.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),S.clearcoatNormalMap&&(y.clearcoatNormalMap.value=S.clearcoatNormalMap,i(S.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(S.clearcoatNormalScale),S.side===da&&y.clearcoatNormalScale.value.negate())),S.dispersion>0&&(y.dispersion.value=S.dispersion),S.retroreflectivity>0&&(y.retroreflectivity.value=S.retroreflectivity),S.iridescence>0&&(y.iridescence.value=S.iridescence,y.iridescenceIOR.value=S.iridescenceIOR,y.iridescenceThicknessMinimum.value=S.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=S.iridescenceThicknessRange[1],S.iridescenceMap&&(y.iridescenceMap.value=S.iridescenceMap,i(S.iridescenceMap,y.iridescenceMapTransform)),S.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=S.iridescenceThicknessMap,i(S.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),S.transmission>0&&(y.transmission.value=S.transmission,y.transmissionSamplerMap.value=P.texture,y.transmissionSamplerSize.value.set(P.width,P.height),S.transmissionMap&&(y.transmissionMap.value=S.transmissionMap,i(S.transmissionMap,y.transmissionMapTransform)),y.thickness.value=S.thickness,S.thicknessMap&&(y.thicknessMap.value=S.thicknessMap,i(S.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=S.attenuationDistance,y.attenuationColor.value.copy(S.attenuationColor)),S.anisotropy>0&&(y.anisotropyVector.value.set(S.anisotropy*Math.cos(S.anisotropyRotation),S.anisotropy*Math.sin(S.anisotropyRotation)),S.anisotropyMap&&(y.anisotropyMap.value=S.anisotropyMap,i(S.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=S.specularIntensity,y.specularColor.value.copy(S.specularColor),S.specularColorMap&&(y.specularColorMap.value=S.specularColorMap,i(S.specularColorMap,y.specularColorMapTransform)),S.specularIntensityMap&&(y.specularIntensityMap.value=S.specularIntensityMap,i(S.specularIntensityMap,y.specularIntensityMapTransform))}function T(y,S){S.matcap&&(y.matcap.value=S.matcap)}function C(y,S){const P=e.get(S).light;y.referencePosition.value.setFromMatrixPosition(P.matrixWorld),y.nearDistance.value=P.shadow.camera.near,y.farDistance.value=P.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:l}}function PR(o,e,i,s){let l={},c={},h=[];const d=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function g(w,U){const D=U.program;s.uniformBlockBinding(w,D)}function p(w,U){let D=l[w.id];D===void 0&&(y(w),D=v(w),l[w.id]=D,w.addEventListener("dispose",P));const L=U.program;s.updateUBOMapping(w,L);const b=e.render.frame;c[w.id]!==b&&(_(w),c[w.id]=b)}function v(w){const U=m();w.__bindingPointIndex=U;const D=o.createBuffer(),L=w.__size,b=w.usage;return o.bindBuffer(o.UNIFORM_BUFFER,D),o.bufferData(o.UNIFORM_BUFFER,L,b),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,U,D),D}function m(){for(let w=0;w<d;w++)if(h.indexOf(w)===-1)return h.push(w),w;return _n("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function _(w){const U=l[w.id],D=w.uniforms,L=w.__cache;o.bindBuffer(o.UNIFORM_BUFFER,U);for(let b=0,N=D.length;b<N;b++){const F=D[b];if(Array.isArray(F))for(let V=0,K=F.length;V<K;V++)M(F[V],b,V,L);else M(F,b,0,L)}o.bindBuffer(o.UNIFORM_BUFFER,null)}function M(w,U,D,L){if(C(w,U,D,L)===!0){const b=w.__offset,N=w.value;if(Array.isArray(N)){let F=0;for(let V=0;V<N.length;V++){const K=N[V],nt=S(K);T(K,w.__data,F),typeof K!="number"&&typeof K!="boolean"&&!K.isMatrix3&&!ArrayBuffer.isView(K)&&(F+=nt.storage/Float32Array.BYTES_PER_ELEMENT)}}else T(N,w.__data,0);o.bufferSubData(o.UNIFORM_BUFFER,b,w.__data)}}function T(w,U,D){typeof w=="number"||typeof w=="boolean"?U[0]=w:w.isMatrix3?(U[0]=w.elements[0],U[1]=w.elements[1],U[2]=w.elements[2],U[3]=0,U[4]=w.elements[3],U[5]=w.elements[4],U[6]=w.elements[5],U[7]=0,U[8]=w.elements[6],U[9]=w.elements[7],U[10]=w.elements[8],U[11]=0):ArrayBuffer.isView(w)?U.set(new w.constructor(w.buffer,w.byteOffset,U.length)):w.toArray(U,D)}function C(w,U,D,L){const b=w.value,N=U+"_"+D;if(L[N]===void 0)return typeof b=="number"||typeof b=="boolean"?L[N]=b:ArrayBuffer.isView(b)?L[N]=b.slice():L[N]=b.clone(),!0;{const F=L[N];if(typeof b=="number"||typeof b=="boolean"){if(F!==b)return L[N]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(F.equals(b)===!1)return F.copy(b),!0}}return!1}function y(w){const U=w.uniforms;let D=0;const L=16;for(let N=0,F=U.length;N<F;N++){const V=Array.isArray(U[N])?U[N]:[U[N]];for(let K=0,nt=V.length;K<nt;K++){const k=V[K],Q=Array.isArray(k.value)?k.value:[k.value];for(let W=0,X=Q.length;W<X;W++){const lt=Q[W],et=S(lt),dt=D%L,pt=dt%et.boundary,kt=dt+pt;D+=pt,kt!==0&&L-kt<et.storage&&(D+=L-kt),k.__data=new Float32Array(et.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=D,D+=et.storage}}}const b=D%L;return b>0&&(D+=L-b),w.__size=D,w.__cache={},this}function S(w){const U={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(U.boundary=4,U.storage=4):w.isVector2?(U.boundary=8,U.storage=8):w.isVector3||w.isColor?(U.boundary=16,U.storage=12):w.isVector4?(U.boundary=16,U.storage=16):w.isMatrix3?(U.boundary=48,U.storage=48):w.isMatrix4?(U.boundary=64,U.storage=64):w.isTexture?Te("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(w)?(U.boundary=16,U.storage=w.byteLength):Te("WebGLRenderer: Unsupported uniform value type.",w),U}function P(w){const U=w.target;U.removeEventListener("dispose",P);const D=h.indexOf(U.__bindingPointIndex);h.splice(D,1),o.deleteBuffer(l[U.id]),delete l[U.id],delete c[U.id]}function B(){for(const w in l)o.deleteBuffer(l[w]);h=[],l={},c={}}return{bind:g,update:p,dispose:B}}const zR=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let ds=null;function IR(){return ds===null&&(ds=new Ab(zR,16,16,fo,pa),ds.name="DFG_LUT",ds.minFilter=hi,ds.magFilter=hi,ds.wrapS=qs,ds.wrapT=qs,ds.generateMipmaps=!1,ds.needsUpdate=!0),ds}class BR{constructor(e={}){const{canvas:i=HE(),context:s=null,depth:l=!0,stencil:c=!1,alpha:h=!1,antialias:d=!1,premultipliedAlpha:g=!0,preserveDrawingBuffer:p=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:_=!1,outputBufferType:M=Fa}=e;this.isWebGLRenderer=!0;let T;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");T=s.getContextAttributes().alpha}else T=h;const C=M,y=new Set([Bm,Im,zm]),S=new Set([Fa,Ss,Tu,Au,Om,Pm]),P=new Uint32Array(4),B=new Int32Array(4),w=new it;let U=null,D=null;const L=[],b=[];let N=null;this.domElement=i,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=xs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const F=this;let V=!1,K=null,nt=null,k=null,Q=null;this._outputColorSpace=Ia;let W=0,X=0,lt=null,et=-1,dt=null;const pt=new ni,kt=new ni;let Zt=null;const I=new jt(0);let mt=0,Dt=i.width,Z=i.height,ct=1,Rt=null,Ct=null;const gt=new ni(0,0,Dt,Z),Nt=new ni(0,0,Dt,Z);let dn=!1;const Se=new bS;let Le=!1,ke=!1;const fe=new ii,me=new it,en=new ni,Yn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ln=!1;function un(){return lt===null?ct:1}let Y=s;function vn(A,H){return i.getContext(A,H)}let He,O,E,tt,rt,_t,wt,zt,vt,Et,Ot,ee,Ht,Ft,Kt,ge,Ae,q,Lt,St,Pt,qt,At;try{const A={alpha:!0,depth:l,stencil:c,antialias:d,premultipliedAlpha:g,preserveDrawingBuffer:p,powerPreference:v,failIfMajorPerformanceCaveat:m};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${Nm}`),i.addEventListener("webglcontextlost",ze,!1),i.addEventListener("webglcontextrestored",Re,!1),i.addEventListener("webglcontextcreationerror",Oi,!1),Y===null){const H="webgl2";if(Y=vn(H,A),Y===null)throw vn(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}oe()}catch(A){throw i.removeEventListener("webglcontextlost",ze,!1),i.removeEventListener("webglcontextrestored",Re,!1),i.removeEventListener("webglcontextcreationerror",Oi,!1),_n("WebGLRenderer: "+A.message),A}function oe(){He=new IA(Y),He.init(),Pt=new CR(Y,He),O=new RA(Y,He,e,Pt),E=new AR(Y,He),O.reversedDepthBuffer&&_&&E.buffers.depth.setReversed(!0),nt=Y.createFramebuffer(),k=Y.createFramebuffer(),Q=Y.createFramebuffer(),tt=new HA(Y),rt=new hR,_t=new RR(Y,He,E,rt,O,Pt,tt),wt=new zA(F),zt=new Vb(Y),qt=new TA(Y,zt),vt=new BA(Y,zt,tt,qt),Et=new VA(Y,vt,zt,qt,tt),q=new GA(Y,O,_t),Kt=new CA(rt),Ot=new fR(F,wt,He,O,qt,Kt),ee=new OR(F,rt),Ht=new pR,Ft=new SR(He),Ae=new bA(F,wt,E,Et,T,g),ge=new TR(F,Et,O),At=new PR(Y,tt,O,E),Lt=new AA(Y,He,tt),St=new FA(Y,He,tt),tt.programs=Ot.programs,F.capabilities=O,F.extensions=He,F.properties=rt,F.renderLists=Ht,F.shadowMap=ge,F.state=E,F.info=tt}C!==Fa&&(N=new kA(C,i.width,i.height,d,l,c));const Wt=new NR(F,Y);this.xr=Wt,this.getContext=function(){return Y},this.getContextAttributes=function(){return Y.getContextAttributes()},this.forceContextLoss=function(){const A=He.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=He.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return ct},this.setPixelRatio=function(A){A!==void 0&&(ct=A,this.setSize(Dt,Z,!1))},this.getSize=function(A){return A.set(Dt,Z)},this.setSize=function(A,H,ft=!0){if(Wt.isPresenting){Te("WebGLRenderer: Can't change size while VR device is presenting.");return}Dt=A,Z=H,i.width=Math.floor(A*ct),i.height=Math.floor(H*ct),ft===!0&&(i.style.width=A+"px",i.style.height=H+"px"),N!==null&&N.setSize(i.width,i.height),this.setViewport(0,0,A,H)},this.getDrawingBufferSize=function(A){return A.set(Dt*ct,Z*ct).floor()},this.setDrawingBufferSize=function(A,H,ft){Dt=A,Z=H,ct=ft,i.width=Math.floor(A*ft),i.height=Math.floor(H*ft),this.setViewport(0,0,A,H)},this.setEffects=function(A){if(C===Fa){_n("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let H=0;H<A.length;H++)if(A[H].isOutputPass===!0){Te("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(pt)},this.getViewport=function(A){return A.copy(gt)},this.setViewport=function(A,H,ft,ot){A.isVector4?gt.set(A.x,A.y,A.z,A.w):gt.set(A,H,ft,ot),E.viewport(pt.copy(gt).multiplyScalar(ct).round())},this.getScissor=function(A){return A.copy(Nt)},this.setScissor=function(A,H,ft,ot){A.isVector4?Nt.set(A.x,A.y,A.z,A.w):Nt.set(A,H,ft,ot),E.scissor(kt.copy(Nt).multiplyScalar(ct).round())},this.getScissorTest=function(){return dn},this.setScissorTest=function(A){E.setScissorTest(dn=A)},this.setOpaqueSort=function(A){Rt=A},this.setTransparentSort=function(A){Ct=A},this.getClearColor=function(A){return A.copy(Ae.getClearColor())},this.setClearColor=function(){Ae.setClearColor(...arguments)},this.getClearAlpha=function(){return Ae.getClearAlpha()},this.setClearAlpha=function(){Ae.setClearAlpha(...arguments)},this.clear=function(A=!0,H=!0,ft=!0){let ot=0;if(A){let at=!1;if(lt!==null){const Xt=lt.texture.format;at=y.has(Xt)}if(at){const Xt=lt.texture.type,Qt=S.has(Xt),It=Ae.getClearColor(),te=Ae.getClearAlpha(),ne=It.r,Me=It.g,xe=It.b;Qt?(P[0]=ne,P[1]=Me,P[2]=xe,P[3]=te,Y.clearBufferuiv(Y.COLOR,0,P)):(B[0]=ne,B[1]=Me,B[2]=xe,B[3]=te,Y.clearBufferiv(Y.COLOR,0,B))}else ot|=Y.COLOR_BUFFER_BIT}H&&(ot|=Y.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ft&&(ot|=Y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ot!==0&&Y.clear(ot)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),K=A},this.dispose=function(){i.removeEventListener("webglcontextlost",ze,!1),i.removeEventListener("webglcontextrestored",Re,!1),i.removeEventListener("webglcontextcreationerror",Oi,!1),Ae.dispose(),Ht.dispose(),Ft.dispose(),rt.dispose(),wt.dispose(),Et.dispose(),qt.dispose(),At.dispose(),Ot.dispose(),Wt.dispose(),Wt.removeEventListener("sessionstart",Es),Wt.removeEventListener("sessionend",ai),ga.stop()};function ze(A){A.preventDefault(),ix("WebGLRenderer: Context Lost."),V=!0}function Re(){ix("WebGLRenderer: Context Restored."),V=!1;const A=tt.autoReset,H=ge.enabled,ft=ge.autoUpdate,ot=ge.needsUpdate,at=ge.type;oe(),tt.autoReset=A,ge.enabled=H,ge.autoUpdate=ft,ge.needsUpdate=ot,ge.type=at}function Oi(A){_n("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Xi(A){const H=A.target;H.removeEventListener("dispose",Xi),Ml(H)}function Ml(A){Ja(A),rt.remove(A)}function Ja(A){const H=rt.get(A).programs;H!==void 0&&(H.forEach(function(ft){Ot.releaseProgram(ft)}),A.isShaderMaterial&&Ot.releaseShaderCache(A))}this.renderBufferDirect=function(A,H,ft,ot,at,Xt){H===null&&(H=Yn);const Qt=at.isMesh&&at.matrixWorld.determinantAffine()<0,It=Js(A,H,ft,ot,at);E.setMaterial(ot,Qt);let te=ft.index,ne=1;if(ot.wireframe===!0){if(te=vt.getWireframeAttribute(ft),te===void 0)return;ne=2}const Me=ft.drawRange,xe=ft.attributes.position;let Jt=Me.start*ne,We=(Me.start+Me.count)*ne;Xt!==null&&(Jt=Math.max(Jt,Xt.start*ne),We=Math.min(We,(Xt.start+Xt.count)*ne)),te!==null?(Jt=Math.max(Jt,0),We=Math.min(We,te.count)):xe!=null&&(Jt=Math.max(Jt,0),We=Math.min(We,xe.count));const ve=We-Jt;if(ve<0||ve===1/0)return;qt.setup(at,ot,It,ft,te);let qe,je=Lt;if(te!==null&&(qe=zt.get(te),je=St,je.setIndex(qe)),at.isMesh)ot.wireframe===!0?(E.setLineWidth(ot.wireframeLinewidth*un()),je.setMode(Y.LINES)):je.setMode(Y.TRIANGLES);else if(at.isLine){let Zn=ot.linewidth;Zn===void 0&&(Zn=1),E.setLineWidth(Zn*un()),at.isLineSegments?je.setMode(Y.LINES):at.isLineLoop?je.setMode(Y.LINE_LOOP):je.setMode(Y.LINE_STRIP)}else at.isPoints?je.setMode(Y.POINTS):at.isSprite&&je.setMode(Y.TRIANGLES);if(at.isBatchedMesh)if(He.get("WEBGL_multi_draw"))je.renderMultiDraw(at._multiDrawStarts,at._multiDrawCounts,at._multiDrawCount);else{const Zn=at._multiDrawStarts,Bt=at._multiDrawCounts,En=at._multiDrawCount,Ie=te?zt.get(te).bytesPerElement:1,Qn=rt.get(ot).currentProgram.getUniforms();for(let si=0;si<En;si++)Qn.setValue(Y,"_gl_DrawID",si),je.render(Zn[si]/Ie,Bt[si])}else if(at.isInstancedMesh)je.renderInstances(Jt,ve,at.count);else if(ft.isInstancedBufferGeometry){const Zn=ft._maxInstanceCount!==void 0?ft._maxInstanceCount:1/0,Bt=Math.min(ft.instanceCount,Zn);je.renderInstances(Jt,ve,Bt)}else je.render(Jt,ve)};function ys(A,H,ft,ot){K!==null&&A.isNodeMaterial&&K.setObject(ot,A),Le===!0&&Kt.setState(A,ft,!1),A.transparent===!0&&A.side===Ws&&A.forceSinglePass===!1?(A.side=da,A.needsUpdate=!0,bs(A,H,ot),A.side=uo,A.needsUpdate=!0,bs(A,H,ot),A.side=Ws):bs(A,H,ot)}this.compile=function(A,H,ft=null){ft===null&&(ft=A),K!==null&&K.renderStart(A,H,ft),D=Ft.get(ft),D.init(H),b.push(D),ft.traverseVisible(function(at){at.isLight&&at.layers.test(H.layers)&&(D.pushLight(at),at.castShadow&&D.pushShadow(at))}),A!==ft&&A.traverseVisible(function(at){at.isLight&&at.layers.test(H.layers)&&(D.pushLight(at),at.castShadow&&D.pushShadow(at))}),D.setupLights(),K!==null&&K.updateLights(D.state.lightsArray),ke=this.localClippingEnabled,Le=Kt.init(this.clippingPlanes,ke),Le===!0&&Kt.setGlobalState(this.clippingPlanes,H),K!==null&&ge.render(D.state.shadowsArray,ft,H);const ot=new Set;return A.traverse(function(at){if(!(at.isMesh||at.isPoints||at.isLine||at.isSprite))return;const Xt=at.material;if(Xt)if(Array.isArray(Xt))for(let Qt=0;Qt<Xt.length;Qt++){const It=Xt[Qt];ys(It,ft,H,at),ot.add(It)}else ys(Xt,ft,H,at),ot.add(Xt)}),D=b.pop(),K!==null&&K.renderEnd(),ot},this.compileAsync=function(A,H,ft=null){const ot=this.compile(A,H,ft);return new Promise(at=>{function Xt(){if(ot.forEach(function(Qt){const te=rt.get(Qt).currentProgram;(te===void 0||te.isReady())&&ot.delete(Qt)}),ot.size===0){at(A);return}setTimeout(Xt,10)}He.get("KHR_parallel_shader_compile")!==null?Xt():setTimeout(Xt,10)})};let ki=null;function ma(A){ki&&ki(A)}function Es(){ga.stop()}function ai(){ga.start()}const ga=new wS;ga.setAnimationLoop(ma),typeof self<"u"&&ga.setContext(self),this.setAnimationLoop=function(A){ki=A,Wt.setAnimationLoop(A),A===null?ga.stop():ga.start()},Wt.addEventListener("sessionstart",Es),Wt.addEventListener("sessionend",ai),this.render=function(A,H){if(H!==void 0&&H.isCamera!==!0){_n("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(V===!0)return;K!==null&&K.renderStart(A,H);const ft=Wt.enabled===!0&&Wt.isPresenting===!0,ot=N!==null&&(lt===null||ft)&&N.begin(F,lt);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),Wt.enabled===!0&&Wt.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(Wt.cameraAutoUpdate===!0&&Wt.updateCamera(H),H=Wt.getCamera()),A.isScene===!0&&A.onBeforeRender(F,A,H,lt),D=Ft.get(A,b.length),D.init(H),D.state.textureUnits=_t.getTextureUnits(),b.push(D),fe.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),Se.setFromProjectionMatrix(fe,_s,H.reversedDepth),ke=this.localClippingEnabled,Le=Kt.init(this.clippingPlanes,ke),U=Ht.get(A,L.length),U.init(),L.push(U),Wt.enabled===!0&&Wt.isPresenting===!0){const Qt=F.xr.getDepthSensingMesh();Qt!==null&&Ks(Qt,H,-1/0,F.sortObjects)}Ks(A,H,0,F.sortObjects),U.finish(),K!==null&&K.updateLights(D.state.lightsArray),F.sortObjects===!0&&U.sort(Rt,Ct),ln=Wt.enabled===!1||Wt.isPresenting===!1||Wt.hasDepthSensing()===!1,ln&&Ae.addToRenderList(U,A),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),Le===!0&&Kt.beginShadows();const at=D.state.shadowsArray;if(ge.render(at,A,H),Le===!0&&Kt.endShadows(),(ot&&N.hasRenderPass())===!1){const Qt=U.opaque,It=U.transmissive;if(D.setupLights(),H.isArrayCamera){const te=H.cameras;if(It.length>0)for(let ne=0,Me=te.length;ne<Me;ne++){const xe=te[ne];ja(Qt,It,A,xe)}ln&&Ae.render(A);for(let ne=0,Me=te.length;ne<Me;ne++){const xe=te[ne];Nr(U,A,xe,xe.viewport)}}else It.length>0&&ja(Qt,It,A,H),ln&&Ae.render(A),Nr(U,A,H)}lt!==null&&X===0&&(_t.updateMultisampleRenderTarget(lt),_t.updateRenderTargetMipmap(lt)),ot&&N.end(F),A.isScene===!0&&A.onAfterRender(F,A,H),qt.resetDefaultState(),et=-1,dt=null,b.pop(),b.length>0?(D=b[b.length-1],_t.setTextureUnits(D.state.textureUnits),Le===!0&&Kt.setGlobalState(F.clippingPlanes,D.state.camera)):D=null,L.pop(),L.length>0?U=L[L.length-1]:U=null,K!==null&&K.renderEnd()};function Ks(A,H,ft,ot){if(A.visible===!1)return;if(A.layers.test(H.layers)){if(A.isGroup)ft=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(H);else if(A.isLightProbeGrid)D.pushLightProbeGrid(A);else if(A.isLight)D.pushLight(A),A.castShadow&&D.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||A.intersectsFrustum(Se)){ot&&en.setFromMatrixPosition(A.matrixWorld).applyMatrix4(fe);const Qt=Et.update(A),It=A.material;It.visible&&U.push(A,Qt,It,ft,en.z,null,H)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||A.intersectsFrustum(Se))){const Qt=Et.update(A),It=A.material;if(ot&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),en.copy(A.boundingSphere.center)):(Qt.boundingSphere===null&&Qt.computeBoundingSphere(),en.copy(Qt.boundingSphere.center)),en.applyMatrix4(A.matrixWorld).applyMatrix4(fe)),Array.isArray(It)){const te=Qt.groups;for(let ne=0,Me=te.length;ne<Me;ne++){const xe=te[ne],Jt=It[xe.materialIndex];Jt&&Jt.visible&&U.push(A,Qt,Jt,ft,en.z,xe,H)}}else It.visible&&U.push(A,Qt,It,ft,en.z,null,H)}}const Xt=A.children;for(let Qt=0,It=Xt.length;Qt<It;Qt++)Ks(Xt[Qt],H,ft,ot)}function Nr(A,H,ft,ot){const{opaque:at,transmissive:Xt,transparent:Qt}=A;D.setupLightsView(ft),Le===!0&&Kt.setGlobalState(F.clippingPlanes,ft),ot&&E.viewport(pt.copy(ot)),at.length>0&&yi(at,H,ft),Xt.length>0&&yi(Xt,H,ft),Qt.length>0&&yi(Qt,H,ft),E.buffers.depth.setTest(!0),E.buffers.depth.setMask(!0),E.buffers.color.setMask(!0),E.setPolygonOffset(!1)}function ja(A,H,ft,ot){if((ft.isScene===!0?ft.overrideMaterial:null)!==null)return;if(D.state.transmissionRenderTarget[ot.id]===void 0){const Jt=He.has("EXT_color_buffer_half_float")||He.has("EXT_color_buffer_float");D.state.transmissionRenderTarget[ot.id]=new na(1,1,{generateMipmaps:!0,type:Jt?pa:Fa,minFilter:ro,samples:Math.max(4,O.samples),stencilBuffer:c,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:hn.workingColorSpace})}const Xt=D.state.transmissionRenderTarget[ot.id],Qt=ot.viewport||pt;Xt.setSize(Qt.z*F.transmissionResolutionScale,Qt.w*F.transmissionResolutionScale);const It=F.getRenderTarget(),te=F.getActiveCubeFace(),ne=F.getActiveMipmapLevel();F.setRenderTarget(Xt),F.getClearColor(I),mt=F.getClearAlpha(),mt<1&&F.setClearColor(16777215,.5),F.clear(),ln&&Ae.render(ft);const Me=F.toneMapping;F.toneMapping=xs;const xe=ot.viewport;if(ot.viewport!==void 0&&(ot.viewport=void 0),D.setupLightsView(ot),Le===!0&&Kt.setGlobalState(F.clippingPlanes,ot),yi(A,ft,ot),_t.updateMultisampleRenderTarget(Xt),_t.updateRenderTargetMipmap(Xt),He.has("WEBGL_multisampled_render_to_texture")===!1){let Jt=!1;for(let We=0,ve=H.length;We<ve;We++){const qe=H[We],{object:je,geometry:Zn,material:Bt,group:En}=qe;if(Bt.side===Ws&&je.layers.test(ot.layers)){const Ie=Bt.side;Bt.side=da,Bt.needsUpdate=!0,Lr(je,ft,ot,Zn,Bt,En),Bt.side=Ie,Bt.needsUpdate=!0,Jt=!0}}Jt===!0&&(_t.updateMultisampleRenderTarget(Xt),_t.updateRenderTargetMipmap(Xt))}F.setRenderTarget(It,te,ne),F.setClearColor(I,mt),xe!==void 0&&(ot.viewport=xe),F.toneMapping=Me}function yi(A,H,ft){const ot=H.isScene===!0?H.overrideMaterial:null;for(let at=0,Xt=A.length;at<Xt;at++){const Qt=A[at],{object:It,geometry:te,group:ne}=Qt;let Me=Qt.material;Me.allowOverride===!0&&ot!==null&&(Me=ot),It.layers.test(ft.layers)&&Lr(It,H,ft,te,Me,ne)}}function Lr(A,H,ft,ot,at,Xt){K!==null&&at.isNodeMaterial&&K.setObject(A,at),A.onBeforeRender(F,H,ft,ot,at,Xt),A.modelViewMatrix.multiplyMatrices(ft.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),at.onBeforeRender(F,H,ft,ot,A,Xt),at.transparent===!0&&at.side===Ws&&at.forceSinglePass===!1?(at.side=da,at.needsUpdate=!0,F.renderBufferDirect(ft,H,ot,at,A,Xt),at.side=uo,at.needsUpdate=!0,F.renderBufferDirect(ft,H,ot,at,A,Xt),at.side=Ws):F.renderBufferDirect(ft,H,ot,at,A,Xt),A.onAfterRender(F,H,ft,ot,at,Xt)}function bs(A,H,ft){H.isScene!==!0&&(H=Yn);const ot=rt.get(A),at=D.state.lights,Xt=D.state.shadowsArray,Qt=at.state.version,It=Ot.getParameters(A,at.state,Xt,H,ft,D.state.lightProbeGridArray),te=Ot.getProgramCacheKey(It);let ne=ot.programs;ot.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?H.environment:null,ot.fog=H.fog;const Me=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;ot.envMap=wt.get(A.envMap||ot.environment,Me),ot.envMapRotation=ot.environment!==null&&A.envMap===null?H.environmentRotation:A.envMapRotation,ne===void 0&&(A.addEventListener("dispose",Xi),ne=new Map,ot.programs=ne);let xe=ne.get(te);if(xe!==void 0){if(ot.currentProgram===xe&&ot.lightsStateVersion===Qt)return Or(A,It),xe}else It.uniforms=Ot.getUniforms(A),K!==null&&A.isNodeMaterial&&K.build(A,ft,It),A.onBeforeCompile(It,F),xe=Ot.acquireProgram(It,te),ne.set(te,xe),ot.uniforms=It.uniforms;const Jt=ot.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Jt.clippingPlanes=Kt.uniform),Or(A,It),ot.needsLights=aa(A),ot.lightsStateVersion=Qt,ot.needsLights&&(Jt.ambientLightColor.value=at.state.ambient,Jt.lightProbe.value=at.state.probe,Jt.sunLights.value=at.state.sun,Jt.sunLightShadows.value=at.state.sunShadow,Jt.directionalLights.value=at.state.directional,Jt.directionalLightShadows.value=at.state.directionalShadow,Jt.spotLights.value=at.state.spot,Jt.spotLightShadows.value=at.state.spotShadow,Jt.rectAreaLights.value=at.state.rectArea,Jt.ltc_1.value=at.state.rectAreaLTC1,Jt.ltc_2.value=at.state.rectAreaLTC2,Jt.pointLights.value=at.state.point,Jt.pointLightShadows.value=at.state.pointShadow,Jt.hemisphereLights.value=at.state.hemi,Jt.sunShadowMatrix.value=at.state.sunShadowMatrix,Jt.sunShadowCascade.value=at.state.sunShadowCascade,Jt.directionalShadowMatrix.value=at.state.directionalShadowMatrix,Jt.spotLightMatrix.value=at.state.spotLightMatrix,Jt.spotLightMap.value=at.state.spotLightMap,Jt.pointShadowMatrix.value=at.state.pointShadowMatrix),ot.lightProbeGrid=D.state.lightProbeGridArray.length>0,ot.currentProgram=xe,ot.uniformsList=null,xe}function Qs(A){if(A.uniformsList===null){const H=A.currentProgram.getUniforms();A.uniformsList=wf.seqWithValue(H.seq,A.uniforms)}return A.uniformsList}function Or(A,H){const ft=rt.get(A);ft.outputColorSpace=H.outputColorSpace,ft.batching=H.batching,ft.batchingColor=H.batchingColor,ft.instancing=H.instancing,ft.instancingColor=H.instancingColor,ft.instancingMorph=H.instancingMorph,ft.skinning=H.skinning,ft.morphTargets=H.morphTargets,ft.morphNormals=H.morphNormals,ft.morphColors=H.morphColors,ft.morphTargetsCount=H.morphTargetsCount,ft.numClippingPlanes=H.numClippingPlanes,ft.numIntersection=H.numClipIntersection,ft.vertexAlphas=H.vertexAlphas,ft.vertexTangents=H.vertexTangents,ft.toneMapping=H.toneMapping}function Ts(A,H){if(A.length===0)return null;if(A.length===1)return A[0].texture!==null?A[0]:null;w.setFromMatrixPosition(H.matrixWorld);for(let ft=0,ot=A.length;ft<ot;ft++){const at=A[ft];if(at.texture!==null&&at.boundingBox.containsPoint(w))return at}return null}function Js(A,H,ft,ot,at){H.isScene!==!0&&(H=Yn),_t.resetTextureUnits();const Xt=H.fog,Qt=ot.isMeshStandardMaterial||ot.isMeshLambertMaterial||ot.isMeshPhongMaterial?H.environment:null,It=lt===null?F.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:hn.workingColorSpace,te=ot.isMeshStandardMaterial||ot.isMeshLambertMaterial&&!ot.envMap||ot.isMeshPhongMaterial&&!ot.envMap,ne=wt.get(ot.envMap||Qt,te),Me=ot.vertexColors===!0&&!!ft.attributes.color&&ft.attributes.color.itemSize===4,xe=!!ft.attributes.tangent&&(!!ot.normalMap||ot.anisotropy>0),Jt=!!ft.morphAttributes.position,We=!!ft.morphAttributes.normal,ve=!!ft.morphAttributes.color;let qe=xs;ot.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(qe=F.toneMapping);const je=ft.morphAttributes.position||ft.morphAttributes.normal||ft.morphAttributes.color,Zn=je!==void 0?je.length:0,Bt=rt.get(ot),En=D.state.lights;if(Le===!0&&(ke===!0||A!==dt)){const Ye=A===dt&&ot.id===et;Kt.setState(ot,A,Ye)}let Ie=!1;ot.version===Bt.__version?(Bt.needsLights&&Bt.lightsStateVersion!==En.state.version||Bt.outputColorSpace!==It||at.isBatchedMesh&&Bt.batching===!1||!at.isBatchedMesh&&Bt.batching===!0||at.isBatchedMesh&&Bt.batchingColor===!0&&at._colorsTexture===null||at.isBatchedMesh&&Bt.batchingColor===!1&&at._colorsTexture!==null||at.isInstancedMesh&&Bt.instancing===!1||!at.isInstancedMesh&&Bt.instancing===!0||at.isSkinnedMesh&&Bt.skinning===!1||!at.isSkinnedMesh&&Bt.skinning===!0||at.isInstancedMesh&&Bt.instancingColor===!0&&at.instanceColor===null||at.isInstancedMesh&&Bt.instancingColor===!1&&at.instanceColor!==null||at.isInstancedMesh&&Bt.instancingMorph===!0&&at.morphTexture===null||at.isInstancedMesh&&Bt.instancingMorph===!1&&at.morphTexture!==null||Bt.envMap!==ne||ot.fog===!0&&Bt.fog!==Xt||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==Kt.numPlanes||Bt.numIntersection!==Kt.numIntersection)||Bt.vertexAlphas!==Me||Bt.vertexTangents!==xe||Bt.morphTargets!==Jt||Bt.morphNormals!==We||Bt.morphColors!==ve||Bt.toneMapping!==qe||Bt.morphTargetsCount!==Zn||!!Bt.lightProbeGrid!=D.state.lightProbeGridArray.length>0)&&(Ie=!0):(Ie=!0,Bt.__version=ot.version);let Qn=Bt.currentProgram;Ie===!0&&(Qn=bs(ot,H,at),K&&ot.isNodeMaterial&&K.onUpdateProgram(ot,Qn,Bt));let si=!1,Pi=!1,Oe=!1;const cn=Qn.getUniforms(),bn=Bt.uniforms;if(E.useProgram(Qn.program)&&(si=!0,Pi=!0,Oe=!0),ot.id!==et&&(et=ot.id,Pi=!0),Bt.needsLights){const Ye=Ts(D.state.lightProbeGridArray,at);Bt.lightProbeGrid!==Ye&&(Bt.lightProbeGrid=Ye,Pi=!0)}if(si||dt!==A){E.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),cn.setValue(Y,"projectionMatrix",A.projectionMatrix),cn.setValue(Y,"viewMatrix",A.matrixWorldInverse);const Gn=cn.map.cameraPosition;Gn!==void 0&&Gn.setValue(Y,me.setFromMatrixPosition(A.matrixWorld)),O.logarithmicDepthBuffer&&cn.setValue(Y,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(ot.isMeshPhongMaterial||ot.isMeshToonMaterial||ot.isMeshLambertMaterial||ot.isMeshBasicMaterial||ot.isMeshStandardMaterial||ot.isShaderMaterial)&&cn.setValue(Y,"isOrthographic",A.isOrthographicCamera===!0),dt!==A&&(dt=A,Pi=!0,Oe=!0)}if(Bt.needsLights&&(En.state.sunShadowMap.length>0&&cn.setValue(Y,"sunShadowMap",En.state.sunShadowMap,_t),En.state.directionalShadowMap.length>0&&cn.setValue(Y,"directionalShadowMap",En.state.directionalShadowMap,_t),En.state.spotShadowMap.length>0&&cn.setValue(Y,"spotShadowMap",En.state.spotShadowMap,_t),En.state.pointShadowMap.length>0&&cn.setValue(Y,"pointShadowMap",En.state.pointShadowMap,_t)),at.isSkinnedMesh){cn.setOptional(Y,at,"bindMatrix"),cn.setOptional(Y,at,"bindMatrixInverse");const Ye=at.skeleton;Ye&&(Ye.boneTexture===null&&Ye.computeBoneTexture(),cn.setValue(Y,"boneTexture",Ye.boneTexture,_t))}at.isBatchedMesh&&(cn.setOptional(Y,at,"batchingTexture"),cn.setValue(Y,"batchingTexture",at._matricesTexture,_t),cn.setOptional(Y,at,"batchingIdTexture"),cn.setValue(Y,"batchingIdTexture",at._indirectTexture,_t),cn.setOptional(Y,at,"batchingColorTexture"),at._colorsTexture!==null&&cn.setValue(Y,"batchingColorTexture",at._colorsTexture,_t));const bi=ft.morphAttributes;if((bi.position!==void 0||bi.normal!==void 0||bi.color!==void 0)&&q.update(at,ft,Qn),(Pi||Bt.receiveShadow!==at.receiveShadow)&&(Bt.receiveShadow=at.receiveShadow,cn.setValue(Y,"receiveShadow",at.receiveShadow)),(ot.isMeshStandardMaterial||ot.isMeshLambertMaterial||ot.isMeshPhongMaterial)&&ot.envMap===null&&H.environment!==null&&(bn.envMapIntensity.value=H.environmentIntensity),bn.dfgLUT!==void 0&&(bn.dfgLUT.value=IR()),Pi){if(cn.setValue(Y,"toneMappingExposure",F.toneMappingExposure),Bt.needsLights&&js(bn,Oe),Xt&&ot.fog===!0&&ee.refreshFogUniforms(bn,Xt),ee.refreshMaterialUniforms(bn,ot,ct,Z,D.state.transmissionRenderTarget[A.id]),Bt.needsLights&&Bt.lightProbeGrid){const Ye=Bt.lightProbeGrid;bn.probesSH.value=Ye.texture,bn.probesMin.value.copy(Ye.boundingBox.min),bn.probesMax.value.copy(Ye.boundingBox.max),bn.probesResolution.value.copy(Ye.resolution)}wf.upload(Y,Qs(Bt),bn,_t)}if(ot.isShaderMaterial&&ot.uniformsNeedUpdate===!0&&(wf.upload(Y,Qs(Bt),bn,_t),ot.uniformsNeedUpdate=!1),ot.isSpriteMaterial&&cn.setValue(Y,"center",at.center),cn.setValue(Y,"modelViewMatrix",at.modelViewMatrix),cn.setValue(Y,"normalMatrix",at.normalMatrix),cn.setValue(Y,"modelMatrix",at.matrixWorld),ot.uniformsGroups!==void 0){const Ye=ot.uniformsGroups;for(let Gn=0,Jn=Ye.length;Gn<Jn;Gn++){const Wi=Ye[Gn];At.update(Wi,Qn),At.bind(Wi,Qn)}}return Qn}function js(A,H){A.ambientLightColor.needsUpdate=H,A.lightProbe.needsUpdate=H,A.sunLights.needsUpdate=H,A.sunLightShadows.needsUpdate=H,A.directionalLights.needsUpdate=H,A.directionalLightShadows.needsUpdate=H,A.pointLights.needsUpdate=H,A.pointLightShadows.needsUpdate=H,A.spotLights.needsUpdate=H,A.spotLightShadows.needsUpdate=H,A.rectAreaLights.needsUpdate=H,A.hemisphereLights.needsUpdate=H}function aa(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return lt},this.setRenderTargetTextures=function(A,H,ft){const ot=rt.get(A);ot.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,ot.__autoAllocateDepthBuffer===!1&&(ot.__useRenderToTexture=!1),rt.get(A.texture).__webglTexture=H,rt.get(A.depthTexture).__webglTexture=ot.__autoAllocateDepthBuffer?void 0:ft,ot.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,H){const ft=rt.get(A);ft.__webglFramebuffer=H,ft.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(A,H=0,ft=0){lt=A,W=H,X=ft;let ot=null,at=!1,Xt=!1;if(A){const It=rt.get(A);if(It.__useDefaultFramebuffer!==void 0){E.bindFramebuffer(Y.FRAMEBUFFER,It.__webglFramebuffer),pt.copy(A.viewport),kt.copy(A.scissor),Zt=A.scissorTest,E.viewport(pt),E.scissor(kt),E.setScissorTest(Zt),et=-1;return}else if(It.__webglFramebuffer===void 0)_t.setupRenderTarget(A);else if(It.__hasExternalTextures)_t.rebindTextures(A,rt.get(A.texture).__webglTexture,rt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const Me=A.depthTexture;if(It.__boundDepthTexture!==Me){if(Me!==null&&rt.has(Me)&&(A.width!==Me.image.width||A.height!==Me.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");_t.setupDepthRenderbuffer(A)}}const te=A.texture;(te.isData3DTexture||te.isDataArrayTexture||te.isCompressedArrayTexture)&&(Xt=!0);const ne=rt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(ne[H])?ot=ne[H][ft]:ot=ne[H],at=!0):A.samples>0&&_t.useMultisampledRTT(A)===!1?ot=rt.get(A).__webglMultisampledFramebuffer:Array.isArray(ne)?ot=ne[ft]:ot=ne,pt.copy(A.viewport),kt.copy(A.scissor),Zt=A.scissorTest}else pt.copy(gt).multiplyScalar(ct).floor(),kt.copy(Nt).multiplyScalar(ct).floor(),Zt=dn;if(ft!==0&&(ot=nt),E.bindFramebuffer(Y.FRAMEBUFFER,ot)&&E.drawBuffers(A,ot),E.viewport(pt),E.scissor(kt),E.setScissorTest(Zt),at){const It=rt.get(A.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_CUBE_MAP_POSITIVE_X+H,It.__webglTexture,ft)}else if(Xt){const It=H;for(let te=0;te<A.textures.length;te++){const ne=rt.get(A.textures[te]);Y.framebufferTextureLayer(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0+te,ne.__webglTexture,ft,It)}}else if(A!==null&&ft!==0){const It=rt.get(A.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,It.__webglTexture,ft)}et=-1};function Ei(A){const H=rt.get(A);return(H.__readFormat!==A.format||H.__readType!==A.type)&&(H.__readFormat=A.format,H.__readType=A.type,H.__formatReadable=O.textureFormatReadable(A.format),H.__typeReadable=O.textureTypeReadable(A.type)),H}this.readRenderTargetPixels=function(A,H,ft,ot,at,Xt,Qt,It=0){if(!(A&&A.isWebGLRenderTarget)){_n("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let te=rt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Qt!==void 0&&(te=te[Qt]),te){E.bindFramebuffer(Y.FRAMEBUFFER,te);try{const ne=A.textures[It],Me=ne.format,xe=ne.type;A.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+It);const Jt=Ei(ne);if(Jt.__formatReadable===!1){_n("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Jt.__typeReadable===!1){_n("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=A.width-ot&&ft>=0&&ft<=A.height-at&&Y.readPixels(H,ft,ot,at,Pt.convert(Me),Pt.convert(xe),Xt)}finally{const ne=lt!==null?rt.get(lt).__webglFramebuffer:null;E.bindFramebuffer(Y.FRAMEBUFFER,ne)}}},this.readRenderTargetPixelsAsync=async function(A,H,ft,ot,at,Xt,Qt,It=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let te=rt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Qt!==void 0&&(te=te[Qt]),te)if(H>=0&&H<=A.width-ot&&ft>=0&&ft<=A.height-at){E.bindFramebuffer(Y.FRAMEBUFFER,te);const ne=A.textures[It],Me=ne.format,xe=ne.type;A.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+It);const Jt=Ei(ne);if(Jt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Jt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const We=Y.createBuffer();Y.bindBuffer(Y.PIXEL_PACK_BUFFER,We),Y.bufferData(Y.PIXEL_PACK_BUFFER,Xt.byteLength,Y.STREAM_READ),Y.readPixels(H,ft,ot,at,Pt.convert(Me),Pt.convert(xe),0),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null);const ve=lt!==null?rt.get(lt).__webglFramebuffer:null;E.bindFramebuffer(Y.FRAMEBUFFER,ve);const qe=Y.fenceSync(Y.SYNC_GPU_COMMANDS_COMPLETE,0);return Y.flush(),await GE(Y,qe,4),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,We),Y.getBufferSubData(Y.PIXEL_PACK_BUFFER,0,Xt),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null),Y.deleteBuffer(We),Y.deleteSync(qe),Xt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,H=null,ft=0){const ot=Math.pow(2,-ft),at=Math.floor(A.image.width*ot),Xt=Math.floor(A.image.height*ot),Qt=H!==null?H.x:0,It=H!==null?H.y:0;_t.setTexture2D(A,0),Y.copyTexSubImage2D(Y.TEXTURE_2D,ft,0,0,Qt,It,at,Xt),E.unbindTexture()},this.copyTextureToTexture=function(A,H,ft=null,ot=null,at=0,Xt=0){let Qt,It,te,ne,Me,xe,Jt,We,ve;const qe=A.isCompressedTexture?A.mipmaps[Xt]:A.image;if(ft!==null)Qt=ft.max.x-ft.min.x,It=ft.max.y-ft.min.y,te=ft.isBox3?ft.max.z-ft.min.z:1,ne=ft.min.x,Me=ft.min.y,xe=ft.isBox3?ft.min.z:0;else{const bn=Math.pow(2,-at);Qt=Math.floor(qe.width*bn),It=Math.floor(qe.height*bn),A.isDataArrayTexture?te=qe.depth:A.isData3DTexture?te=Math.floor(qe.depth*bn):te=1,ne=0,Me=0,xe=0}ot!==null?(Jt=ot.x,We=ot.y,ve=ot.z):(Jt=0,We=0,ve=0);const je=Pt.convert(H.format),Zn=Pt.convert(H.type);let Bt;H.isData3DTexture?(_t.setTexture3D(H,0),Bt=Y.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(_t.setTexture2DArray(H,0),Bt=Y.TEXTURE_2D_ARRAY):(_t.setTexture2D(H,0),Bt=Y.TEXTURE_2D),E.activeTexture(Y.TEXTURE0),E.pixelStorei(Y.UNPACK_FLIP_Y_WEBGL,H.flipY),E.pixelStorei(Y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),E.pixelStorei(Y.UNPACK_ALIGNMENT,H.unpackAlignment);const En=E.getParameter(Y.UNPACK_ROW_LENGTH),Ie=E.getParameter(Y.UNPACK_IMAGE_HEIGHT),Qn=E.getParameter(Y.UNPACK_SKIP_PIXELS),si=E.getParameter(Y.UNPACK_SKIP_ROWS),Pi=E.getParameter(Y.UNPACK_SKIP_IMAGES);E.pixelStorei(Y.UNPACK_ROW_LENGTH,qe.width),E.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,qe.height),E.pixelStorei(Y.UNPACK_SKIP_PIXELS,ne),E.pixelStorei(Y.UNPACK_SKIP_ROWS,Me),E.pixelStorei(Y.UNPACK_SKIP_IMAGES,xe);const Oe=A.isDataArrayTexture||A.isData3DTexture,cn=H.isDataArrayTexture||H.isData3DTexture;if(A.isDepthTexture){const bn=rt.get(A),bi=rt.get(H),Ye=rt.get(bn.__renderTarget),Gn=rt.get(bi.__renderTarget);E.bindFramebuffer(Y.READ_FRAMEBUFFER,Ye.__webglFramebuffer),E.bindFramebuffer(Y.DRAW_FRAMEBUFFER,Gn.__webglFramebuffer);for(let Jn=0;Jn<te;Jn++)Oe&&(Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,rt.get(A).__webglTexture,at,xe+Jn),Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,rt.get(H).__webglTexture,Xt,ve+Jn)),Y.blitFramebuffer(ne,Me,Qt,It,Jt,We,Qt,It,Y.DEPTH_BUFFER_BIT,Y.NEAREST);E.bindFramebuffer(Y.READ_FRAMEBUFFER,null),E.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else if(at!==0||A.isRenderTargetTexture||rt.has(A)){const bn=rt.get(A),bi=rt.get(H);E.bindFramebuffer(Y.READ_FRAMEBUFFER,k),E.bindFramebuffer(Y.DRAW_FRAMEBUFFER,Q);for(let Ye=0;Ye<te;Ye++)Oe?Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,bn.__webglTexture,at,xe+Ye):Y.framebufferTexture2D(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,bn.__webglTexture,at),cn?Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,bi.__webglTexture,Xt,ve+Ye):Y.framebufferTexture2D(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,bi.__webglTexture,Xt),at!==0?Y.blitFramebuffer(ne,Me,Qt,It,Jt,We,Qt,It,Y.COLOR_BUFFER_BIT,Y.NEAREST):cn?Y.copyTexSubImage3D(Bt,Xt,Jt,We,ve+Ye,ne,Me,Qt,It):Y.copyTexSubImage2D(Bt,Xt,Jt,We,ne,Me,Qt,It);E.bindFramebuffer(Y.READ_FRAMEBUFFER,null),E.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else cn?A.isDataTexture||A.isData3DTexture?Y.texSubImage3D(Bt,Xt,Jt,We,ve,Qt,It,te,je,Zn,qe.data):H.isCompressedArrayTexture?Y.compressedTexSubImage3D(Bt,Xt,Jt,We,ve,Qt,It,te,je,qe.data):Y.texSubImage3D(Bt,Xt,Jt,We,ve,Qt,It,te,je,Zn,qe):A.isDataTexture?Y.texSubImage2D(Y.TEXTURE_2D,Xt,Jt,We,Qt,It,je,Zn,qe.data):A.isCompressedTexture?Y.compressedTexSubImage2D(Y.TEXTURE_2D,Xt,Jt,We,qe.width,qe.height,je,qe.data):Y.texSubImage2D(Y.TEXTURE_2D,Xt,Jt,We,Qt,It,je,Zn,qe);E.pixelStorei(Y.UNPACK_ROW_LENGTH,En),E.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,Ie),E.pixelStorei(Y.UNPACK_SKIP_PIXELS,Qn),E.pixelStorei(Y.UNPACK_SKIP_ROWS,si),E.pixelStorei(Y.UNPACK_SKIP_IMAGES,Pi),Xt===0&&H.generateMipmaps&&Y.generateMipmap(Bt),E.unbindTexture()},this.initRenderTarget=function(A){rt.get(A).__webglFramebuffer===void 0&&_t.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?_t.setTextureCube(A,0):A.isData3DTexture?_t.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?_t.setTexture2DArray(A,0):_t.setTexture2D(A,0),E.unbindTexture()},this.resetState=function(){W=0,X=0,lt=null,E.reset(),qt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _s}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorSpace=hn._getDrawingBufferColorSpace(e),i.unpackColorSpace=hn._getUnpackColorSpace()}}const Df={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Nu{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const FR=new Wm(-1,1,1,-1,0,1);class HR extends $n{constructor(){super(),this.setAttribute("position",new Ra([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ra([0,2,0,0,2,0],2))}}const GR=new HR;class IS{constructor(e){this._mesh=new Ms(GR,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,FR)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class VR extends Nu{constructor(e,i="tDiffuse"){super(),this.textureID=i,this.uniforms=null,this.material=null,e instanceof Gi?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ff.clone(e.uniforms),this.material=new Gi({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new IS(this.material)}render(e,i,s){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=s.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class $x extends Nu{constructor(e,i){super(),this.scene=e,this.camera=i,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,i,s){const l=e.getContext(),c=e.state;c.buffers.color.setMask(!1),c.buffers.depth.setMask(!1),c.buffers.color.setLocked(!0),c.buffers.depth.setLocked(!0);let h,d;this.inverse?(h=0,d=1):(h=1,d=0),c.buffers.stencil.setTest(!0),c.buffers.stencil.setOp(l.REPLACE,l.REPLACE,l.REPLACE),c.buffers.stencil.setFunc(l.ALWAYS,h,4294967295),c.buffers.stencil.setClear(d),c.buffers.stencil.setLocked(!0),e.setRenderTarget(s),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),c.buffers.color.setLocked(!1),c.buffers.depth.setLocked(!1),c.buffers.color.setMask(!0),c.buffers.depth.setMask(!0),c.buffers.stencil.setLocked(!1),c.buffers.stencil.setFunc(l.EQUAL,1,4294967295),c.buffers.stencil.setOp(l.KEEP,l.KEEP,l.KEEP),c.buffers.stencil.setLocked(!0)}}class XR extends Nu{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class kR{constructor(e,i){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),i===void 0){const s=e.getSize(new Pe);this._width=s.width,this._height=s.height,i=new na(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:pa}),i.texture.name="EffectComposer.rt1"}else this._width=i.width,this._height=i.height;this.renderTarget1=i,this.renderTarget2=i.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new VR(Df),this.copyPass.material.blending=vs,this.timer=new Bb}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,i){this.passes.splice(i,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const i=this.passes.indexOf(e);i!==-1&&this.passes.splice(i,1)}isLastEnabledPass(e){for(let i=e+1;i<this.passes.length;i++)if(this.passes[i].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const i=this.renderer.getRenderTarget();let s=!1;for(let l=0,c=this.passes.length;l<c;l++){const h=this.passes[l];if(h.enabled!==!1){if(h.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(l),h.render(this.renderer,this.writeBuffer,this.readBuffer,e,s),h.needsSwap){if(s){const d=this.renderer.getContext(),g=this.renderer.state.buffers.stencil;g.setFunc(d.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),g.setFunc(d.EQUAL,1,4294967295)}this.swapBuffers()}$x!==void 0&&(h instanceof $x?s=!0:h instanceof XR&&(s=!1))}}this.renderer.setRenderTarget(i)}reset(e){if(e===void 0){const i=this.renderer.getSize(new Pe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=i.width,this._height=i.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,i){this._width=e,this._height=i;const s=this._width*this._pixelRatio,l=this._height*this._pixelRatio;this.renderTarget1.setSize(s,l),this.renderTarget2.setSize(s,l);for(let c=0;c<this.passes.length;c++)this.passes[c].setSize(s,l)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class WR extends Nu{constructor(e,i,s=null,l=null,c=null){super(),this.scene=e,this.camera=i,this.overrideMaterial=s,this.clearColor=l,this.clearAlpha=c,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new jt}render(e,i,s){const l=e.autoClear;e.autoClear=!1;let c,h;this.overrideMaterial!==null&&(h=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(c=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:s),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(c),this.overrideMaterial!==null&&(this.scene.overrideMaterial=h),e.autoClear=l}}const qR={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new jt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class gl extends Nu{constructor(e,i=1,s,l){super(),this.strength=i,this.radius=s,this.threshold=l,this.resolution=e!==void 0?new Pe(e.x,e.y):new Pe(256,256),this.clearColor=new jt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let c=Math.round(this.resolution.x/2),h=Math.round(this.resolution.y/2);this.renderTargetBright=new na(c,h,{type:pa,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let v=0;v<this.nMips;v++){const m=new na(c,h,{type:pa,depthBuffer:!1});m.texture.name="UnrealBloomPass.h"+v,m.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(m);const _=new na(c,h,{type:pa,depthBuffer:!1});_.texture.name="UnrealBloomPass.v"+v,_.texture.generateMipmaps=!1,this.renderTargetsVertical.push(_),c=Math.round(c/2),h=Math.round(h/2)}const d=qR;this.highPassUniforms=Ff.clone(d.uniforms),this.highPassUniforms.luminosityThreshold.value=l,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Gi({uniforms:this.highPassUniforms,vertexShader:d.vertexShader,fragmentShader:d.fragmentShader}),this.separableBlurMaterials=[];const g=[6,10,14,18,22];c=Math.round(this.resolution.x/2),h=Math.round(this.resolution.y/2);for(let v=0;v<this.nMips;v++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(g[v])),this.separableBlurMaterials[v].uniforms.invSize.value=new Pe(1/c,1/h),c=Math.round(c/2),h=Math.round(h/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=i,this.compositeMaterial.uniforms.bloomRadius.value=.1;const p=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=p,this.bloomTintColors=[new it(1,1,1),new it(1,1,1),new it(1,1,1),new it(1,1,1),new it(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ff.clone(Df.uniforms),this.blendMaterial=new Gi({uniforms:this.copyUniforms,vertexShader:Df.vertexShader,fragmentShader:Df.fragmentShader,premultipliedAlpha:!0,blending:ha,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new jt,this._oldClearAlpha=1,this._basic=new km,this._fsQuad=new IS(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,i){let s=Math.round(e/2),l=Math.round(i/2);this.renderTargetBright.setSize(s,l);for(let c=0;c<this.nMips;c++)this.renderTargetsHorizontal[c].setSize(s,l),this.renderTargetsVertical[c].setSize(s,l),this.separableBlurMaterials[c].uniforms.invSize.value=new Pe(1/s,1/l),s=Math.round(s/2),l=Math.round(l/2)}render(e,i,s,l,c){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const h=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),c&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=s.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=s.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let d=this.renderTargetBright;for(let g=0;g<this.nMips;g++)this._fsQuad.material=this.separableBlurMaterials[g],this.separableBlurMaterials[g].uniforms.colorTexture.value=d.texture,this.separableBlurMaterials[g].uniforms.direction.value=gl.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[g]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[g].uniforms.colorTexture.value=this.renderTargetsHorizontal[g].texture,this.separableBlurMaterials[g].uniforms.direction.value=gl.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[g]),e.clear(),this._fsQuad.render(e),d=this.renderTargetsVertical[g];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,c&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(s),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=h}_getSeparableBlurMaterial(e){const i=[],s=e/3;for(let h=0;h<e;h++)i.push(.39894*Math.exp(-.5*h*h/(s*s))/s);const l=[],c=[];for(let h=1;h<e;h+=2){const d=i[h],g=h+1<e?i[h+1]:0,p=d+g;l.push((h*d+(h+1)*g)/p),c.push(p)}return new Gi({defines:{KERNEL_PAIRS:l.length},uniforms:{colorTexture:{value:null},invSize:{value:new Pe(.5,.5)},direction:{value:new Pe(.5,.5)},centerWeight:{value:i[0]},gaussianOffsets:{value:l},gaussianWeights:{value:c}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new Gi({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}gl.BlurDirectionX=new Pe(1,0);gl.BlurDirectionY=new Pe(0,1);const YR=1/3,ps=1/6,Gp=o=>Math.floor(o)|0,Vp=new Float64Array([1,1,0,-1,1,0,1,-1,0,-1,-1,0,1,0,1,-1,0,1,1,0,-1,-1,0,-1,0,1,1,0,-1,1,0,1,-1,0,-1,-1]);function yf(o=Math.random){const e=ZR(o),i=new Float64Array(e).map(c=>Vp[c%12*3]),s=new Float64Array(e).map(c=>Vp[c%12*3+1]),l=new Float64Array(e).map(c=>Vp[c%12*3+2]);return function(h,d,g){let p,v,m,_;const M=(h+d+g)*YR,T=Gp(h+M),C=Gp(d+M),y=Gp(g+M),S=(T+C+y)*ps,P=T-S,B=C-S,w=y-S,U=h-P,D=d-B,L=g-w;let b,N,F,V,K,nt;U>=D?D>=L?(b=1,N=0,F=0,V=1,K=1,nt=0):U>=L?(b=1,N=0,F=0,V=1,K=0,nt=1):(b=0,N=0,F=1,V=1,K=0,nt=1):D<L?(b=0,N=0,F=1,V=0,K=1,nt=1):U<L?(b=0,N=1,F=0,V=0,K=1,nt=1):(b=0,N=1,F=0,V=1,K=1,nt=0);const k=U-b+ps,Q=D-N+ps,W=L-F+ps,X=U-V+2*ps,lt=D-K+2*ps,et=L-nt+2*ps,dt=U-1+3*ps,pt=D-1+3*ps,kt=L-1+3*ps,Zt=T&255,I=C&255,mt=y&255;let Dt=.6-U*U-D*D-L*L;if(Dt<0)p=0;else{const Ct=Zt+e[I+e[mt]];Dt*=Dt,p=Dt*Dt*(i[Ct]*U+s[Ct]*D+l[Ct]*L)}let Z=.6-k*k-Q*Q-W*W;if(Z<0)v=0;else{const Ct=Zt+b+e[I+N+e[mt+F]];Z*=Z,v=Z*Z*(i[Ct]*k+s[Ct]*Q+l[Ct]*W)}let ct=.6-X*X-lt*lt-et*et;if(ct<0)m=0;else{const Ct=Zt+V+e[I+K+e[mt+nt]];ct*=ct,m=ct*ct*(i[Ct]*X+s[Ct]*lt+l[Ct]*et)}let Rt=.6-dt*dt-pt*pt-kt*kt;if(Rt<0)_=0;else{const Ct=Zt+1+e[I+1+e[mt+1]];Rt*=Rt,_=Rt*Rt*(i[Ct]*dt+s[Ct]*pt+l[Ct]*kt)}return 32*(p+v+m+_)}}function ZR(o){const i=new Uint8Array(512);for(let s=0;s<512/2;s++)i[s]=s;for(let s=0;s<512/2-1;s++){const l=s+~~(o()*(256-s)),c=i[s];i[s]=i[l],i[l]=c}for(let s=256;s<512;s++)i[s]=i[s-256];return i}function KR(o){const e=[],i=[],s=[],l=o();function c(p,v,m){const _=Math.max(m-Math.abs(p-v),0)/m;return Math.min(p,v)-_*_*_*m*(1/6)}function h(p,v,m){const _=Math.abs(v),M=.48+.12*Math.pow(_/3.8,2)+.3*Math.pow(_/3.8,6),C=-3.8+Math.max(0,Math.min(1,(v+3.8)/7.6))*7.6,y=p,S=v-C,P=m,w=Math.sqrt(y*y+S*S+P*P)-M,U=p- -.6,D=v-3.7,L=m,b=Math.sqrt(U*U+D*D+L*L)-.78,N=p-.6,F=v-3.7,V=m,K=Math.sqrt(N*N+F*F+V*V)-.78,nt=p- -.6,k=v- -3.7,Q=m,W=Math.sqrt(nt*nt+k*k+Q*Q)-.78,X=p-.6,lt=v- -3.7,et=m,dt=Math.sqrt(X*X+lt*lt+et*et)-.78;let pt=w;return pt=c(pt,b,.65),pt=c(pt,K,.65),pt=c(pt,W,.65),pt=c(pt,dt,.65),pt}function d(p,v,m,_){const M=h(p,v,m),T=-.12+_*.18,C=.005,y=h(p+C,v,m),S=h(p-C,v,m),P=h(p,v+C,m),B=h(p,v-C,m),w=h(p,v,m+C),U=h(p,v,m-C);let D=(y-S)/(2*C),L=(P-B)/(2*C),b=(w-U)/(2*C);const N=Math.sqrt(D*D+L*L+b*b);N>1e-4?(D/=N,L/=N,b/=N):(D=0,L=1,b=0);const F=M-T;return{x:p-D*F,y:v-L*F,z:m-b*F}}const g=12e3;for(let p=0;p<g;p++){let v=0,m=0,_=0;const M=Math.random();if(M<.5){m=-3.4+Math.random()*6.8;const y=Math.random()*Math.PI*2,S=.48+.12*Math.pow(Math.abs(m)/3.8,2);v=S*Math.cos(y),_=S*Math.sin(y)}else if(M<.75){const S=Math.random()<.5?-.6:.6,P=3.7,B=0,w=Math.acos(1-2*Math.random()),U=Math.random()*Math.PI*2,D=.78;v=S+D*Math.sin(w)*Math.cos(U),m=P+D*Math.cos(w),_=B+D*Math.sin(w)*Math.sin(U)}else{const S=Math.random()<.5?-.6:.6,P=-3.7,B=0,w=Math.acos(1-2*Math.random()),U=Math.random()*Math.PI*2,D=.78;v=S+D*Math.sin(w)*Math.cos(U),m=P+D*Math.cos(w),_=B+D*Math.sin(w)*Math.sin(U)}const T=l(v,m,_),C=d(v,m,_,T);e.push(C.x,C.y,C.z)}for(let p=0;p<g;p++){const v=new jt,m=new jt,_=Math.random();_<.4?v.set("#fe1b40"):_<.8?v.set("#ff002d"):v.set("#fe4c6c");const M=Math.random();M<.5?m.set("#ff0123"):M<.8?m.set("#fe3354"):m.set("#fffeff"),i.push(v.r,v.g,v.b),s.push(m.r,m.g,m.b)}return{tempBonePositions:e,tempBoneColors:i,tempBoneAmberColors:s,totalBonePoints:g}}function QR(o,e){const s=new Float32Array(540),l=new Float32Array(540),c=new Float32Array(540),h=[],d=new Set;for(;d.size<180;){const p=Math.floor(Math.random()*e);d.add(p)}const g=Array.from(d);for(let p=0;p<180;p++){const v=g[p],m=o[v*3],_=o[v*3+1],M=o[v*3+2];h.push({x:m,y:_,z:M,ox:m,oy:_,oz:M,rx:0,ry:0,rz:0}),s[p*3]=m,s[p*3+1]=_,s[p*3+2]=M;const T=new jt("#fe1b40");l[p*3]=T.r,l[p*3+1]=T.g,l[p*3+2]=T.b;const C=new jt,y=Math.random();y<.5?C.set("#fffeff"):y<.85?C.set("#fe1b40"):C.set("#fe8192"),c[p*3]=C.r,c[p*3+1]=C.g,c[p*3+2]=C.b}return{boneSynapses:h,boneSynapsePositions:s,originalBoneSynapseColors:l,amberBoneSynapseColors:c,numBoneSynapses:180}}function JR(o){const e=[],s=o.length;for(let d=0;d<s;d++){const g=o[d],p=o.map((m,_)=>({idx:_,dist:Math.sqrt((g.ox-m.ox)**2+(g.oy-m.oy)**2+(g.oz-m.oz)**2)})).filter(m=>m.idx!==d);p.sort((m,_)=>m.dist-_.dist);const v=Math.min(3,p.length);for(let m=0;m<v;m++)p[m].dist<2.4&&e.push({a:d,b:p[m].idx})}const l=new Float32Array(e.length*6),c=new Float32Array(e.length*6),h=new Float32Array(e.length*6);for(let d=0;d<e.length;d++){const g=e[d],p=o[g.a],v=o[g.b];l[d*6]=p.x,l[d*6+1]=p.y,l[d*6+2]=p.z,l[d*6+3]=v.x,l[d*6+4]=v.y,l[d*6+5]=v.z;const m=new jt("#ff002d"),_=new jt("#fe3354");c[d*6]=m.r,c[d*6+1]=m.g,c[d*6+2]=m.b,c[d*6+3]=_.r,c[d*6+4]=_.g,c[d*6+5]=_.b;const M=new jt,T=new jt;Math.random()<.5?(M.set("#fffeff"),T.set("#ff0000")):(M.set("#fe1b40"),T.set("#fe8192")),h[d*6]=M.r,h[d*6+1]=M.g,h[d*6+2]=M.b,h[d*6+3]=T.r,h[d*6+4]=T.g,h[d*6+5]=T.b}return{boneConnections:e,boneLinePositions:l,originalBoneLineColors:c,amberBoneLineColors:h}}function jR(o){const e=o(),i=[],s=[],l=[];function c(m,_,M){const T=Math.max(M-Math.abs(m-_),0)/M;return Math.min(m,_)-T*T*T*M*(1/6)}function h(m,_,M){const T=Math.max(M-Math.abs(m-_),0)/M;return Math.max(m,_)+T*T*T*M*(1/6)}function d(m,_,M){const y=m*1.15,S=_-1.25,P=M*.95,B=Math.sqrt(y*y+S*S+P*P)-3.25,w=m*1.35,U=_+.15,D=M-.95,L=Math.sqrt(w*w+U*U+D*D)-1.95,b=1-Math.max(0,(-_-.8)*.18),N=m*1.4/b,F=_+1.85,V=M-.65,K=Math.sqrt(N*N+F*F+V*V)-1.6,nt=m- -1.8,k=_-.05,Q=M-.7,W=Math.sqrt(nt*nt+k*k+Q*Q)-.75,X=m-1.8,lt=_-.05,et=M-.7,dt=Math.sqrt(X*X+lt*lt+et*et)-.75;let pt=c(B,L,.8);pt=c(pt,K,.85),pt=c(pt,W,.55),pt=c(pt,dt,.55);const kt=Math.sqrt(Math.pow(m+1.1,2)*1.1+Math.pow(_-.55,2)*1.35+Math.pow(M-1.8,2))-.85,Zt=Math.sqrt(Math.pow(m-1.1,2)*1.1+Math.pow(_-.55,2)*1.35+Math.pow(M-1.8,2))-.85,I=Math.sqrt(Math.pow(m,2)*2.1+Math.pow(_+.35,2)*1.25+Math.pow(M-1.9,2))-.55;if(pt=h(pt,-kt,.25),pt=h(pt,-Zt,.25),pt=h(pt,-I,.18),M>1&&_>-1.75&&_<-.9){const mt=1.7-m*m*.45,Dt=Math.abs(M-mt);if(Dt<.45&&Math.abs(m)<1.35){const Z=Math.atan2(m,M-.3),Rt=Math.sin(Z*14)*.12,Ct=Math.abs(_+1.35)-.05,gt=-Math.max(0,.15-Dt)*(Math.abs(Rt)+Math.max(0,.08-Ct)*1.8);pt+=gt}}return pt}function g(m,_,M,T){let C=m,y=_,S=M;const P=-.12+T*.16,B=.005;for(let w=0;w<4;w++){const U=d(C,y,S),D=d(C+B,y,S),L=d(C-B,y,S),b=d(C,y+B,S),N=d(C,y-B,S),F=d(C,y,S+B),V=d(C,y,S-B),K=(D-L)/(2*B),nt=(b-N)/(2*B),k=(F-V)/(2*B),Q=Math.sqrt(K*K+nt*nt+k*k);if(Q<1e-4)break;const W=K/Q,X=nt/Q,lt=k/Q,et=U-P;C-=W*et*.85,y-=X*et*.85,S-=lt*et*.85}return{x:C,y,z:S}}const p=12e3;let v=0;for(;v<p;){let m=(Math.random()-.5)*7.5,_=-3.2+Math.random()*7.4,M=(Math.random()-.5)*6.5;const T=Math.sqrt(Math.pow(m+1.05,2)+Math.pow(_-.6,2)*1.3+Math.pow(M-1.8,2)),C=Math.sqrt(Math.pow(m-1.05,2)+Math.pow(_-.6,2)*1.3+Math.pow(M-1.8,2));if(T<.82||C<.82||Math.sqrt(Math.pow(m,2)*1.8+Math.pow(_+.35,2)*1.1+Math.pow(M-1.9,2))<.52||M>1.2&&_>-1.7&&_<-1.4&&Math.abs(m)<1.3&&Math.random()<.6)continue;if(d(m,_,M)<.85){const P=e(m,_,M),B=g(m,_,M,P),w=Math.sqrt(Math.pow(B.x+1.05,2)+Math.pow(B.y-.6,2)*1.3+Math.pow(B.z-1.8,2)),U=Math.sqrt(Math.pow(B.x-1.05,2)+Math.pow(B.y-.6,2)*1.3+Math.pow(B.z-1.8,2)),D=Math.sqrt(Math.pow(B.x,2)*1.8+Math.pow(B.y+.35,2)*1.1+Math.pow(B.z-1.9,2));if(w<.55||U<.55||D<.35)continue;i.push(B.x,B.y,B.z),v++;const L=new jt,b=new jt;if(B.z>1.25&&B.y>-1.75&&B.y<-.95&&Math.abs(B.x)<1.35)L.set("#f0ebdd"),b.set("#fffeff");else{const F=Math.random();F<.45?L.set("#9d4edd"):F<.8?L.set("#c67dfe"):L.set("#e1aaff");const V=Math.random();V<.5?b.set("#fe01a0"):V<.85?b.set("#fe5c8b"):b.set("#fffeff")}s.push(L.r,L.g,L.b),l.push(b.r,b.g,b.b)}}return{tempSkullPositions:i,tempSkullColors:s,tempSkullAmberColors:l,totalSkullPoints:v}}function $R(o,e){const s=new Float32Array(660),l=new Float32Array(660),c=new Float32Array(660),h=[],d=new Set;for(;d.size<220;){const p=Math.floor(Math.random()*e);d.add(p)}const g=Array.from(d);for(let p=0;p<220;p++){const v=g[p],m=o[v*3],_=o[v*3+1],M=o[v*3+2];h.push({x:m,y:_,z:M,ox:m,oy:_,oz:M,rx:0,ry:0,rz:0}),s[p*3]=m,s[p*3+1]=_,s[p*3+2]=M;const T=new jt("#9d4edd");l[p*3]=T.r,l[p*3+1]=T.g,l[p*3+2]=T.b;const C=new jt,y=Math.random();y<.5?C.set("#fffeff"):y<.85?C.set("#ff017e"):C.set("#ff80df"),c[p*3]=C.r,c[p*3+1]=C.g,c[p*3+2]=C.b}return{skullSynapses:h,skullSynapsePositions:s,originalSkullSynapseColors:l,amberSkullSynapseColors:c,numSkullSynapses:220}}function t2(o){const e=[];for(let h=0;h<o.length;h++){const d=o[h],g=o.map((v,m)=>({idx:m,dist:Math.sqrt((d.ox-v.ox)**2+(d.oy-v.oy)**2+(d.oz-v.oz)**2)})).filter(v=>v.idx!==h);g.sort((v,m)=>v.dist-m.dist);const p=Math.min(2,g.length);for(let v=0;v<p;v++)g[v].dist<1.95&&e.push({a:h,b:g[v].idx})}const s=new Float32Array(e.length*6),l=new Float32Array(e.length*6),c=new Float32Array(e.length*6);for(let h=0;h<e.length;h++){const d=e[h],g=o[d.a],p=o[d.b];s[h*6]=g.x,s[h*6+1]=g.y,s[h*6+2]=g.z,s[h*6+3]=p.x,s[h*6+4]=p.y,s[h*6+5]=p.z;const v=new jt("#7a2dbe"),m=new jt("#9d4edd");l[h*6]=v.r,l[h*6+1]=v.g,l[h*6+2]=v.b,l[h*6+3]=m.r,l[h*6+4]=m.g,l[h*6+5]=m.b;const _=new jt,M=new jt;Math.random()<.5?(_.set("#fffeff"),M.set("#ff017e")):(_.set("#e1aaff"),M.set("#fe5c8b")),c[h*6]=_.r,c[h*6+1]=_.g,c[h*6+2]=_.b,c[h*6+3]=M.r,c[h*6+4]=M.g,c[h*6+5]=M.b}return{skullConnections:e,skullLinePositions:s,originalSkullLineColors:l,amberSkullLineColors:c}}function e2(){const o=wr.useRef(null),e=wr.useRef(null),i=wr.useRef(null),s=wr.useRef(null),l=wr.useRef(null),c=wr.useRef(null);return wr.useEffect(()=>{if(!o.current)return;const h=o.current.clientWidth,d=o.current.clientHeight,g=new vb;g.background=new jt("#010001");const p=new Ba(60,h/d,.1,100);p.position.z=24;const v=new BR({antialias:!0,powerPreference:"high-performance"});v.setSize(h,d),v.setPixelRatio(Math.min(window.devicePixelRatio,2)),o.current.appendChild(v.domElement);const m=new WR(g,p),_=new gl(new Pe(h,d),.55,.18,.35),M=new kR(v);M.addPass(m),M.addPass(_);const T=()=>{const bt=document.createElement("canvas");bt.width=64,bt.height=64;const Ut=bt.getContext("2d");if(Ut){Ut.fillStyle="rgba(0, 0, 0, 0)",Ut.fillRect(0,0,64,64);const $t=Ut.createRadialGradient(32,32,0,32,32,32);$t.addColorStop(0,"rgba(255, 255, 255, 1.0)"),$t.addColorStop(.25,"rgba(255, 255, 255, 0.95)"),$t.addColorStop(.5,"rgba(0, 255, 230, 0.6)"),$t.addColorStop(.8,"rgba(0, 100, 255, 0.2)"),$t.addColorStop(1,"rgba(0, 0, 0, 0)"),Ut.fillStyle=$t,Ut.beginPath(),Ut.moveTo(32,4),Ut.lineTo(60,32),Ut.lineTo(32,60),Ut.lineTo(4,32),Ut.closePath(),Ut.fill()}const ye=new Tx(bt);return ye.minFilter=hi,ye.magFilter=hi,ye},C=()=>{const bt=document.createElement("canvas");bt.width=64,bt.height=64;const Ut=bt.getContext("2d");if(Ut){Ut.fillStyle="rgba(0, 0, 0, 0)",Ut.fillRect(0,0,64,64);const $t=Ut.createRadialGradient(32,32,0,32,32,32);$t.addColorStop(0,"rgba(255, 255, 255, 1.0)"),$t.addColorStop(.3,"rgba(0, 255, 240, 0.8)"),$t.addColorStop(.7,"rgba(0, 150, 255, 0.35)"),$t.addColorStop(1,"rgba(0, 0, 0, 0)"),Ut.fillStyle=$t,Ut.beginPath(),Ut.moveTo(32,6),Ut.lineTo(58,32),Ut.lineTo(32,58),Ut.lineTo(6,32),Ut.closePath(),Ut.fill(),Ut.strokeStyle="rgba(255, 255, 255, 0.9)",Ut.lineWidth=1.5,Ut.beginPath(),Ut.moveTo(32,14),Ut.lineTo(50,32),Ut.lineTo(32,50),Ut.lineTo(14,32),Ut.closePath(),Ut.stroke()}const ye=new Tx(bt);return ye.minFilter=hi,ye.magFilter=hi,ye},y=4,S=90,P=90,B=[],w=[];for(let bt=0;bt<P;bt++){const Ut=bt/(P-1)*2-1;for(let ye=0;ye<S;ye++){const $t=ye/(S-1)*2-1,ce=$t*(Math.PI/2.6),Ee=Ut*(Math.PI/2.8),re=y*(1.05-.12*Ut*Ut);let ue=re*Math.sin(ce),_e=y*1.25*Math.sin(Ee),gn=re*Math.cos(ce)*.72;if(Ut<-.2){const Qi=1-Math.abs(Ut+.2)*.45;ue*=Qi}const fn=Math.abs(ce);let Tn=!1;if(fn<.26&&Ut>-.25&&Ut<.45){const Qi=1-fn/.26,es=Math.cos((Ut-.1)/.35*(Math.PI/2));es>0&&(gn+=1.15*Qi*es,Tn=!0)}if(Ut>.5){const Qi=Math.pow((Ut-.5)/.5,2)*.45;gn-=Qi}const Je=-.42,Ze=.42,Ke=.22,pn=.22,Vn=.14,sa=Math.sqrt(Math.pow(($t-Je)/pn,2)+Math.pow((Ut-Ke)/Vn,2)),Zi=Math.sqrt(Math.pow(($t-Ze)/pn,2)+Math.pow((Ut-Ke)/Vn,2));if(sa<.85||Zi<.85||Math.sqrt(Math.pow(($t-0)/.34,2)+Math.pow((Ut- -.42)/.06,2))<.7)continue;if(Ut>-.55&&Ut<-.3&&fn<.4){const Qi=(1-fn/.4)*.25*Math.sin((Ut+.42)*10);gn+=Qi}const gi=.015;ue+=(Math.random()-.5)*gi,_e+=(Math.random()-.5)*gi,gn+=(Math.random()-.5)*gi,B.push(ue,_e,gn);const An=new jt,ra=Math.abs(sa-1),Ii=Math.abs(Zi-1);if(ra<.18||Ii<.18)An.set("#fffeff");else if(Tn)An.set("#00fefe");else if(Math.abs($t)>.85||Math.abs(Ut)>.85)An.set("#01a391");else{const Qi=Math.random();Qi<.35?An.set("#00ffd0"):Qi<.7?An.set("#00fefe"):An.set("#01aaff")}w.push(An.r,An.g,An.b)}}const U=B.length/3,D=new $n,L=new Float32Array(B),b=new Float32Array(w);D.setAttribute("position",new yn(L,3)),D.setAttribute("color",new yn(b,3));const N=new ks({size:.16,map:C(),vertexColors:!0,blending:ha,depthWrite:!1,transparent:!0,opacity:.9}),F=new Rr(D,N);g.add(F);const V=new Float32Array(L),K=new Float32Array(U*3),nt=15e3,k=[],Q=[],W=[],X=yf(),lt=(bt,Ut,ye)=>{let $t=bt*.95,ce=Ut,Ee=ye*.95;const re=ce/3;let ue=1;if(re<0?ue=1+re*.42:ue=1-re*re*.12,$t*=ue,ye>0){const _e=Math.abs($t);if(_e<.65&&ce>-.4&&ce<.8){const pn=Math.cos(_e/.65*Math.PI/2),Vn=Math.cos((ce-.2)/.6*Math.PI/2);Vn>0&&(Ee+=1.85*pn*Vn)}const gn=Math.sqrt(Math.pow($t+.85,2)+Math.pow(ce-.9,2)*1.5),fn=Math.sqrt(Math.pow($t-.85,2)+Math.pow(ce-.9,2)*1.5);gn<.7&&(Ee-=.55*Math.cos(gn/.7*Math.PI/2)),fn<.7&&(Ee-=.55*Math.cos(fn/.7*Math.PI/2));const Tn=Math.sqrt($t*$t+Math.pow(ce+.5,2)*3.5);if(Tn<.72){const pn=Math.cos(Tn/.72*Math.PI/2)*Math.sin((ce+.5)/.36*Math.PI);Ee+=.45*pn}const Je=Math.sqrt($t*$t+Math.pow(ce+1.5,2)*2.5);Je<.65&&(Ee+=.65*Math.cos(Je/.65*Math.PI/2));const Ze=Math.sqrt(Math.pow($t+1.25,2)+Math.pow(ce+.1,2)*2),Ke=Math.sqrt(Math.pow($t-1.25,2)+Math.pow(ce+.1,2)*2);Ze<.9&&(Ee+=.35*Math.cos(Ze/.9*Math.PI/2)),Ke<.9&&(Ee+=.35*Math.cos(Ke/.9*Math.PI/2))}return{x:$t,y:ce,z:Ee}};for(let bt=0;bt<nt;bt++){const Ut=Math.acos(1-2*(bt/nt)),ye=Math.PI*(1+Math.sqrt(5))*bt,$t=Math.sin(Ut)*Math.cos(ye),ce=Math.cos(Ut),Ee=Math.sin(Ut)*Math.sin(ye);let re=$t*3.3,ue=ce*2.4+.35,_e=Ee*3.8;if(_e>0){const gi=1-_e/3.8*.14;re*=gi,ue*=1-_e/3.8*.08}if(_e<-.3&&ue<.4){const An=Math.min(1,(_e+.3)/-2.5)*.95;ue+=An}if(Math.abs(re)>.8&&ue>-.6&&ue<.8&&_e>-.8&&_e<1.4){const gi=.12*Math.exp(-2*Math.pow(ue-.1,2));re-=(re>0?1:-1)*gi}const fn=1-.28*Math.exp(-6*re*re);re*=fn;const Tn=lt(re,ue,_e);re=Tn.x,ue=Tn.y,_e=Tn.z;const Je=X(re*.55,ue*.55,_e*.55),Ze=X(re*1.5,ue*1.5,_e*1.5),Ke=Math.sin(Je*13+Ze*4.5)*.28,pn=Math.sqrt(re*re+ue*ue+_e*_e),Vn=re/pn,sa=ue/pn,Zi=_e/pn;re+=Vn*Ke,ue+=sa*Ke,_e+=Zi*Ke,re+=(Math.random()-.5)*.02,ue+=(Math.random()-.5)*.02,_e+=(Math.random()-.5)*.02,k.push(re,ue,_e);const zi=new jt,Xn=new jt,Ki=Math.random();Ke>.08?(Math.random()<.6?zi.set("#00ffea"):zi.set("#a7fefe"),Ki<.7?Xn.set("#fffeff"):Xn.set("#eaffff")):Ke>-.05?(Math.random()<.5?zi.set("#01a2ff"):zi.set("#00fefe"),Ki<.5?Xn.set("#b6f7fe"):Xn.set("#6bfcff")):(Math.random()<.6?zi.set("#0051fe"):zi.set("#0026b3"),Ki<.5?Xn.set("#0189fe"):Ki<.8?Xn.set("#e9ccff"):Xn.set("#1a3dfc")),Q.push(zi.r,zi.g,zi.b),W.push(Xn.r,Xn.g,Xn.b)}const et=4e3;for(let bt=0;bt<et;bt++){const Ut=Math.acos(1-2*(bt/et)),ye=Math.PI*(1+Math.sqrt(5))*bt,$t=Math.sin(Ut)*Math.cos(ye),ce=Math.cos(Ut),Ee=Math.sin(Ut)*Math.sin(ye);let re=$t*1.85,ue=ce*.95-.7,_e=Ee*1.45-1.4;const gn=lt(re,ue,_e);re=gn.x,ue=gn.y,_e=gn.z;const fn=X(re*1.5,ue*3.5,_e*1.5),Tn=Math.sin(ue*45+fn*1.8)*.08,Je=Math.sqrt(re*re+ue*ue+_e*_e);re+=re/Je*Tn,ue+=ue/Je*Tn,_e+=_e/Je*Tn,re+=(Math.random()-.5)*.02,ue+=(Math.random()-.5)*.02,_e+=(Math.random()-.5)*.02,k.push(re,ue,_e);const Ze=new jt,Ke=new jt,pn=Math.random();Tn>.02?(Ze.set("#01fedb"),pn<.6?Ke.set("#fffeff"):Ke.set("#a0fef0")):(Ze.set("#0163ff"),pn<.5?Ke.set("#01a2ff"):Ke.set("#bafdfe")),Q.push(Ze.r,Ze.g,Ze.b),W.push(Ke.r,Ke.g,Ke.b)}const dt=2e3;for(let bt=0;bt<dt;bt++){const Ut=bt/dt,ye=-.9-Ut*2.2,$t=Math.random()*Math.PI*2,ce=6,Ee=Math.round($t/(Math.PI*2/ce))*(Math.PI*2/ce),re=$t+(Ee-$t)*.85,ue=.45*(1-Ut*.95),_e=Math.sin($t*6)*.04,gn=ue+_e,fn=gn*Math.cos(re),Tn=gn*Math.sin(re)-Ut*.15;k.push(fn,ye,Tn);const Je=new jt,Ze=new jt,Ke=Math.random();Ke<.4?Je.set("#01aeff"):Ke<.8?Je.set("#0055fe"):Je.set("#00ffea");const pn=Math.random();pn<.4?Ze.set("#fffeff"):pn<.8?Ze.set("#9ff4fe"):Ze.set("#e0cdff"),Q.push(Je.r,Je.g,Je.b),W.push(Ze.r,Ze.g,Ze.b)}const pt=k.length/3,kt=new $n,Zt=new Float32Array(k),I=new Float32Array(Q),mt=new Float32Array(Q),Dt=new Float32Array(W);kt.setAttribute("position",new yn(Zt,3)),kt.setAttribute("color",new yn(I,3));const Z=new ks({size:.09,map:C(),vertexColors:!0,blending:ha,depthWrite:!1,transparent:!0,opacity:0}),ct=new Rr(kt,Z),Rt=new Float32Array(Zt),Ct=new Float32Array(pt*3),gt=280,Nt=new Float32Array(gt*3),dn=new Float32Array(gt*3),Se=[],Le=new Set;for(;Le.size<gt;){const bt=Math.floor(Math.random()*nt);Le.add(bt)}const ke=Array.from(Le),fe=new Float32Array(gt*3),me=new Float32Array(gt*3);for(let bt=0;bt<gt;bt++){const Ut=ke[bt],ye=k[Ut*3],$t=k[Ut*3+1],ce=k[Ut*3+2];Se.push({x:ye,y:$t,z:ce,ox:ye,oy:$t,oz:ce,rx:0,ry:0,rz:0}),Nt[bt*3]=ye,Nt[bt*3+1]=$t,Nt[bt*3+2]=ce;const Ee=new jt("#fffeff");dn[bt*3]=Ee.r,dn[bt*3+1]=Ee.g,dn[bt*3+2]=Ee.b,fe[bt*3]=Ee.r,fe[bt*3+1]=Ee.g,fe[bt*3+2]=Ee.b;const re=new jt,ue=Math.random();ue<.6?re.set("#fffeff"):ue<.8?re.set("#b7feff"):re.set("#f2d9fe"),me[bt*3]=re.r,me[bt*3+1]=re.g,me[bt*3+2]=re.b}const en=new $n;en.setAttribute("position",new yn(Nt,3)),en.setAttribute("color",new yn(dn,3));const Yn=new ks({size:.42,map:T(),vertexColors:!0,blending:ha,depthWrite:!1,transparent:!0,opacity:0}),ln=new Rr(en,Yn),un=[],Y=2.1;for(let bt=0;bt<gt;bt++){const Ut=Se[bt],ye=Se.map((ce,Ee)=>({idx:Ee,dist:Math.sqrt((Ut.ox-ce.ox)**2+(Ut.oy-ce.oy)**2+(Ut.oz-ce.oz)**2)})).filter(ce=>ce.idx!==bt);ye.sort((ce,Ee)=>ce.dist-Ee.dist);const $t=Math.min(3,ye.length);for(let ce=0;ce<$t;ce++)ye[ce].dist<Y&&un.push({a:bt,b:ye[ce].idx})}const vn=new Float32Array(un.length*6),He=new Float32Array(un.length*6),O=new Float32Array(un.length*6),E=new Float32Array(un.length*6);for(let bt=0;bt<un.length;bt++){const Ut=un[bt],ye=Se[Ut.a],$t=Se[Ut.b];vn[bt*6]=ye.x,vn[bt*6+1]=ye.y,vn[bt*6+2]=ye.z,vn[bt*6+3]=$t.x,vn[bt*6+4]=$t.y,vn[bt*6+5]=$t.z;const ce=new jt("#00fefe"),Ee=new jt("#0055fe");He[bt*6]=ce.r,He[bt*6+1]=ce.g,He[bt*6+2]=ce.b,He[bt*6+3]=Ee.r,He[bt*6+4]=Ee.g,He[bt*6+5]=Ee.b,O[bt*6]=ce.r,O[bt*6+1]=ce.g,O[bt*6+2]=ce.b,O[bt*6+3]=Ee.r,O[bt*6+4]=Ee.g,O[bt*6+5]=Ee.b;const re=new jt,ue=new jt,_e=Math.random();_e<.4?(re.set("#fffeff"),ue.set("#9bf6ff")):_e<.7?(re.set("#9bf6ff"),ue.set("#fed1fe")):(re.set("#01a2ff"),ue.set("#fffeff")),E[bt*6]=re.r,E[bt*6+1]=re.g,E[bt*6+2]=re.b,E[bt*6+3]=ue.r,E[bt*6+4]=ue.g,E[bt*6+5]=ue.b}const tt=new $n;tt.setAttribute("position",new yn(vn,3)),tt.setAttribute("color",new yn(He,3));const rt=new Cf({vertexColors:!0,transparent:!0,opacity:0,blending:ha,depthWrite:!1}),_t=new Op(tt,rt),wt=new lo;wt.add(ct),wt.add(ln),wt.add(_t),wt.rotation.y=Math.PI/4.5,wt.rotation.x=.15,wt.scale.setScalar(.1),g.add(wt);const{tempBonePositions:zt,tempBoneColors:vt,tempBoneAmberColors:Et,totalBonePoints:Ot}=KR(yf),ee=new $n,Ht=new Float32Array(zt),Ft=new Float32Array(vt),Kt=new Float32Array(vt),ge=new Float32Array(Et);ee.setAttribute("position",new yn(Ht,3)),ee.setAttribute("color",new yn(Ft,3));const Ae=new ks({size:.11,map:C(),vertexColors:!0,blending:ha,depthWrite:!1,transparent:!0,opacity:0}),q=new Rr(ee,Ae),Lt=new Float32Array(Ht),St=new Float32Array(Ot*3),{boneSynapses:Pt,boneSynapsePositions:qt,originalBoneSynapseColors:At,amberBoneSynapseColors:oe,numBoneSynapses:Wt}=QR(zt,Ot),ze=new $n;ze.setAttribute("position",new yn(qt,3)),ze.setAttribute("color",new yn(new Float32Array(At),3));const Re=new ks({size:.42,map:T(),vertexColors:!0,blending:ha,depthWrite:!1,transparent:!0,opacity:0}),Oi=new Rr(ze,Re),{boneConnections:Xi,boneLinePositions:Ml,originalBoneLineColors:Ja,amberBoneLineColors:ys}=JR(Pt),ki=new $n;ki.setAttribute("position",new yn(Ml,3)),ki.setAttribute("color",new yn(new Float32Array(Ja),3));const ma=new Cf({vertexColors:!0,transparent:!0,opacity:0,blending:ha,depthWrite:!1}),Es=new Op(ki,ma),ai=new lo;ai.add(q),ai.add(Oi),ai.add(Es),ai.rotation.y=Math.PI/6,ai.rotation.x=.1,ai.scale.setScalar(.1),g.add(ai);const{tempSkullPositions:ga,tempSkullColors:Ks,tempSkullAmberColors:Nr,totalSkullPoints:ja}=jR(yf),yi=new $n,Lr=new Float32Array(ga),bs=new Float32Array(Ks),Qs=new Float32Array(Ks),Or=new Float32Array(Nr);yi.setAttribute("position",new yn(Lr,3)),yi.setAttribute("color",new yn(bs,3));const Ts=new ks({size:.11,map:C(),vertexColors:!0,blending:ha,depthWrite:!1,transparent:!0,opacity:0}),Js=new Rr(yi,Ts),js=new Float32Array(Lr),aa=new Float32Array(ja*3),{skullSynapses:Ei,skullSynapsePositions:A,originalSkullSynapseColors:H,amberSkullSynapseColors:ft,numSkullSynapses:ot}=$R(ga,ja),at=new $n;at.setAttribute("position",new yn(A,3)),at.setAttribute("color",new yn(new Float32Array(H),3));const Xt=new ks({size:.42,map:T(),vertexColors:!0,blending:ha,depthWrite:!1,transparent:!0,opacity:0}),Qt=new Rr(at,Xt),{skullConnections:It,skullLinePositions:te,originalSkullLineColors:ne,amberSkullLineColors:Me}=t2(Ei),xe=new $n;xe.setAttribute("position",new yn(te,3)),xe.setAttribute("color",new yn(new Float32Array(ne),3));const Jt=new Cf({vertexColors:!0,transparent:!0,opacity:0,blending:ha,depthWrite:!1}),We=new Op(xe,Jt),ve=new lo;ve.add(Js),ve.add(Qt),ve.add(We),ve.rotation.y=-Math.PI/6,ve.rotation.x=.05,ve.scale.setScalar(.1),g.add(ve);const qe=14e3,je=new $n,Zn=new Float32Array(qe*3),Bt=new Float32Array(qe*3),En=new Float32Array(qe*3),Ie=new Float32Array(qe*3),Qn=new Float32Array(qe*3),si=new Float32Array(qe*3),Pi=new Float32Array(qe*3),Oe=new jt("#00fec9"),cn=new jt("#072d30"),bn=15,bi=3.5+1.4;for(let bt=0;bt<qe;bt++){const Ut=Math.random()*Math.PI*2,ye=Math.acos(Math.random()*2-1);let $t=0;if(Math.random()<.55){const Vn=Math.random()||1e-4,sa=Math.random(),Zi=Math.sqrt(-2*Math.log(Vn))*Math.sin(2*Math.PI*sa);$t=bn*(.55+Zi*.08)}else $t=bi+(bn-bi)*Math.pow(Math.random(),1.5);$t=Math.max($t,bi);const Ee=$t*Math.sin(ye)*Math.cos(Ut),re=$t*Math.sin(ye)*Math.sin(Ut),ue=$t*Math.cos(ye),_e=Math.min($t/bn,1),gn=new jt;if(_e<.45){const Vn=_e/.45;gn.lerpColors(Oe,Oe.clone().lerp(cn,.45),Vn)}else{const Vn=(_e-.45)/.55;gn.lerpColors(Oe.clone().lerp(cn,.45),cn,Vn)}gn.r+=(Math.random()-.5)*.03,gn.g+=(Math.random()-.5)*.03,gn.b+=(Math.random()-.5)*.03,Zn[bt*3]=Ee,Zn[bt*3+1]=re,Zn[bt*3+2]=ue,Bt[bt*3]=Ee,Bt[bt*3+1]=re,Bt[bt*3+2]=ue,En[bt*3]=hp.clamp(gn.r,0,1),En[bt*3+1]=hp.clamp(gn.g,0,1),En[bt*3+2]=hp.clamp(gn.b,0,1),Ie[bt*3]=En[bt*3],Ie[bt*3+1]=En[bt*3+1],Ie[bt*3+2]=En[bt*3+2];const fn=new jt,Tn=Math.random();Tn<.1?fn.set("#fffeff"):Tn<.4?fn.set("#c9faff"):Tn<.7?fn.set("#00ffd4"):Tn<.85?fn.set("#e9ccff"):fn.set("#031c25"),Qn[bt*3]=fn.r,Qn[bt*3+1]=fn.g,Qn[bt*3+2]=fn.b;const Je=new jt,Ze=Math.random();Ze<.1?Je.set("#fffeff"):Ze<.4?Je.set("#fe4c6c"):Ze<.7?Je.set("#fe003c"):Ze<.85?Je.set("#cd0101"):Je.set("#1a0102"),si[bt*3]=Je.r,si[bt*3+1]=Je.g,si[bt*3+2]=Je.b;const Ke=new jt,pn=Math.random();pn<.1?Ke.set("#fffeff"):pn<.4?Ke.set("#e1aaff"):pn<.7?Ke.set("#9d4edd"):pn<.85?Ke.set("#ff00ab"):Ke.set("#10011a"),Pi[bt*3]=Ke.r,Pi[bt*3+1]=Ke.g,Pi[bt*3+2]=Ke.b}je.setAttribute("position",new yn(Zn,3)),je.setAttribute("color",new yn(En,3));const Ye=new ks({size:.26,map:T(),vertexColors:!0,blending:ha,depthWrite:!1,transparent:!0,opacity:.95}),Gn=new Rr(je,Ye);g.add(Gn);const Jn=new Pe(-9999,-9999),Wi=new it(-9999,-9999,-9999);let qi=!1;const yl=bt=>{const Ut=v.domElement.getBoundingClientRect();Jn.x=(bt.clientX-Ut.left)/Ut.width*2-1,Jn.y=-((bt.clientY-Ut.top)/Ut.height)*2+1,qi=!0},Lu=()=>{qi=!1,Jn.set(-9999,-9999)};window.addEventListener("mousemove",yl),v.domElement.addEventListener("mouseleave",Lu);let Yi=0,ie=0;const El=()=>{const bt=document.documentElement.scrollHeight-window.innerHeight;bt>0&&(Yi=window.scrollY/bt)};window.addEventListener("scroll",El,{passive:!0});const _a=new Float32Array(qe*3),$a=yf(),Ou=new Hb;let bl,As=-1;const Pu=()=>{bl=requestAnimationFrame(Pu),ie+=(Yi-ie)*.08;const Ut=1+Math.min(1,ie/.2)*6.5;F.scale.setScalar(Ut);let ye=0;ie<.26&&(ye=.9*(1-Math.min(1,Math.max(0,(ie-.1)/.14)))),N.opacity=ye;let $t=1,ce=0;if(ie>=.1){const Gt=Math.min(1,(ie-.1)/.14);$t=Math.max(0,1-Gt*1.5),ce=-Gt*600}i.current&&(i.current.style.opacity=$t.toString(),i.current.style.transform=`translateY(${ce}px)`,$t>.1?i.current.style.pointerEvents="auto":i.current.style.pointerEvents="none");let Ee=0,re=0,ue=.1;if(ie>=.26&&ie<.44){const Gt=(ie-.26)/.18;Ee=Gt,re=.9*Gt,ue=.1+Gt*1.65}else if(ie>=.44&&ie<.52)Ee=1,re=.9,ue=1.75;else if(ie>=.52&&ie<.64){const Gt=(ie-.52)/.12;Ee=1-Gt,re=.9*(1-Gt),ue=1.75+Gt*4.5}else ie>=.64&&(Ee=0,re=0,ue=6.25);wt.scale.setScalar(ue),Z.opacity=re,Yn.opacity=Ee,rt.opacity=.55*Ee;let _e=0,gn=40;if(ie>=.26&&ie<.52){const Gt=Math.min(1,(ie-.26)/.18);_e=Gt,gn=40*(1-Gt)}else if(ie>=.52&&ie<.64){const Gt=Math.min(1,(ie-.52)/.12);_e=Math.max(0,1-Gt*1.5),gn=-Gt*600}s.current&&(s.current.style.opacity=_e.toString(),s.current.style.transform=`translateY(${gn}px)`,_e>.1?s.current.style.pointerEvents="auto":s.current.style.pointerEvents="none");let fn=0,Tn=0,Je=.1;if(ie>=.62&&ie<.78){const Gt=(ie-.62)/.16;fn=Gt,Tn=.95*Gt,Je=.1+Gt*1.55}else if(ie>=.78&&ie<.84)fn=1,Tn=.95,Je=1.65;else if(ie>=.84&&ie<.92){const Gt=(ie-.84)/.08;fn=1-Gt,Tn=.95*(1-Gt),Je=1.65+Gt*4.5}else ie>=.92&&(fn=0,Tn=0,Je=6.15);ai.scale.setScalar(Je),Ae.opacity=Tn,Re.opacity=fn,ma.opacity=.55*fn;let Ze=0,Ke=40;if(ie>=.62&&ie<.84){const Gt=Math.min(1,(ie-.62)/.16);Ze=Gt,Ke=40*(1-Gt)}else if(ie>=.84&&ie<.92){const Gt=Math.min(1,(ie-.84)/.08);Ze=Math.max(0,1-Gt*1.5),Ke=-Gt*600}l.current&&(l.current.style.opacity=Ze.toString(),l.current.style.transform=`translateY(${Ke}px)`,Ze>.1?l.current.style.pointerEvents="auto":l.current.style.pointerEvents="none");let pn=0,Vn=0,sa=.1;if(ie>=.9&&ie<.98){const Gt=(ie-.9)/.08;pn=Gt,Vn=.95*Gt,sa=.1+Gt*1.6}else ie>=.98&&(pn=1,Vn=.95,sa=1.7);ve.scale.setScalar(sa),Ts.opacity=Vn,Xt.opacity=pn,Jt.opacity=.55*pn;let Zi=0,zi=40;if(ie>=.9){const Gt=Math.min(1,(ie-.9)/.08);Zi=Gt,zi=40*(1-Gt)}if(c.current&&(c.current.style.opacity=Zi.toString(),c.current.style.transform=`translateY(${zi}px)`,Zi>.1?c.current.style.pointerEvents="auto":c.current.style.pointerEvents="none"),Math.abs(ie-As)>.001){As=ie;const Gt=je.attributes.color,de=Gt.array;if(ie<.3)for(let ae=0;ae<de.length;ae++)de[ae]=Ie[ae];else if(ie<.45){const ae=(ie-.3)/.15;for(let he=0;he<de.length;he++)de[he]=Ie[he]+(Qn[he]-Ie[he])*ae}else if(ie<.62)for(let ae=0;ae<de.length;ae++)de[ae]=Qn[ae];else if(ie<.82){const ae=(ie-.62)/.2;for(let he=0;he<de.length;he++)de[he]=Qn[he]+(si[he]-Qn[he])*ae}else if(ie<.9)for(let ae=0;ae<de.length;ae++)de[ae]=si[ae];else if(ie<.98){const ae=(ie-.9)/.08;for(let he=0;he<de.length;he++)de[he]=si[he]+(Pi[he]-si[he])*ae}else for(let ae=0;ae<de.length;ae++)de[ae]=Pi[ae];if(Gt.needsUpdate=!0,ie>=.26&&ie<.44){const ae=Math.min(1,(ie-.26)/.18),he=kt.attributes.color,xn=he.array;for(let xt=0;xt<xn.length;xt++)xn[xt]=mt[xt]+(Dt[xt]-mt[xt])*ae;he.needsUpdate=!0;const Ve=en.attributes.color,Rn=Ve.array;for(let xt=0;xt<Rn.length;xt++)Rn[xt]=fe[xt]+(me[xt]-fe[xt])*ae;Ve.needsUpdate=!0;const Dn=tt.attributes.color,nn=Dn.array;for(let xt=0;xt<nn.length;xt++)nn[xt]=O[xt]+(E[xt]-O[xt])*ae;Dn.needsUpdate=!0}if(ie>=.62&&ie<.78){const ae=Math.min(1,(ie-.62)/.16),he=ee.attributes.color,xn=he.array;for(let xt=0;xt<xn.length;xt++)xn[xt]=Kt[xt]+(ge[xt]-Kt[xt])*ae;he.needsUpdate=!0;const Ve=ze.attributes.color,Rn=Ve.array;for(let xt=0;xt<Rn.length;xt++)Rn[xt]=At[xt]+(oe[xt]-At[xt])*ae;Ve.needsUpdate=!0;const Dn=ki.attributes.color,nn=Dn.array;for(let xt=0;xt<nn.length;xt++)nn[xt]=Ja[xt]+(ys[xt]-Ja[xt])*ae;Dn.needsUpdate=!0}if(ie>=.9&&ie<.98){const ae=Math.min(1,(ie-.9)/.08),he=yi.attributes.color,xn=he.array;for(let xt=0;xt<xn.length;xt++)xn[xt]=Qs[xt]+(Or[xt]-Qs[xt])*ae;he.needsUpdate=!0;const Ve=at.attributes.color,Rn=Ve.array;for(let xt=0;xt<Rn.length;xt++)Rn[xt]=H[xt]+(ft[xt]-H[xt])*ae;Ve.needsUpdate=!0;const Dn=xe.attributes.color,nn=Dn.array;for(let xt=0;xt<nn.length;xt++)nn[xt]=ne[xt]+(Me[xt]-ne[xt])*ae;Dn.needsUpdate=!0}}if(Gn.rotation.y+=.001,ye>.01){const Gt=qi?Jn.x*.22:0,de=qi?-Jn.y*.22:0;F.rotation.y+=(Gt-F.rotation.y)*.06,F.rotation.x+=(de-F.rotation.x)*.06,F.rotation.z+=(0-F.rotation.z)*.06}if(Ee>.01){const Gt=-Math.PI/4.5,de=.08,ae=Gt+(qi?Jn.x*.3:0),he=de+(qi?-Jn.y*.3:0);wt.rotation.y+=(ae-wt.rotation.y)*.06,wt.rotation.x+=(he-wt.rotation.x)*.06}if(fn>.01){const Gt=Math.PI/6,de=.1,ae=Gt+(qi?Jn.x*.35:0),he=de+(qi?-Jn.y*.35:0);ai.rotation.y+=(ae-ai.rotation.y)*.06,ai.rotation.x+=(he-ai.rotation.x)*.06}if(pn>.01){const Gt=-Math.PI/6,de=.05,ae=Gt+(qi?Jn.x*.35:0),he=de+(qi?-Jn.y*.35:0);ve.rotation.y+=(ae-ve.rotation.y)*.06,ve.rotation.x+=(he-ve.rotation.x)*.06}if(qi){const Gt=new it(Jn.x,Jn.y,.5);Gt.unproject(p);const de=Gt.sub(p.position).normalize(),ae=-p.position.z/de.z,he=p.position.clone().add(de.multiplyScalar(ae));Wi.lerp(he,.1)}else Wi.lerp(new it(-9999,-9999,-9999),.1);const Xn=Ou.getElapsedTime();if(ye>.01){const Gt=new it().copy(Wi);F.worldToLocal(Gt);const de=D.attributes.position,ae=de.array,he=6;for(let xn=0;xn<U;xn++){const Ve=xn*3,Rn=V[Ve],Dn=V[Ve+1],nn=V[Ve+2],xt=Rn-Gt.x,Mt=Dn-Gt.y,Ge=nn-Gt.z,De=Math.sqrt(xt*xt+Mt*Mt+Ge*Ge);let Un=0,Ue=0,Nn=0;if(De<he&&De>.01){const Ce=1-De/he,Sn=Ce*Ce*3.2,Ln=Math.sin(Xn*7.5+De*4)*.35*Ce;Un=xt/De*(Sn+Ln),Ue=Mt/De*(Sn+Ln),Nn=Ge/De*(Sn+Ln)}const Cn=.12;K[Ve]+=(Un-K[Ve])*Cn,K[Ve+1]+=(Ue-K[Ve+1])*Cn,K[Ve+2]+=(Nn-K[Ve+2])*Cn,ae[Ve]=Rn+K[Ve],ae[Ve+1]=Dn+K[Ve+1],ae[Ve+2]=nn+K[Ve+2]}de.needsUpdate=!0}if(Ee>.01){const Gt=new it().copy(Wi);ct.worldToLocal(Gt);const de=kt.attributes.position,ae=de.array,he=6;for(let xt=0;xt<pt;xt++){const Mt=xt*3,Ge=Rt[Mt],De=Rt[Mt+1],Un=Rt[Mt+2],Ue=Ge-Gt.x,Nn=De-Gt.y,Cn=Un-Gt.z,Ce=Math.sqrt(Ue*Ue+Nn*Nn+Cn*Cn);let Sn=0,Ln=0,qn=0;if(Ce<he&&Ce>.01){const _i=1-Ce/he,Ti=_i*_i*3.2,Ai=Math.sin(Xn*7.5+Ce*4)*.35*_i;Sn=Ue/Ce*(Ti+Ai),Ln=Nn/Ce*(Ti+Ai),qn=Cn/Ce*(Ti+Ai)}const On=.12;Ct[Mt]+=(Sn-Ct[Mt])*On,Ct[Mt+1]+=(Ln-Ct[Mt+1])*On,Ct[Mt+2]+=(qn-Ct[Mt+2])*On,ae[Mt]=Ge+Ct[Mt],ae[Mt+1]=De+Ct[Mt+1],ae[Mt+2]=Un+Ct[Mt+2]}de.needsUpdate=!0;const xn=new it().copy(Wi);ln.worldToLocal(xn);const Ve=en.attributes.position,Rn=Ve.array,Dn=tt.attributes.position,nn=Dn.array;for(let xt=0;xt<gt;xt++){const Mt=Se[xt],Ge=Mt.ox-xn.x,De=Mt.oy-xn.y,Un=Mt.oz-xn.z,Ue=Math.sqrt(Ge*Ge+De*De+Un*Un);let Nn=0,Cn=0,Ce=0;if(Ue<he&&Ue>.01){const Ln=1-Ue/he,qn=Ln*Ln*3.2,On=Math.sin(Xn*7.5+Ue*4)*.35*Ln;Nn=Ge/Ue*(qn+On),Cn=De/Ue*(qn+On),Ce=Un/Ue*(qn+On)}const Sn=.12;Mt.rx+=(Nn-Mt.rx)*Sn,Mt.ry+=(Cn-Mt.ry)*Sn,Mt.rz+=(Ce-Mt.rz)*Sn,Mt.x=Mt.ox+Mt.rx,Mt.y=Mt.oy+Mt.ry,Mt.z=Mt.oz+Mt.rz,Rn[xt*3]=Mt.x,Rn[xt*3+1]=Mt.y,Rn[xt*3+2]=Mt.z}Ve.needsUpdate=!0;for(let xt=0;xt<un.length;xt++){const Mt=un[xt],Ge=Se[Mt.a],De=Se[Mt.b];nn[xt*6]=Ge.x,nn[xt*6+1]=Ge.y,nn[xt*6+2]=Ge.z,nn[xt*6+3]=De.x,nn[xt*6+4]=De.y,nn[xt*6+5]=De.z}Dn.needsUpdate=!0}if(fn>.01){const Gt=new it().copy(Wi);q.worldToLocal(Gt);const de=ee.attributes.position,ae=de.array,he=6;for(let xt=0;xt<Ot;xt++){const Mt=xt*3,Ge=Lt[Mt],De=Lt[Mt+1],Un=Lt[Mt+2],Ue=Ge-Gt.x,Nn=De-Gt.y,Cn=Un-Gt.z,Ce=Math.sqrt(Ue*Ue+Nn*Nn+Cn*Cn);let Sn=0,Ln=0,qn=0;if(Ce<he&&Ce>.01){const _i=1-Ce/he,Ti=_i*_i*3.2,Ai=Math.sin(Xn*7.5+Ce*4)*.35*_i;Sn=Ue/Ce*(Ti+Ai),Ln=Nn/Ce*(Ti+Ai),qn=Cn/Ce*(Ti+Ai)}const On=.12;St[Mt]+=(Sn-St[Mt])*On,St[Mt+1]+=(Ln-St[Mt+1])*On,St[Mt+2]+=(qn-St[Mt+2])*On,ae[Mt]=Ge+St[Mt],ae[Mt+1]=De+St[Mt+1],ae[Mt+2]=Un+St[Mt+2]}de.needsUpdate=!0;const xn=new it().copy(Wi);Oi.worldToLocal(xn);const Ve=ze.attributes.position,Rn=Ve.array,Dn=ki.attributes.position,nn=Dn.array;for(let xt=0;xt<Wt;xt++){const Mt=Pt[xt],Ge=Mt.ox-xn.x,De=Mt.oy-xn.y,Un=Mt.oz-xn.z,Ue=Math.sqrt(Ge*Ge+De*De+Un*Un);let Nn=0,Cn=0,Ce=0;if(Ue<he&&Ue>.01){const Ln=1-Ue/he,qn=Ln*Ln*3.2,On=Math.sin(Xn*7.5+Ue*4)*.35*Ln;Nn=Ge/Ue*(qn+On),Cn=De/Ue*(qn+On),Ce=Un/Ue*(qn+On)}const Sn=.12;Mt.rx+=(Nn-Mt.rx)*Sn,Mt.ry+=(Cn-Mt.ry)*Sn,Mt.rz+=(Ce-Mt.rz)*Sn,Mt.x=Mt.ox+Mt.rx,Mt.y=Mt.oy+Mt.ry,Mt.z=Mt.oz+Mt.rz,Rn[xt*3]=Mt.x,Rn[xt*3+1]=Mt.y,Rn[xt*3+2]=Mt.z}Ve.needsUpdate=!0;for(let xt=0;xt<Xi.length;xt++){const Mt=Xi[xt],Ge=Pt[Mt.a],De=Pt[Mt.b];nn[xt*6]=Ge.x,nn[xt*6+1]=Ge.y,nn[xt*6+2]=Ge.z,nn[xt*6+3]=De.x,nn[xt*6+4]=De.y,nn[xt*6+5]=De.z}Dn.needsUpdate=!0}if(pn>.01){const Gt=new it().copy(Wi);Js.worldToLocal(Gt);const de=yi.attributes.position,ae=de.array,he=6;for(let xt=0;xt<ja;xt++){const Mt=xt*3,Ge=js[Mt],De=js[Mt+1],Un=js[Mt+2],Ue=Ge-Gt.x,Nn=De-Gt.y,Cn=Un-Gt.z,Ce=Math.sqrt(Ue*Ue+Nn*Nn+Cn*Cn);let Sn=0,Ln=0,qn=0;if(Ce<he&&Ce>.01){const _i=1-Ce/he,Ti=_i*_i*3.2,Ai=Math.sin(Xn*7.5+Ce*4)*.35*_i;Sn=Ue/Ce*(Ti+Ai),Ln=Nn/Ce*(Ti+Ai),qn=Cn/Ce*(Ti+Ai)}const On=.12;aa[Mt]+=(Sn-aa[Mt])*On,aa[Mt+1]+=(Ln-aa[Mt+1])*On,aa[Mt+2]+=(qn-aa[Mt+2])*On,ae[Mt]=Ge+aa[Mt],ae[Mt+1]=De+aa[Mt+1],ae[Mt+2]=Un+aa[Mt+2]}de.needsUpdate=!0;const xn=new it().copy(Wi);Qt.worldToLocal(xn);const Ve=at.attributes.position,Rn=Ve.array,Dn=xe.attributes.position,nn=Dn.array;for(let xt=0;xt<ot;xt++){const Mt=Ei[xt],Ge=Mt.ox-xn.x,De=Mt.oy-xn.y,Un=Mt.oz-xn.z,Ue=Math.sqrt(Ge*Ge+De*De+Un*Un);let Nn=0,Cn=0,Ce=0;if(Ue<he&&Ue>.01){const Ln=1-Ue/he,qn=Ln*Ln*3.2,On=Math.sin(Xn*7.5+Ue*4)*.35*Ln;Nn=Ge/Ue*(qn+On),Cn=De/Ue*(qn+On),Ce=Un/Ue*(qn+On)}const Sn=.12;Mt.rx+=(Nn-Mt.rx)*Sn,Mt.ry+=(Cn-Mt.ry)*Sn,Mt.rz+=(Ce-Mt.rz)*Sn,Mt.x=Mt.ox+Mt.rx,Mt.y=Mt.oy+Mt.ry,Mt.z=Mt.oz+Mt.rz,Rn[xt*3]=Mt.x,Rn[xt*3+1]=Mt.y,Rn[xt*3+2]=Mt.z}Ve.needsUpdate=!0;for(let xt=0;xt<It.length;xt++){const Mt=It[xt],Ge=Ei[Mt.a],De=Ei[Mt.b];nn[xt*6]=Ge.x,nn[xt*6+1]=Ge.y,nn[xt*6+2]=Ge.z,nn[xt*6+3]=De.x,nn[xt*6+4]=De.y,nn[xt*6+5]=De.z}Dn.needsUpdate=!0}const Ki=new it().copy(Wi);Gn.worldToLocal(Ki);const gi=Xn*.25,An=je.attributes.position,ra=An.array,Ii=.085,ts=.35,Qi=9,es=1+ie*1.6;for(let Gt=0;Gt<qe;Gt++){const de=Gt*3,ae=Bt[de],he=Bt[de+1],xn=Bt[de+2],Ve=ae*es,Rn=he*es,Dn=xn*es,nn=$a(Ve*Ii,Rn*Ii,Dn*Ii+gi)*ts,xt=$a(Rn*Ii,Dn*Ii,Ve*Ii+gi*1.15)*ts,Mt=$a(Dn*Ii,Ve*Ii,Rn*Ii+gi*.9)*ts,Ge=Ve+nn,De=Rn+xt,Un=Dn+Mt,Ue=Ge-Ki.x,Nn=De-Ki.y,Cn=Un-Ki.z,Ce=Math.sqrt(Ue*Ue+Nn*Nn+Cn*Cn);let Sn=0,Ln=0,qn=0;if(Ce<Qi&&Ce>.01){const _i=1-Ce/Qi,Ti=_i*_i*7.5,Ai=Math.sin(Xn*5+Ce*3)*.55*_i;Sn=Ue/Ce*(Ti+Ai),Ln=Nn/Ce*(Ti+Ai),qn=Cn/Ce*(Ti+Ai)}const On=.08;_a[de]+=(Sn-_a[de])*On,_a[de+1]+=(Ln-_a[de+1])*On,_a[de+2]+=(qn-_a[de+2])*On,ra[de]=Ge+_a[de],ra[de+1]=De+_a[de+1],ra[de+2]=Un+_a[de+2]}An.needsUpdate=!0,M.render()};Pu();const zu=bt=>{for(const Ut of bt){const{width:ye,height:$t}=Ut.contentRect;p.aspect=ye/$t,p.updateProjectionMatrix(),v.setSize(ye,$t),M.setSize(ye,$t)}},Tl=new ResizeObserver(bt=>{window.requestAnimationFrame(()=>zu(bt))});return Tl.observe(o.current),()=>{cancelAnimationFrame(bl),Tl.disconnect(),window.removeEventListener("mousemove",yl),v.domElement.removeEventListener("mouseleave",Lu),window.removeEventListener("scroll",El),v.domElement&&v.domElement.remove(),je.dispose(),Ye.dispose(),D.dispose(),N.dispose(),kt.dispose(),Z.dispose(),en.dispose(),Yn.dispose(),tt.dispose(),rt.dispose(),ee.dispose(),Ae.dispose(),ze.dispose(),Re.dispose(),ki.dispose(),ma.dispose(),yi.dispose(),Ts.dispose(),at.dispose(),Xt.dispose(),xe.dispose(),Jt.dispose()}},[]),rn.jsx("div",{className:"relative w-screen h-[750vh] bg-[#010001] select-none",children:rn.jsxs("div",{className:"fixed top-0 left-0 w-full h-screen overflow-hidden",children:[rn.jsx("div",{ref:o,className:"w-full h-full"}),rn.jsxs("div",{ref:e,className:"absolute inset-0 z-10 flex flex-col justify-between p-6 sm:p-12 md:p-16 pointer-events-none select-none transition-opacity duration-150",style:{opacity:1},children:[rn.jsxs("div",{className:"flex justify-between items-start w-full mt-4 sm:mt-0",children:[rn.jsx("div",{style:{color:"#FFF",fontFamily:"Anybody, sans-serif",fontStyle:"normal",fontWeight:600,fontSize:"30px",lineHeight:"30px",textTransform:"capitalize"},className:"text-[30px] leading-[30px] tracking-tight",children:"The World"}),rn.jsx("div",{style:{color:"#FFF",textAlign:"center",fontFamily:"Anybody, sans-serif",fontStyle:"normal",fontWeight:400,lineHeight:"normal",textTransform:"uppercase"},className:"flex flex-col items-end space-y-2 sm:space-y-4 md:space-y-5 text-right text-[14px] sm:text-[18px] md:text-[22px]",children:["Products","Features","Technology","Support","Pricing"].map(h=>rn.jsxs("div",{className:"flex items-center space-x-2 md:space-x-3 justify-end hover:text-[#00ffd0] transition-colors cursor-pointer pointer-events-auto",children:[rn.jsx("span",{children:h}),rn.jsx("span",{className:"text-[#00fefe] font-bold",children:"•"})]},h))})]}),rn.jsx("div",{ref:i,className:"absolute bottom-6 sm:bottom-12 md:bottom-16 left-6 sm:left-12 md:left-16 right-6 sm:right-12 md:right-16 flex justify-start items-end mb-4 sm:mb-0 transition-opacity duration-150",style:{opacity:0},children:rn.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-8 items-end w-full",children:[rn.jsx("div",{className:"max-w-xl",children:rn.jsxs("h1",{style:{color:"#FFF",fontFamily:"Anybody, sans-serif",fontStyle:"normal",fontWeight:600,textTransform:"capitalize"},className:"text-[52px] sm:text-[96px] md:text-[135px] leading-[50px] sm:leading-[92px] md:leading-[128px] whitespace-pre-line tracking-tight pointer-events-auto",children:["Human",`
`,"Synthesis"]})}),rn.jsx("div",{className:"max-w-md md:ml-auto",children:rn.jsx("p",{style:{color:"rgba(255, 255, 255, 0.8)",fontFamily:"Anybody, sans-serif",fontWeight:300},className:"text-[14px] sm:text-[16px] md:text-[18px] leading-[22px] sm:leading-[26px] md:leading-[30px] tracking-normal pointer-events-auto",children:"Neural nodes reconstruct into a perfect human face geometry, representing the ultimate mathematical synthesis of form and mind."})})]})}),rn.jsx("div",{ref:s,className:"absolute bottom-6 sm:bottom-12 md:bottom-16 left-6 sm:left-12 md:left-16 right-6 sm:right-12 md:right-16 flex justify-start items-end mb-4 sm:mb-0 transition-opacity duration-150",style:{opacity:0,transform:"translateY(40px)",pointerEvents:"none"},children:rn.jsxs("h1",{style:{width:"1050px",maxWidth:"100%",color:"#FFF",fontFamily:"Anybody, sans-serif",fontStyle:"normal",fontWeight:600,textTransform:"capitalize"},className:"text-[42px] sm:text-[72px] md:text-[105px] leading-[44px] sm:leading-[72px] md:leading-[100px] whitespace-pre-line tracking-tighter pointer-events-auto",children:["Every Cell Is",`
`,"Falling Apart"]})}),rn.jsx("div",{ref:l,className:"absolute bottom-6 sm:bottom-12 md:bottom-16 left-6 sm:left-12 md:left-16 right-6 sm:right-12 md:right-16 flex justify-start items-end mb-4 sm:mb-0 transition-opacity duration-150",style:{opacity:0,transform:"translateY(40px)",pointerEvents:"none"},children:rn.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-8 items-end w-full",children:[rn.jsx("div",{className:"max-w-xl",children:rn.jsxs("h1",{style:{color:"#FFF",fontFamily:"Anybody, sans-serif",fontStyle:"normal",fontWeight:600,textTransform:"capitalize"},className:"text-[42px] sm:text-[72px] md:text-[105px] leading-[44px] sm:leading-[72px] md:leading-[100px] whitespace-pre-line tracking-tighter pointer-events-auto",children:["Structure",`
`,"Of Life"]})}),rn.jsx("div",{className:"max-w-md md:ml-auto",children:rn.jsx("p",{style:{color:"rgba(255, 255, 255, 0.8)",fontFamily:"Anybody, sans-serif",fontWeight:300},className:"text-[14px] sm:text-[16px] md:text-[18px] leading-[22px] sm:leading-[26px] md:leading-[30px] tracking-normal pointer-events-auto",children:"The fundamental skeletal lattice aligns under gravity. A resilient structural blueprint emerges to shield the vital essence of life."})})]})}),rn.jsx("div",{ref:c,className:"absolute bottom-6 sm:bottom-12 md:bottom-16 left-6 sm:left-12 md:left-16 right-6 sm:right-12 md:left-16 flex justify-start items-end mb-4 sm:mb-0 transition-opacity duration-150",style:{opacity:0,transform:"translateY(40px)",pointerEvents:"none"},children:rn.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-8 items-end w-full",children:[rn.jsxs("div",{className:"max-w-xl",children:[rn.jsxs("h1",{style:{color:"#FFF",fontFamily:"Anybody, sans-serif",fontStyle:"normal",fontWeight:600,textTransform:"capitalize"},className:"text-[42px] sm:text-[72px] md:text-[105px] leading-[44px] sm:leading-[72px] md:leading-[100px] whitespace-pre-line tracking-tighter pointer-events-auto",children:["Vessel",`
`,"Of The Mind"]}),rn.jsx("span",{className:"block text-xs uppercase tracking-[0.3em] text-[#c67dfe] mt-4 font-mono font-semibold pointer-events-auto",children:"The Human Cranial Skeleton"})]}),rn.jsx("div",{className:"max-w-md md:ml-auto",children:rn.jsx("p",{style:{color:"rgba(255, 255, 255, 0.8)",fontFamily:"Anybody, sans-serif",fontWeight:300},className:"text-[14px] sm:text-[16px] md:text-[18px] leading-[22px] sm:leading-[26px] md:leading-[30px] tracking-normal pointer-events-auto",children:"The majestic cranial architecture shields our consciousness and houses our thoughts. Within this secure neural dome, memory and form merge into an intricate cosmic crown of glowing starlight."})})]})})]})]})})}function n2(){return rn.jsx(rn.Fragment,{children:rn.jsx(e2,{})})}aE.createRoot(document.getElementById("root")).render(rn.jsx(wr.StrictMode,{children:rn.jsx(n2,{})}));
