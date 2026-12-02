import{u as i,j as e}from"./index-R9Jm-Ows.js";const d={title:"Limit orders",description:"Place a limit order triggered by market cap, not price. Orders run on a 5-second check loop. Solana only."};function t(n){const r={a:"a",code:"code",div:"div",h1:"h1",h2:"h2",header:"header",li:"li",ol:"ol",p:"p",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...i(),...n.components};return e.jsxs(e.Fragment,{children:[e.jsx(r.header,{children:e.jsxs(r.h1,{id:"limit-orders",children:["Limit orders",e.jsx(r.a,{"aria-hidden":"true",tabIndex:"-1",href:"#limit-orders",children:e.jsx(r.div,{"data-autolink-icon":!0})})]})}),`
`,e.jsxs(r.p,{children:["Place a buy or sell that fires automatically when a token's ",e.jsx(r.strong,{children:"market cap"})," crosses a target."]}),`
`,e.jsxs(r.p,{children:[`::: warning Market cap, not price
The trigger is denominated in `,e.jsx(r.strong,{children:"USD market cap"}),` — not price. Interstate does not offer a traditional price-level limit order. Enter a target market cap (above or below current) and the order executes when that threshold is hit.
:::`]}),`
`,e.jsxs(r.p,{children:[`::: danger Bonding-curve trigger is not live
Interstate's limit order entity has a `,e.jsx(r.code,{children:"bonding"})," trigger type in code, but the underlying data (",e.jsx(r.code,{children:"bonding_pct"}),") is not currently returned by the token service. Bonding-curve triggers are ",e.jsx(r.strong,{children:"not available"}),`. Use market cap triggers only.
:::`]}),`
`,e.jsxs(r.h2,{id:"how-it-works",children:["How it works",e.jsx(r.a,{"aria-hidden":"true",tabIndex:"-1",href:"#how-it-works",children:e.jsx(r.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(r.ol,{children:[`
`,e.jsx(r.li,{children:"Open a token's trade page."}),`
`,e.jsxs(r.li,{children:["Switch from ",e.jsx(r.strong,{children:"Market"})," to the ",e.jsx(r.strong,{children:"Limit"})," tab."]}),`
`,e.jsx(r.li,{children:"Enter an amount (SOL for buys; % or tokens for sells)."}),`
`,e.jsxs(r.li,{children:["Enter the ",e.jsx(r.strong,{children:"Target Market Cap"})," in USD."]}),`
`,e.jsx(r.li,{children:"Confirm."}),`
`]}),`
`,e.jsx(r.p,{children:"The chart shows a preview line at your target market cap while you're on the Limit tab, plus an estimated token price derived from target ÷ circulating supply."}),`
`,e.jsxs(r.h2,{id:"execution-timing",children:["Execution timing",e.jsx(r.a,{"aria-hidden":"true",tabIndex:"-1",href:"#execution-timing",children:e.jsx(r.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(r.p,{children:[`::: warning 5-second check loop
Orders run on a 5-second check loop. Expect up to `,e.jsx(r.strong,{children:"5 seconds of latency"}),` between the market cap condition being met and the trade actually submitting.
:::`]}),`
`,e.jsx(r.p,{children:"Each active order has its own worker that re-evaluates the trigger every 5 seconds. There is no instant fill."}),`
`,e.jsx(r.p,{children:"Failed executions retry up to 3 times before the order is marked failed. Failure logs are retained for debugging and surfaced via the order error endpoint."}),`
`,e.jsxs(r.h2,{id:"order-persistence",children:["Order persistence",e.jsx(r.a,{"aria-hidden":"true",tabIndex:"-1",href:"#order-persistence",children:e.jsx(r.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(r.ul,{children:[`
`,e.jsxs(r.li,{children:["Active orders survive backend restarts. On startup, every ",e.jsx(r.code,{children:"Active"})," order is re-queued from the database."]}),`
`,e.jsx(r.li,{children:"Saved trade parameters at creation time: slippage, priority fee, bribe, MEV mode, auto-fee toggle, max fee, custom RPC."}),`
`,e.jsxs(r.li,{children:["Once saved, these parameters are used at execution — they do not pick up later changes to your ",e.jsx(r.a,{href:"/trading/solana-spot/quick-buy-presets",children:"Quick-buy presets"}),"."]}),`
`]}),`
`,e.jsxs(r.h2,{id:"managing-active-orders",children:["Managing active orders",e.jsx(r.a,{"aria-hidden":"true",tabIndex:"-1",href:"#managing-active-orders",children:e.jsx(r.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(r.p,{children:["The ",e.jsx(r.strong,{children:"Limit Orders panel"})," on the trade page and the global Limit Orders view show:"]}),`
`,e.jsxs(r.ul,{children:[`
`,e.jsx(r.li,{children:"Target market cap"}),`
`,e.jsx(r.li,{children:"Direction (buy above / buy below / sell above / sell below)"}),`
`,e.jsx(r.li,{children:"Amount"}),`
`,e.jsx(r.li,{children:"Status — Active, Executed, Cancelled, Failed"}),`
`,e.jsx(r.li,{children:"Execution result with transaction hash (if filled)"}),`
`]}),`
`,e.jsx(r.p,{children:"You can cancel any Active order from the same panel."}),`
`,e.jsxs(r.h2,{id:"scope",children:["Scope",e.jsx(r.a,{"aria-hidden":"true",tabIndex:"-1",href:"#scope",children:e.jsx(r.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(r.ul,{children:[`
`,e.jsxs(r.li,{children:[e.jsx(r.strong,{children:"Chain"}),": Solana only. The token page on EVM chains offers market orders only for now."]}),`
`,e.jsxs(r.li,{children:[e.jsx(r.strong,{children:"Surface"}),": Web app and Telegram bot. The bot can create limit buys, take-profits and stop-losses — see ",e.jsx(r.a,{href:"/telegram-bot/limit-orders-bot",children:"Limit orders in the bot"}),"."]}),`
`]}),`
`,e.jsxs(r.h2,{id:"what-to-enter--example",children:["What to enter — example",e.jsx(r.a,{"aria-hidden":"true",tabIndex:"-1",href:"#what-to-enter--example",children:e.jsx(r.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(r.p,{children:["You hold a token with a current market cap of ",e.jsx(r.strong,{children:"$400k"}),". You want to sell 50% of your bag if it hits ",e.jsx(r.strong,{children:"$1M"}),"."]}),`
`,e.jsxs(r.table,{children:[e.jsx(r.thead,{children:e.jsxs(r.tr,{children:[e.jsx(r.th,{children:"Field"}),e.jsx(r.th,{children:"Value"})]})}),e.jsxs(r.tbody,{children:[e.jsxs(r.tr,{children:[e.jsx(r.td,{children:"Tab"}),e.jsx(r.td,{children:"Limit"})]}),e.jsxs(r.tr,{children:[e.jsx(r.td,{children:"Side"}),e.jsx(r.td,{children:"Sell"})]}),e.jsxs(r.tr,{children:[e.jsx(r.td,{children:"Amount"}),e.jsx(r.td,{children:"50%"})]}),e.jsxs(r.tr,{children:[e.jsx(r.td,{children:"Target Market Cap"}),e.jsx(r.td,{children:e.jsx(r.code,{children:"1000000"})})]}),e.jsxs(r.tr,{children:[e.jsx(r.td,{children:"Direction"}),e.jsxs(r.td,{children:["Sell when market cap ",e.jsx(r.strong,{children:"above"})," target"]})]})]})]}),`
`,e.jsx(r.p,{children:"The order sits waiting. When the 5-second worker sees market cap ≥ $1M, it submits your sell."}),`
`,e.jsxs(r.h2,{id:"common-failure-modes",children:["Common failure modes",e.jsx(r.a,{"aria-hidden":"true",tabIndex:"-1",href:"#common-failure-modes",children:e.jsx(r.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(r.table,{children:[e.jsx(r.thead,{children:e.jsxs(r.tr,{children:[e.jsx(r.th,{children:"Scenario"}),e.jsx(r.th,{children:"What happens"})]})}),e.jsxs(r.tbody,{children:[e.jsxs(r.tr,{children:[e.jsx(r.td,{children:"Pool migrates before trigger"}),e.jsx(r.td,{children:"Order uses the current active pool at execution time"})]}),e.jsxs(r.tr,{children:[e.jsx(r.td,{children:"Liquidity dries up"}),e.jsx(r.td,{children:"Sell may fail with insufficient output; retries up to 3×"})]}),e.jsxs(r.tr,{children:[e.jsx(r.td,{children:"Wallet has insufficient SOL at trigger"}),e.jsx(r.td,{children:"Order fails — no auto-refund"})]}),e.jsxs(r.tr,{children:[e.jsx(r.td,{children:"Target never hits"}),e.jsx(r.td,{children:"Order stays Active until you cancel it"})]})]})]}),`
`,e.jsxs(r.h2,{id:"read-next",children:["Read next",e.jsx(r.a,{"aria-hidden":"true",tabIndex:"-1",href:"#read-next",children:e.jsx(r.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(r.ul,{children:[`
`,e.jsx(r.li,{children:e.jsx(r.a,{href:"/trading/solana-spot/market-orders",children:"Market orders"})}),`
`,e.jsx(r.li,{children:e.jsx(r.a,{href:"/trading/solana-spot/slippage-priority-fees",children:"Slippage and priority fees"})}),`
`,e.jsx(r.li,{children:e.jsx(r.a,{href:"/trading/solana-spot/quick-buy-presets",children:"Quick-buy presets"})}),`
`,e.jsx(r.li,{children:e.jsx(r.a,{href:"/trading/order-execution",children:"Order execution"})}),`
`]})]})}function a(n={}){const{wrapper:r}={...i(),...n.components};return r?e.jsx(r,{...n,children:e.jsx(t,{...n})}):t(n)}export{a as default,d as frontmatter};
