import{u as r,j as e}from"./index-R9Jm-Ows.js";const a={title:"Bundle checker",description:"How Interstate flags bundled buying on Solana — several wallets buying in the same slot — and where you see the bundler share."};function t(s){const n={a:"a",div:"div",h1:"h1",h2:"h2",header:"header",li:"li",p:"p",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...r(),...s.components};return e.jsxs(e.Fragment,{children:[e.jsx(n.header,{children:e.jsxs(n.h1,{id:"bundle-checker",children:["Bundle checker",e.jsx(n.a,{"aria-hidden":"true",tabIndex:"-1",href:"#bundle-checker",children:e.jsx(n.div,{"data-autolink-icon":!0})})]})}),`
`,e.jsxs(n.p,{children:["A ",e.jsx(n.strong,{children:"bundle"})," is a group of buys from different wallets that land in the same Solana slot. Bundling is usually coordinated: one actor, or a small group, takes supply cheaply before the rest of the market can react."]}),`
`,e.jsxs(n.p,{children:["Interstate flags the wallets that bundle and shows the share of supply they hold as the ",e.jsx(n.strong,{children:"bundler share"}),"."]}),`
`,e.jsxs(n.h2,{id:"how-interstate-detects-bundles",children:["How Interstate detects bundles",e.jsx(n.a,{"aria-hidden":"true",tabIndex:"-1",href:"#how-interstate-detects-bundles",children:e.jsx(n.div,{"data-autolink-icon":!0})})]}),`
`,e.jsx(n.p,{children:"Interstate checks every slot a token trades in:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Several wallets, one slot."})," A slot counts as a bundle when two or more wallets each buy a meaningful amount of the token in it, and those buys add up to a meaningful total. Dust buys do not count."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Buy-and-sell is not a bundle."})," A wallet that also sold the token in the same slot is not counted."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"The creator is judged like everyone else."})," A dev who bundles their own launch is flagged."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Any time, not only at launch."})," Bundles are detected for the token's whole life, not just the first blocks. Bundling often happens later, when a token starts to run."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Stricter after migration."})," Once a token has moved from its launchpad curve to a DEX pool, a slot needs more wallets and more volume to count as a bundle."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Flags stick."})," A wallet flagged as a bundler stays flagged for that token."]}),`
`]}),`
`,e.jsx(n.p,{children:"The bundler share is the part of the supply those flagged wallets hold now."}),`
`,e.jsxs(n.h2,{id:"where-you-see-it",children:["Where you see it",e.jsx(n.a,{"aria-hidden":"true",tabIndex:"-1",href:"#where-you-see-it",children:e.jsx(n.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(n.table,{children:[e.jsx(n.thead,{children:e.jsxs(n.tr,{children:[e.jsx(n.th,{children:"Where"}),e.jsx(n.th,{children:"What you see"})]})}),e.jsxs(n.tbody,{children:[e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"Pulse cards"})}),e.jsx(n.td,{children:"A bundler chip (stacked layers). Hover for the exact share and wallet count."})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"Discover"})}),e.jsx(n.td,{children:"The bundler chip (dice) in the Token Info column."})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"Search results"})}),e.jsxs(n.td,{children:["A ",e.jsx(n.strong,{children:"Bundled"})," badge with the share."]})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"Token page"})}),e.jsxs(n.td,{children:["The ",e.jsx(n.strong,{children:"Bundlers (n)"})," tile: the share and how many bundler wallets there are."]})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"Trades list"})}),e.jsxs(n.td,{children:["A ",e.jsx(n.strong,{children:"Bundler"})," badge on trades from a wallet that bought in the same slot as other wallets."]})]})]})]}),`
`,e.jsxs(n.p,{children:["On Pulse, Discover and search the chip turns ",e.jsx(n.strong,{children:"red above 5%"})," and stays green at or below it. See ",e.jsx(n.a,{href:"/discovery/markers",children:"Markers"})," for every other chip."]}),`
`,e.jsxs(n.h2,{id:"how-to-read-the-bundler-share",children:["How to read the bundler share",e.jsx(n.a,{"aria-hidden":"true",tabIndex:"-1",href:"#how-to-read-the-bundler-share",children:e.jsx(n.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Near zero"})," — buying looks organic on this signal."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Red (above 5%)"})," — a meaningful part of the supply came in through same-slot buying. Check snipers, insiders and the dev's holding before you trade."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"High bundler share and high top 10 share together"})," — coordinated buying held by a small group. Treat it as dump risk."]}),`
`]}),`
`,e.jsxs(n.h2,{id:"limits",children:["Limits",e.jsx(n.a,{"aria-hidden":"true",tabIndex:"-1",href:"#limits",children:e.jsx(n.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Not a rug detector."})," A zero bundler share does not mean a token is safe. Check ",e.jsx(n.a,{href:"/discovery/duplicate-image-detection",children:"duplicate-image detection"}),", top holders and the dev's behaviour too."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Built for Solana."})," EVM chains show a bundler share on Pulse and Discover only when that chain's data includes it."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"No detector is perfect."})," Some bundles are missed and some wallets are flagged that were not coordinating."]}),`
`]}),`
`,e.jsxs(n.h2,{id:"what-to-read-next",children:["What to read next",e.jsx(n.a,{"aria-hidden":"true",tabIndex:"-1",href:"#what-to-read-next",children:e.jsx(n.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.a,{href:"/discovery/markers",children:"Markers"})," — every chip and badge, with its meaning"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.a,{href:"/discovery/token-analytics",children:"Token analytics"})," — the Token Info section this figure sits in"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.a,{href:"/discovery/duplicate-image-detection",children:"Duplicate-image detection"})," — reused logos and same-name tokens"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.a,{href:"/discovery/top-traders-holders",children:"Top traders and holders"})," — who is behind the volume"]}),`
`]})]})}function l(s={}){const{wrapper:n}={...r(),...s.components};return n?e.jsx(n,{...s,children:e.jsx(t,{...s})}):t(s)}export{l as default,a as frontmatter};
