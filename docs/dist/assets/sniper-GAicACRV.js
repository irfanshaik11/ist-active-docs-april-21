import{u as r,j as e}from"./index-R9Jm-Ows.js";const a={title:"Sniper",description:"Arm a buy that fires automatically when a new token launches matching your criteria. Solana only. Distinct from the sniper % analytics metric."};function t(i){const n={a:"a",div:"div",h1:"h1",h2:"h2",header:"header",li:"li",ol:"ol",p:"p",strong:"strong",ul:"ul",...r(),...i.components};return e.jsxs(e.Fragment,{children:[e.jsx(n.header,{children:e.jsxs(n.h1,{id:"sniper",children:["Sniper",e.jsx(n.a,{"aria-hidden":"true",tabIndex:"-1",href:"#sniper",children:e.jsx(n.div,{"data-autolink-icon":!0})})]})}),`
`,e.jsxs(n.p,{children:[`::: warning Currently unavailable
Arming a sniper (and the related "buy/sell on dev sell" orders) is `,e.jsx(n.strong,{children:"not available right now"}),' — the app shows "Not available yet" if you try. Market-cap ',e.jsx(n.a,{href:"/trading/solana-spot/limit-orders",children:"limit orders"}),` work. This page describes how the feature behaves once it returns.
:::`]}),`
`,e.jsx(n.p,{children:"Pre-arm a buy that fires the moment a new token launches matching your criteria. Used for catching launches in the first seconds, before the token hits the trading terminal."}),`
`,e.jsx(n.p,{children:'::: info Two things called "sniper" in Interstate'}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Arm Sniper"})," — the feature described on this page. A proactive buy trigger on launch."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Sniper %"})," — an analytics metric on the trade page showing how much of a token's supply is held by wallets that bought in the first seconds after launch. High sniper % is a dump-risk signal."]}),`
`]}),`
`,e.jsx(n.p,{children:`They are not the same thing. This page is about the first one.
:::`}),`
`,e.jsxs(n.h2,{id:"how-to-arm-a-sniper",children:["How to arm a sniper",e.jsx(n.a,{"aria-hidden":"true",tabIndex:"-1",href:"#how-to-arm-a-sniper",children:e.jsx(n.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(n.ol,{children:[`
`,e.jsxs(n.li,{children:["On ",e.jsx(n.a,{href:"https://interstate.trade/pulse",children:"Pulse"}),", click the ",e.jsx(n.strong,{children:"Snipe"})," action on the row of a token you want to target (or on the launch criteria you want to set)."]}),`
`,e.jsx(n.li,{children:"The snipe modal opens."}),`
`,e.jsxs(n.li,{children:["Fill in:",`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"Buy amount (SOL)"}),`
`,e.jsx(n.li,{children:"Slippage"}),`
`,e.jsx(n.li,{children:"Priority fee"}),`
`,e.jsx(n.li,{children:"Any other available trigger parameters"}),`
`]}),`
`]}),`
`,e.jsx(n.li,{children:"Confirm. The sniper is armed."}),`
`]}),`
`,e.jsxs(n.h2,{id:"how-it-executes",children:["How it executes",e.jsx(n.a,{"aria-hidden":"true",tabIndex:"-1",href:"#how-it-executes",children:e.jsx(n.div,{"data-autolink-icon":!0})})]}),`
`,e.jsx(n.p,{children:"Armed snipes run through a dedicated sniper execution path — separate from regular market orders and limit orders. The backend path is tuned for speed and retries, wired into the Raydium CPMM sniper flow with timeout handling."}),`
`,e.jsxs(n.p,{children:["When the trigger condition is met, the buy fires. You see a result toast and the position shows up in ",e.jsx(n.a,{href:"https://interstate.trade/portfolio",children:"Portfolio"})," like any other trade."]}),`
`,e.jsxs(n.h2,{id:"timing-expectations",children:["Timing expectations",e.jsx(n.a,{"aria-hidden":"true",tabIndex:"-1",href:"#timing-expectations",children:e.jsx(n.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(n.p,{children:["Snipes are fast — much faster than the 5-second check loop used by ",e.jsx(n.a,{href:"/trading/solana-spot/limit-orders",children:"limit orders"})," — but not zero-latency. Network conditions, pool depth, and priority fee all affect whether you land in the first block, the second, or later."]}),`
`,e.jsxs(n.p,{children:["A higher priority fee buys you a better chance at early inclusion. See ",e.jsx(n.a,{href:"/trading/solana-spot/slippage-priority-fees",children:"Slippage and priority fees"}),"."]}),`
`,e.jsxs(n.h2,{id:"scope",children:["Scope",e.jsx(n.a,{"aria-hidden":"true",tabIndex:"-1",href:"#scope",children:e.jsx(n.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Chain"}),": Solana only"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Surface"}),": Web only. The Telegram bot does not currently expose arm-sniper."]}),`
`]}),`
`,e.jsxs(n.h2,{id:"risks-to-understand",children:["Risks to understand",e.jsx(n.a,{"aria-hidden":"true",tabIndex:"-1",href:"#risks-to-understand",children:e.jsx(n.div,{"data-autolink-icon":!0})})]}),`
`,e.jsx(n.p,{children:"Sniping fresh launches is among the highest-variance ways to trade on Interstate."}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Sniper % is high on launches by definition"})," — you are the sniper %. If the chart is dominated by snipers, a dump risk is baked in."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Rug risk"})," — fresh launches with no lockup can drain liquidity at any time."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Dev activity"})," — a single dev-wallet sell can tank the market cap mid-trade."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Pool graduation / migration"})," — a token might graduate within seconds of launch. Interstate will route to the new pool, but your analytics view may show stale data until refresh. See ",e.jsx(n.a,{href:"/trading/solana-spot/migration-buy-sell",children:"Migration buy and sell"}),"."]}),`
`]}),`
`,e.jsx(n.p,{children:"Start small. Probe-sized snipes calibrate your settings before you scale them up."}),`
`,e.jsxs(n.h2,{id:"what-you-see-on-execution",children:["What you see on execution",e.jsx(n.a,{"aria-hidden":"true",tabIndex:"-1",href:"#what-you-see-on-execution",children:e.jsx(n.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"Success toast with token amount and SOL spent"}),`
`,e.jsx(n.li,{children:"Solscan link"}),`
`,e.jsx(n.li,{children:"Position in Portfolio with unrealized PnL"}),`
`]}),`
`,e.jsx(n.p,{children:"If the snipe fails (no active pool, pool graduated, out of range), a failure toast describes the reason and the position is not opened."}),`
`,e.jsxs(n.h2,{id:"read-next",children:["Read next",e.jsx(n.a,{"aria-hidden":"true",tabIndex:"-1",href:"#read-next",children:e.jsx(n.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:e.jsx(n.a,{href:"/trading/solana-spot/overview",children:"Solana Spot overview"})}),`
`,e.jsx(n.li,{children:e.jsx(n.a,{href:"/trading/solana-spot/market-orders",children:"Market orders"})}),`
`,e.jsx(n.li,{children:e.jsx(n.a,{href:"/trading/solana-spot/quick-buy-presets",children:"Quick-buy presets"})}),`
`,e.jsx(n.li,{children:e.jsx(n.a,{href:"/trading/solana-spot/slippage-priority-fees",children:"Slippage and priority fees"})}),`
`,e.jsx(n.li,{children:e.jsx(n.a,{href:"/trading/solana-spot/pool-discovery",children:"Pool discovery"})}),`
`]})]})}function o(i={}){const{wrapper:n}={...r(),...i.components};return n?e.jsx(n,{...i,children:e.jsx(t,{...i})}):t(i)}export{o as default,a as frontmatter};
