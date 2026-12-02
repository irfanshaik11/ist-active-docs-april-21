import{u as s,j as e}from"./index-R9Jm-Ows.js";const o={title:"Orders: limit buy, take profit, stop loss",description:"Place, view and cancel Solana limit orders from @tradeonInterstateBot."};function n(r){const t={a:"a",code:"code",div:"div",h1:"h1",h2:"h2",header:"header",li:"li",ol:"ol",p:"p",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...s(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(t.header,{children:e.jsxs(t.h1,{id:"orders-limit-buy-take-profit-stop-loss",children:["Orders: limit buy, take profit, stop loss",e.jsx(t.a,{"aria-hidden":"true",tabIndex:"-1",href:"#orders-limit-buy-take-profit-stop-loss",children:e.jsx(t.div,{"data-autolink-icon":!0})})]})}),`
`,e.jsx(t.p,{children:"From the bot you can place three kinds of order on a Solana token. Each one triggers on the token's market cap."}),`
`,e.jsxs(t.table,{children:[e.jsx(t.thead,{children:e.jsxs(t.tr,{children:[e.jsx(t.th,{children:"Order"}),e.jsx(t.th,{children:"What it does"})]})}),e.jsxs(t.tbody,{children:[e.jsxs(t.tr,{children:[e.jsx(t.td,{children:e.jsx(t.strong,{children:"Limit buy"})}),e.jsx(t.td,{children:"Buys an amount of SOL's worth when the market cap reaches your target."})]}),e.jsxs(t.tr,{children:[e.jsx(t.td,{children:e.jsx(t.strong,{children:"Take profit"})}),e.jsx(t.td,{children:"Sells a share of your holding when the market cap rises to your target."})]}),e.jsxs(t.tr,{children:[e.jsx(t.td,{children:e.jsx(t.strong,{children:"Stop loss"})}),e.jsx(t.td,{children:"Sells a share of your holding when the market cap falls to your target."})]})]})]}),`
`,e.jsxs(t.p,{children:["These are the same limit orders as on the web app. See ",e.jsx(t.a,{href:"/trading/solana-spot/limit-orders",children:"Limit orders"}),"."]}),`
`,e.jsxs(t.h2,{id:"place-an-order",children:["Place an order",e.jsx(t.a,{"aria-hidden":"true",tabIndex:"-1",href:"#place-an-order",children:e.jsx(t.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(t.ol,{children:[`
`,e.jsx(t.li,{children:"Paste the token's contract address in your chat with the bot."}),`
`,e.jsxs(t.li,{children:["On the trade card, tap ",e.jsx(t.strong,{children:"📊 Limit · TP/SL"}),". An Interstate window opens. Sign in if it asks."]}),`
`,e.jsxs(t.li,{children:["Pick ",e.jsx(t.strong,{children:"Limit buy"}),", ",e.jsx(t.strong,{children:"Take profit"})," or ",e.jsx(t.strong,{children:"Stop loss"}),"."]}),`
`,e.jsxs(t.li,{children:["Set the ",e.jsx(t.strong,{children:"Target market cap"}),". Type a value, or tap a preset:",`
`,e.jsxs(t.ul,{children:[`
`,e.jsx(t.li,{children:"Limit buy: -20%, -40%, -60% from now."}),`
`,e.jsx(t.li,{children:"Take profit: +50%, +100%, +300% from now."}),`
`,e.jsx(t.li,{children:"Stop loss: -20%, -35%, -50% from now."}),`
`]}),`
`]}),`
`,e.jsxs(t.li,{children:["Pick the size. For a limit buy, ",e.jsx(t.strong,{children:"Spend"})," 0.1, 0.5 or 1 SOL. For take profit or stop loss, ",e.jsx(t.strong,{children:"Sell"})," 25%, 50% or 100%."]}),`
`,e.jsxs(t.li,{children:["Tap the place button, for example ",e.jsx(t.strong,{children:"Place take profit at $2.0M"}),". The window shows the steps, then confirms, for example ",e.jsx(t.code,{children:"Take profit set at $2.0M market cap."})]}),`
`]}),`
`,e.jsx(t.p,{children:"A take profit's target must be above the current market cap. A stop loss's target must be below it. The target can't be within 0.5% of the current market cap."}),`
`,e.jsxs(t.h2,{id:"see-and-cancel-your-orders",children:["See and cancel your orders",e.jsx(t.a,{"aria-hidden":"true",tabIndex:"-1",href:"#see-and-cancel-your-orders",children:e.jsx(t.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(t.ol,{children:[`
`,e.jsxs(t.li,{children:["Tap ",e.jsx(t.strong,{children:"⏱️ Orders"})," on the home screen. The window lists ",e.jsx(t.strong,{children:"Your open orders"}),".",`
`,e.jsxs(t.ul,{children:[`
`,e.jsxs(t.li,{children:["From a token's ",e.jsx(t.strong,{children:"📊 Limit · TP/SL"})," button, the list shows only that token's orders."]}),`
`]}),`
`]}),`
`,e.jsxs(t.li,{children:["Tap ",e.jsx(t.strong,{children:"Cancel"})," next to an order to cancel it."]}),`
`]}),`
`,e.jsxs(t.h2,{id:"what-to-read-next",children:["What to read next",e.jsx(t.a,{"aria-hidden":"true",tabIndex:"-1",href:"#what-to-read-next",children:e.jsx(t.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(t.ul,{children:[`
`,e.jsx(t.li,{children:e.jsx(t.a,{href:"/telegram-bot/quick-buy-paste-ca",children:"Buy from a token card"})}),`
`,e.jsx(t.li,{children:e.jsx(t.a,{href:"/trading/solana-spot/limit-orders",children:"Limit orders on the web app"})}),`
`]})]})}function a(r={}){const{wrapper:t}={...s(),...r.components};return t?e.jsx(t,{...r,children:e.jsx(n,{...r})}):n(r)}export{a as default,o as frontmatter};
