import{u as t,j as e}from"./index-R9Jm-Ows.js";const a={title:"Sniper (Arm Sniper)",description:"Pre-arm a buy that fires automatically when a new Solana token matching your criteria launches."};function i(r){const n={a:"a",div:"div",h1:"h1",h2:"h2",header:"header",li:"li",ol:"ol",p:"p",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...t(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(n.header,{children:e.jsxs(n.h1,{id:"sniper",children:["Sniper",e.jsx(n.a,{"aria-hidden":"true",tabIndex:"-1",href:"#sniper",children:e.jsx(n.div,{"data-autolink-icon":!0})})]})}),`
`,e.jsxs(n.p,{children:[`::: warning Currently unavailable
Arming a sniper (and the related "buy/sell on dev sell" orders) is `,e.jsx(n.strong,{children:"not available right now"}),' — the app shows "Not available yet" if you try. Market-cap ',e.jsx(n.a,{href:"/trading/solana-spot/limit-orders",children:"limit orders"}),` work. This page describes how the feature behaves once it returns.
:::`]}),`
`,e.jsx(n.p,{children:"Sniper lets you pre-arm a buy that fires automatically when a new token matching your criteria launches. You configure it once; the backend executes when the condition is met."}),`
`,e.jsxs(n.p,{children:["Solana only. Available from the ",e.jsx(n.a,{href:"/discovery/pulse",children:"Pulse"})," feed."]}),`
`,e.jsxs(n.p,{children:[`::: info Not the same as "sniper %"
Sniper (arm-sniper) is a `,e.jsx(n.strong,{children:"trade trigger"})," — it buys for you when a new launch hits. The ",e.jsx(n.strong,{children:"sniper %"}),` metric on a trade page shows how much of a token's supply is held by wallets that sniped it at launch. Different things. Same word. Don't confuse them.
:::`]}),`
`,e.jsxs(n.h2,{id:"how-to-arm-a-snipe",children:["How to arm a snipe",e.jsx(n.a,{"aria-hidden":"true",tabIndex:"-1",href:"#how-to-arm-a-snipe",children:e.jsx(n.div,{"data-autolink-icon":!0})})]}),`
`,e.jsx(n.p,{children:"From Pulse:"}),`
`,e.jsxs(n.ol,{children:[`
`,e.jsxs(n.li,{children:["Open a token row's action menu, or tap ",e.jsx(n.strong,{children:"Snipe"}),"."]}),`
`,e.jsx(n.li,{children:"The snipe modal opens."}),`
`,e.jsx(n.li,{children:"Fill in the buy amount, criteria, and any trade settings (slippage, priority fee)."}),`
`,e.jsx(n.li,{children:"Confirm."}),`
`]}),`
`,e.jsx(n.p,{children:"Once armed, the snipe sits in the queue. When a matching token launches, it fires without further input."}),`
`,e.jsxs(n.h2,{id:"what-gets-configured",children:["What gets configured",e.jsx(n.a,{"aria-hidden":"true",tabIndex:"-1",href:"#what-gets-configured",children:e.jsx(n.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(n.table,{children:[e.jsx(n.thead,{children:e.jsxs(n.tr,{children:[e.jsx(n.th,{children:"Input"}),e.jsx(n.th,{children:"What it does"})]})}),e.jsxs(n.tbody,{children:[e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"Buy amount"})}),e.jsx(n.td,{children:"How much SOL to spend per fire"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"Criteria"})}),e.jsx(n.td,{children:"The match conditions that trigger the buy"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"Slippage"})}),e.jsx(n.td,{children:"Max acceptable slippage on the auto-buy"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"Priority fee"})}),e.jsx(n.td,{children:"Validator tip for fast inclusion"})]})]})]}),`
`,e.jsxs(n.p,{children:["Configure snipe settings like you would any other spot buy — the same preferences apply. See ",e.jsx(n.a,{href:"/getting-started/first-trade",children:"Your first trade"})," for the full breakdown of slippage and priority fee behavior."]}),`
`,e.jsxs(n.h2,{id:"when-it-fires",children:["When it fires",e.jsx(n.a,{"aria-hidden":"true",tabIndex:"-1",href:"#when-it-fires",children:e.jsx(n.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(n.p,{children:["The sniper hooks into the same pipeline that powers ",e.jsx(n.a,{href:"/discovery/pulse",children:"Pulse"}),". When a new token lands and matches your criteria, the armed snipe submits a market buy through the trading backend."]}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Inclusion"})," is subject to Solana network conditions — priority fee matters."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Slippage"})," behaves exactly like a manual market buy. Too tight and the snipe reverts; too loose and you may overpay."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"First-time buy costs"})," (Solana account creation) still apply. Keep a small buffer beyond the buy amount in your active wallet."]}),`
`]}),`
`,e.jsxs(n.h2,{id:"what-it-doesnt-do",children:["What it doesn't do",e.jsx(n.a,{"aria-hidden":"true",tabIndex:"-1",href:"#what-it-doesnt-do",children:e.jsx(n.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"No market-cap or price triggers for existing tokens."})," Sniper fires on new launches. For conditional entries on tokens that already exist, use ",e.jsx(n.a,{href:"/trading/solana-spot/limit-orders",children:"limit orders"})," (web only)."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"No cross-chain sniping."})," Solana only."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"No copy-sniping from a watched wallet."})," Sniper is independent of ",e.jsx(n.a,{href:"/monitors/wallet-tracker-overview",children:"Wallet Tracker"})," — it doesn't trigger because another wallet bought."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"No automatic take-profit or stop-loss."})," Sniper places the entry; exits are manual or via limit orders."]}),`
`]}),`
`,e.jsxs(n.h2,{id:"safety-before-you-arm",children:["Safety before you arm",e.jsx(n.a,{"aria-hidden":"true",tabIndex:"-1",href:"#safety-before-you-arm",children:e.jsx(n.div,{"data-autolink-icon":!0})})]}),`
`,e.jsx(n.p,{children:'Sniper bypasses the usual "open the trade page, review, buy" flow. Treat it accordingly:'}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Know your wallet balance."})," A fire that can't pay gas will just fail; a fire that drains your wallet is on you."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Use a reasonable buy amount."})," Snipes fire fast and can fire on tokens you'd reject after inspection."]}),`
`,e.jsxs(n.li,{children:[e.jsxs(n.strong,{children:["Review ",e.jsx(n.a,{href:"/discovery/token-analytics",children:"Token analytics"})]})," once the buy lands — sniper fires on launch, before safety metrics are mature."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Manage exits."})," Sniper doesn't sell for you. Check your position in ",e.jsx(n.a,{href:"https://interstate.trade/portfolio",children:"Portfolio"})," and sell manually or set a limit."]}),`
`]}),`
`,e.jsxs(n.h2,{id:"canceling-or-editing-an-armed-snipe",children:["Canceling or editing an armed snipe",e.jsx(n.a,{"aria-hidden":"true",tabIndex:"-1",href:"#canceling-or-editing-an-armed-snipe",children:e.jsx(n.div,{"data-autolink-icon":!0})})]}),`
`,e.jsx(n.p,{children:"Armed snipes are managed from the snipe modal. Opening it again shows the current armed state; cancel or edit there."}),`
`,e.jsxs(n.h2,{id:"status",children:["Status",e.jsx(n.a,{"aria-hidden":"true",tabIndex:"-1",href:"#status",children:e.jsx(n.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(n.table,{children:[e.jsx(n.thead,{children:e.jsxs(n.tr,{children:[e.jsx(n.th,{children:"Item"}),e.jsx(n.th,{children:"Status"})]})}),e.jsxs(n.tbody,{children:[e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Arm Sniper on Solana"}),e.jsx(n.td,{children:"Temporarily unavailable"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"EVM chains"}),e.jsx(n.td,{children:"Not available"})]})]})]}),`
`,e.jsxs(n.h2,{id:"troubleshooting",children:["Troubleshooting",e.jsx(n.a,{"aria-hidden":"true",tabIndex:"-1",href:"#troubleshooting",children:e.jsx(n.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"Snipe didn't fire on a token I expected."}),`
The token didn't match your criteria, or didn't pass through the indexed launchpads Interstate watches. See `,e.jsx(n.a,{href:"/discovery/pulse",children:"Pulse"})," for which launchpads are supported."]}),`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"Snipe fired and the buy failed."}),`
Check your wallet balance (buy amount plus fees), slippage (too tight on a fast-moving launch), or priority fee (too low for network congestion).`]}),`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"Snipe fired on a token I don't want."}),`
Tighten your criteria. Consider lowering the buy amount for sniper trades so mistakes are bounded.`]}),`
`,e.jsxs(n.h2,{id:"what-to-read-next",children:["What to read next",e.jsx(n.a,{"aria-hidden":"true",tabIndex:"-1",href:"#what-to-read-next",children:e.jsx(n.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.a,{href:"/discovery/pulse",children:"Pulse"})," — where sniper lives"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.a,{href:"/discovery/token-analytics",children:"Token analytics"})," — review what the sniper bought"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.a,{href:"/getting-started/first-trade",children:"Your first trade"})," — manual trade flow and settings"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.a,{href:"/monitors/wallet-tracker-overview",children:"Wallet Tracker overview"})," — wallet monitoring, distinct from sniper"]}),`
`]})]})}function o(r={}){const{wrapper:n}={...t(),...r.components};return n?e.jsx(n,{...r,children:e.jsx(i,{...r})}):i(r)}export{o as default,a as frontmatter};
