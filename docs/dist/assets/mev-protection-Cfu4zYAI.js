import{u as r,j as e}from"./index-R9Jm-Ows.js";const o={title:"MEV protection",description:"Three MEV modes on Solana: Off, Reduced, Secure. Only works for imported local wallets. Turnkey wallets fall back to standard RPC silently."};function i(n){const t={a:"a",code:"code",div:"div",h1:"h1",h2:"h2",header:"header",li:"li",ol:"ol",p:"p",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...r(),...n.components};return e.jsxs(e.Fragment,{children:[e.jsx(t.header,{children:e.jsxs(t.h1,{id:"mev-protection",children:["MEV protection",e.jsx(t.a,{"aria-hidden":"true",tabIndex:"-1",href:"#mev-protection",children:e.jsx(t.div,{"data-autolink-icon":!0})})]})}),`
`,e.jsx(t.p,{children:"MEV protection routes your Solana transaction through Jito or Nozomi instead of the standard RPC, reducing exposure to front-running and sandwich attacks."}),`
`,e.jsxs(t.p,{children:[`::: danger Read this before you rely on MEV mode
MEV protection `,e.jsx(t.strong,{children:"only works for imported local wallets"}),". If you signed up with email or Google, you have a ",e.jsx(t.strong,{children:"Turnkey wallet"}),", and your trades go through the standard RPC path even if you've set MEV mode to Reduced or Secure. The fallback is silent — you will not see an error."]}),`
`,e.jsxs(t.p,{children:["To get actual Jito/Nozomi routing, ",e.jsx(t.strong,{children:"import a local Solana wallet"}),` and trade from that wallet.
:::`]}),`
`,e.jsxs(t.h2,{id:"the-three-modes",children:["The three modes",e.jsx(t.a,{"aria-hidden":"true",tabIndex:"-1",href:"#the-three-modes",children:e.jsx(t.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(t.table,{children:[e.jsx(t.thead,{children:e.jsxs(t.tr,{children:[e.jsx(t.th,{children:"Mode"}),e.jsx(t.th,{children:"What it does"})]})}),e.jsxs(t.tbody,{children:[e.jsxs(t.tr,{children:[e.jsx(t.td,{children:e.jsx(t.strong,{children:"Off"})}),e.jsx(t.td,{children:"Standard RPC. No MEV protection."})]}),e.jsxs(t.tr,{children:[e.jsx(t.td,{children:e.jsx(t.strong,{children:"Reduced"})}),e.jsx(t.td,{children:"Partial shielding — transactions routed to MEV-aware forwarders."})]}),e.jsxs(t.tr,{children:[e.jsx(t.td,{children:e.jsx(t.strong,{children:"Secure"})}),e.jsx(t.td,{children:"Transactions sent only to whitelisted validators. Strongest protection."})]})]})]}),`
`,e.jsxs(t.p,{children:["You set the mode per ",e.jsx(t.a,{href:"/trading/solana-spot/quick-buy-presets",children:"quick-buy preset"}),", or in the trade page's advanced settings."]}),`
`,e.jsxs(t.h2,{id:"who-gets-actual-protection",children:["Who gets actual protection",e.jsx(t.a,{"aria-hidden":"true",tabIndex:"-1",href:"#who-gets-actual-protection",children:e.jsx(t.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(t.table,{children:[e.jsx(t.thead,{children:e.jsxs(t.tr,{children:[e.jsx(t.th,{children:"Wallet type"}),e.jsx(t.th,{children:"MEV mode effective?"})]})}),e.jsxs(t.tbody,{children:[e.jsxs(t.tr,{children:[e.jsxs(t.td,{children:[e.jsx(t.strong,{children:"Turnkey"})," (email / Google signup — default)"]}),e.jsxs(t.td,{children:[e.jsx(t.strong,{children:"No."})," Silently falls back to standard RPC."]})]}),e.jsxs(t.tr,{children:[e.jsx(t.td,{children:e.jsx(t.strong,{children:"Imported local wallet"})}),e.jsxs(t.td,{children:[e.jsx(t.strong,{children:"Yes."})," Jito / Nozomi routing is used."]})]})]})]}),`
`,e.jsx(t.p,{children:"This is the single most important caveat on the page. Plan accordingly."}),`
`,e.jsxs(t.h2,{id:"jito-and-nozomi--what-they-are",children:["Jito and Nozomi — what they are",e.jsx(t.a,{"aria-hidden":"true",tabIndex:"-1",href:"#jito-and-nozomi--what-they-are",children:e.jsx(t.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(t.ul,{children:[`
`,e.jsxs(t.li,{children:[e.jsx(t.strong,{children:"Jito"})," — a Solana MEV infrastructure provider. Transactions submitted as bundles to Jito's block engine can be included atomically with other related transactions and are less exposed to sandwiching."]}),`
`,e.jsxs(t.li,{children:[e.jsx(t.strong,{children:"Nozomi"})," — a multi-region transaction forwarder optimized for latency. Helps land transactions quickly and via MEV-aware paths."]}),`
`]}),`
`,e.jsx(t.p,{children:"Interstate integrates both. Which one your trade routes through depends on the mode and the DEX path."}),`
`,e.jsxs(t.h2,{id:"solana-only",children:["Solana only",e.jsx(t.a,{"aria-hidden":"true",tabIndex:"-1",href:"#solana-only",children:e.jsx(t.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(t.p,{children:["MEV protection is ",e.jsx(t.strong,{children:"Solana only"}),". The MEV mode setting is not offered on EVM chains."]}),`
`,e.jsxs(t.h2,{id:"where-it-applies-on-solana",children:["Where it applies on Solana",e.jsx(t.a,{"aria-hidden":"true",tabIndex:"-1",href:"#where-it-applies-on-solana",children:e.jsx(t.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(t.p,{children:["MEV routing applies to the ",e.jsx(t.strong,{children:"PumpAmm (PumpSwap) buy path"})," specifically — this is where front-running risk concentrates for memecoins coming off graduation. Coverage on other DEX paths may vary. When in doubt, assume your trade lands via standard RPC unless you are on an imported local wallet with MEV mode set."]}),`
`,e.jsxs(t.h2,{id:"tips-and-priority-fees-still-apply",children:["Tips and priority fees still apply",e.jsx(t.a,{"aria-hidden":"true",tabIndex:"-1",href:"#tips-and-priority-fees-still-apply",children:e.jsx(t.div,{"data-autolink-icon":!0})})]}),`
`,e.jsx(t.p,{children:"MEV protection does not replace priority fees. When you route through Jito:"}),`
`,e.jsxs(t.ul,{children:[`
`,e.jsx(t.li,{children:"Your priority fee is still paid"}),`
`,e.jsx(t.li,{children:"Jito bundles may also carry a tip for priority inclusion"}),`
`,e.jsx(t.li,{children:"Total cost is priority fee + Jito tip (if used)"}),`
`]}),`
`,e.jsxs(t.p,{children:["See ",e.jsx(t.a,{href:"/trading/solana-spot/slippage-priority-fees",children:"Slippage and priority fees"}),"."]}),`
`,e.jsxs(t.h2,{id:"how-to-tell-which-path-your-trade-took",children:["How to tell which path your trade took",e.jsx(t.a,{"aria-hidden":"true",tabIndex:"-1",href:"#how-to-tell-which-path-your-trade-took",children:e.jsx(t.div,{"data-autolink-icon":!0})})]}),`
`,e.jsx(t.p,{children:"Today, the UI does not surface the exact submission path on each trade receipt. If you need to know whether a specific trade went via Jito / Nozomi vs standard RPC, the rules above are the definitive guide:"}),`
`,e.jsxs(t.ul,{children:[`
`,e.jsx(t.li,{children:"Turnkey wallet → always standard RPC"}),`
`,e.jsx(t.li,{children:"Imported local wallet + MEV mode on → Jito / Nozomi on supported paths (PumpAmm buys)"}),`
`,e.jsx(t.li,{children:"MEV mode Off → always standard RPC"}),`
`]}),`
`,e.jsxs(t.h2,{id:"why-this-matters-on-memecoins",children:["Why this matters on memecoins",e.jsx(t.a,{"aria-hidden":"true",tabIndex:"-1",href:"#why-this-matters-on-memecoins",children:e.jsx(t.div,{"data-autolink-icon":!0})})]}),`
`,e.jsx(t.p,{children:"Memecoins are where MEV extraction bites hardest. A single sandwich attack on a 0.5 SOL buy in a thin pool can cost you several percent. MEV protection shrinks that attack surface — but only if you're on the wallet type that qualifies."}),`
`,e.jsxs(t.h2,{id:"action-to-take",children:["Action to take",e.jsx(t.a,{"aria-hidden":"true",tabIndex:"-1",href:"#action-to-take",children:e.jsx(t.div,{"data-autolink-icon":!0})})]}),`
`,e.jsx(t.p,{children:"If you care about MEV protection:"}),`
`,e.jsxs(t.ol,{children:[`
`,e.jsxs(t.li,{children:[e.jsx(t.strong,{children:"Import a local Solana wallet"})," via the Import Wallet modal."]}),`
`,e.jsxs(t.li,{children:["Select it in the ",e.jsx(t.code,{children:"WalletSwitcher"}),"."]}),`
`,e.jsxs(t.li,{children:["Set MEV mode to Reduced or Secure in your ",e.jsx(t.a,{href:"/trading/solana-spot/quick-buy-presets",children:"quick-buy preset"}),"."]}),`
`,e.jsx(t.li,{children:"All subsequent buys on PumpAmm (and other supported paths) route via Jito / Nozomi."}),`
`]}),`
`,e.jsx(t.p,{children:"If you're happy with standard RPC (most Solana traders are), leave your Turnkey wallet active and MEV mode Off. Your trade still lands — it just doesn't get the extra shielding."}),`
`,e.jsxs(t.h2,{id:"read-next",children:["Read next",e.jsx(t.a,{"aria-hidden":"true",tabIndex:"-1",href:"#read-next",children:e.jsx(t.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(t.ul,{children:[`
`,e.jsx(t.li,{children:e.jsx(t.a,{href:"/trading/order-execution",children:"Order execution"})}),`
`,e.jsx(t.li,{children:e.jsx(t.a,{href:"/trading/solana-spot/overview",children:"Solana Spot overview"})}),`
`,e.jsx(t.li,{children:e.jsx(t.a,{href:"/trading/solana-spot/quick-buy-presets",children:"Quick-buy presets"})}),`
`]})]})}function s(n={}){const{wrapper:t}={...r(),...n.components};return t?e.jsx(t,{...n,children:e.jsx(i,{...n})}):i(n)}export{s as default,o as frontmatter};
