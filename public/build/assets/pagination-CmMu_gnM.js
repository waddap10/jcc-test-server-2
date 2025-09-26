import{j as e}from"./app-CICn180c.js";import{c as s,a as i,d as c}from"./app-logo-icon-B5k0yEg5.js";import{i as l}from"./app-layout-D_tO9OZX.js";/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const p=[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]],u=s("ChevronLeft",p);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const x=[["circle",{cx:"12",cy:"12",r:"1",key:"41hilf"}],["circle",{cx:"19",cy:"12",r:"1",key:"1wjl8i"}],["circle",{cx:"5",cy:"12",r:"1",key:"1pcz8c"}]],d=s("Ellipsis",x);function j({className:a,...n}){return e.jsx("nav",{role:"navigation","aria-label":"pagination","data-slot":"pagination",className:i("mx-auto flex w-full justify-center",a),...n})}function h({className:a,...n}){return e.jsx("ul",{"data-slot":"pagination-content",className:i("flex flex-row items-center gap-1",a),...n})}function N({...a}){return e.jsx("li",{"data-slot":"pagination-item",...a})}function t({className:a,isActive:n,size:o="icon",...r}){return e.jsx("a",{"aria-current":n?"page":void 0,"data-slot":"pagination-link","data-active":n,className:i(c({variant:n?"outline":"ghost",size:o}),a),...r})}function y({className:a,...n}){return e.jsxs(t,{"aria-label":"Go to previous page",size:"default",className:i("gap-1 px-2.5 sm:pl-2.5",a),...n,children:[e.jsx(u,{}),e.jsx("span",{className:"hidden sm:block",children:"Previous"})]})}function P({className:a,...n}){return e.jsxs(t,{"aria-label":"Go to next page",size:"default",className:i("gap-1 px-2.5 sm:pr-2.5",a),...n,children:[e.jsx("span",{className:"hidden sm:block",children:"Next"}),e.jsx(l,{})]})}function v({className:a,...n}){return e.jsxs("span",{"aria-hidden":!0,"data-slot":"pagination-ellipsis",className:i("flex size-9 items-center justify-center",a),...n,children:[e.jsx(d,{className:"size-4"}),e.jsx("span",{className:"sr-only",children:"More pages"})]})}export{j as P,h as a,N as b,y as c,v as d,t as e,P as f};
