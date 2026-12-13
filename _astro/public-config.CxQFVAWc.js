var c={exports:{}},o={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var p;function d(){if(p)return o;p=1;var r=Symbol.for("react.transitional.element"),t=Symbol.for("react.fragment");function s(a,e,n){var i=null;if(n!==void 0&&(i=""+n),e.key!==void 0&&(i=""+e.key),"key"in e){n={};for(var u in e)u!=="key"&&(n[u]=e[u])}else n=e;return e=n.ref,{$$typeof:r,type:a,key:i,ref:e!==void 0?e:null,props:n}}return o.Fragment=t,o.jsx=s,o.jsxs=s,o}var l;function f(){return l||(l=1,c.exports=d()),c.exports}var m=f();async function h(r,t){try{const s=await fetch(r,{method:"POST",headers:{"content-type":"application/json",accept:"application/json"},body:JSON.stringify(t)}),a=await s.text();if(a.trim().startsWith("{"))return{status:s.status,data:JSON.parse(a)}}catch{}return{status:503,data:{ok:!1,error:"NOT_CONFIGURED",message:"접수 연결이 아직 설정되지 않았습니다. 서버 함수를 연결한 뒤 다시 시도해 주세요."}}}function v(){const r=crypto.getRandomValues(new Uint8Array(12));return Array.from(r,t=>t.toString(16).padStart(2,"0")).join("")}function x(r){try{const t=new URL((r||"").trim());if(t.protocol==="https:"||t.protocol==="http:")return t.toString()}catch{}return""}function R(r){const t="".trim();return/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(t)?t:""}const E={tossClientKey:"",forceCheckout:!1,kakaoChannelUrl:x(void 0),contactEmail:R(),business:{tradeName:"",owner:"",businessNumber:""}};function k(r){return"nokey"}export{E as a,m as j,v as n,h as p,k as t};
