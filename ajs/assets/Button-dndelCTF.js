import"./rolldown-runtime-CNC7AqOf.js";import{a as e,i as t}from"./useTranslation-Drt4SeQs.js";import{n}from"./chunk-KS7C4IRE-B3oc6p-6.js";e();var r=t();function i({children:e,className:t=``,onClick:i,href:a,to:o,as:s=`button`,variant:c=`primary`,...l}){let u={primary:`bg-primary-500 text-white hover:bg-primary-600 shadow-[0_15px_30px_rgba(249,115,22,0.2)] hover:shadow-[0_25px_50px_rgba(249,115,22,0.35)]`,secondary:`bg-secondary-500 text-text-main hover:bg-secondary-600 shadow-[0_15px_30px_rgba(250,204,21,0.2)]`,outline:`bg-transparent border border-white/20 text-white hover:bg-white/10 hover:border-white/40 shadow-none`,outline_dark:`bg-transparent border border-text-main/20 text-text-main hover:bg-black/5 hover:border-text-main/40 shadow-none`},d=`
    inline-flex items-center justify-center gap-3 
    px-8 py-4 
    rounded-full 
    font-extrabold text-base uppercase tracking-wide
    transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)]
    hover:-translate-y-1 hover:scale-[1.02]
    active:scale-[0.98]
    relative overflow-hidden
    group
  `,f=(0,r.jsx)(`span`,{className:`absolute inset-0 bg-gradient-to-r from-transparent via-white/15 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out pointer-events-none`});return o?(0,r.jsxs)(n,{to:o,className:`${d} ${u[c]||u.primary} ${t}`,onClick:i,...l,children:[f,(0,r.jsx)(`span`,{className:`relative z-10 flex items-center gap-3`,children:e})]}):a?(0,r.jsxs)(`a`,{href:a,className:`${d} ${u[c]||u.primary} ${t}`,onClick:i,...l,children:[f,(0,r.jsx)(`span`,{className:`relative z-10 flex items-center gap-3`,children:e})]}):(0,r.jsxs)(s,{onClick:i,className:`${d} ${u[c]||u.primary} ${t}`,...l,children:[f,(0,r.jsx)(`span`,{className:`relative z-10 flex items-center gap-3`,children:e})]})}export{i as t};