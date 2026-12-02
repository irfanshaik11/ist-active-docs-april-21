import{u as i,j as e}from"./index-R9Jm-Ows.js";const d={title:"Market orders",description:"Immediate buy or sell at the current on-chain price. Enter SOL to buy; enter % or token amount to sell."};function t(n){const r={a:"a",code:"code",div:"div",h1:"h1",h2:"h2",header:"header",li:"li",ol:"ol",p:"p",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...i(),...n.components};return e.jsxs(e.Fragment,{children:[e.jsx(r.header,{children:e.jsxs(r.h1,{id:"market-orders",children:["Market orders",e.jsx(r.a,{"aria-hidden":"true",tabIndex:"-1",href:"#market-orders",children:e.jsx(r.div,{"data-autolink-icon":!0})})]})}),`
`,e.jsx(r.p,{children:"A market order executes at the current on-chain price. It submits as soon as you confirm."}),`
`,e.jsxs(r.h2,{id:"market-buy",children:["Market buy",e.jsx(r.a,{"aria-hidden":"true",tabIndex:"-1",href:"#market-buy",children:e.jsx(r.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(r.ol,{children:[`
`,e.jsx(r.li,{children:"Open a token's trade page."}),`
`,e.jsxs(r.li,{children:["Make sure the ",e.jsx(r.strong,{children:"Market"})," tab is selected (it is by default)."]}),`
`,e.jsxs(r.li,{children:["Enter the amount ",e.jsx(r.strong,{children:"in SOL"})," — for example, ",e.jsx(r.code,{children:"0.1"}),"."]}),`
`,e.jsxs(r.li,{children:["Check slippage and priority fee under the gear icon. Defaults are reasonable. See ",e.jsx(r.a,{href:"/trading/solana-spot/slippage-priority-fees",children:"Slippage and priority fees"}),"."]}),`
`,e.jsxs(r.li,{children:["Hit ",e.jsx(r.strong,{children:"Buy"}),"."]}),`
`]}),`
`,e.jsx(r.p,{children:"If your slippage or priority fee is unusually high, a confirmation dialog fires before the trade submits."}),`
`,e.jsx(r.p,{children:`::: info Minimum SOL
You need the buy amount plus ~0.002 SOL for network fees. First-time buys of a token also incur a small one-time Solana token account creation cost. Keep at least ~0.01 SOL as buffer.
:::`}),`
`,e.jsxs(r.h2,{id:"market-sell",children:["Market sell",e.jsx(r.a,{"aria-hidden":"true",tabIndex:"-1",href:"#market-sell",children:e.jsx(r.div,{"data-autolink-icon":!0})})]}),`
`,e.jsx(r.p,{children:"Sells have two input modes:"}),`
`,e.jsxs(r.table,{children:[e.jsx(r.thead,{children:e.jsxs(r.tr,{children:[e.jsx(r.th,{children:"Mode"}),e.jsx(r.th,{children:"What you enter"})]})}),e.jsxs(r.tbody,{children:[e.jsxs(r.tr,{children:[e.jsx(r.td,{children:e.jsx(r.strong,{children:"Percentage"})}),e.jsx(r.td,{children:"A % of your current holdings (25 / 50 / 100 or custom)"})]}),e.jsxs(r.tr,{children:[e.jsx(r.td,{children:e.jsx(r.strong,{children:"Exact amount"})}),e.jsx(r.td,{children:"The exact number of tokens to sell"})]})]})]}),`
`,e.jsx(r.p,{children:"Buttons on the trade page and in the Sell popup switch between modes."}),`
`,e.jsxs(r.h2,{id:"quick-buy-from-trenches--trending",children:["Quick buy from Trenches / Trending",e.jsx(r.a,{"aria-hidden":"true",tabIndex:"-1",href:"#quick-buy-from-trenches--trending",children:e.jsx(r.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(r.p,{children:["You can skip the trade page entirely. From ",e.jsx(r.a,{href:"https://interstate.trade/pulse",children:"Trenches (Pulse)"})," or Trending, the buy pill on each token row fires a one-click buy using your active ",e.jsx(r.a,{href:"/trading/solana-spot/quick-buy-presets",children:"Quick-buy preset"}),"."]}),`
`,e.jsxs(r.h2,{id:"where-it-submits",children:["Where it submits",e.jsx(r.a,{"aria-hidden":"true",tabIndex:"-1",href:"#where-it-submits",children:e.jsx(r.div,{"data-autolink-icon":!0})})]}),`
`,e.jsx(r.p,{children:"Interstate routes the trade to the correct DEX automatically:"}),`
`,e.jsxs(r.ul,{children:[`
`,e.jsx(r.li,{children:"Pump.fun bonding curve"}),`
`,e.jsx(r.li,{children:"PumpSwap (post-graduation)"}),`
`,e.jsx(r.li,{children:"Raydium CPMM / CLMM / Launchpad"}),`
`,e.jsx(r.li,{children:"Meteora DBC / AMM V1 / AMM V2 (CPAMM) / DLMM"}),`
`,e.jsx(r.li,{children:"MoonShot"}),`
`]}),`
`,e.jsxs(r.p,{children:["For Turnkey wallets (email/Google signup) the transaction goes through the standard RPC path. For imported local wallets you can also route through Jito or Nozomi for MEV protection. See ",e.jsx(r.a,{href:"/trading/mev-protection",children:"MEV protection"})," and ",e.jsx(r.a,{href:"/trading/order-execution",children:"Order execution"}),"."]}),`
`,e.jsxs(r.h2,{id:"slippage-validation",children:["Slippage validation",e.jsx(r.a,{"aria-hidden":"true",tabIndex:"-1",href:"#slippage-validation",children:e.jsx(r.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(r.table,{children:[e.jsx(r.thead,{children:e.jsxs(r.tr,{children:[e.jsx(r.th,{children:"Value"}),e.jsx(r.th,{children:"Behavior"})]})}),e.jsxs(r.tbody,{children:[e.jsxs(r.tr,{children:[e.jsxs(r.td,{children:["Below ",e.jsx(r.code,{children:"0.01%"})]}),e.jsx(r.td,{children:"Rejected"})]}),e.jsxs(r.tr,{children:[e.jsxs(r.td,{children:[e.jsx(r.code,{children:"0"})," entered"]}),e.jsxs(r.td,{children:["Auto-corrected to the ",e.jsx(r.code,{children:"0.1%"})," floor"]})]}),e.jsxs(r.tr,{children:[e.jsxs(r.td,{children:["Above ",e.jsx(r.code,{children:"100%"})]}),e.jsx(r.td,{children:"Rejected"})]}),e.jsxs(r.tr,{children:[e.jsx(r.td,{children:"Unusually high value"}),e.jsx(r.td,{children:"Confirmation dialog before submission"})]})]})]}),`
`,e.jsxs(r.h2,{id:"what-you-see-on-success",children:["What you see on success",e.jsx(r.a,{"aria-hidden":"true",tabIndex:"-1",href:"#what-you-see-on-success",children:e.jsx(r.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(r.ul,{children:[`
`,e.jsx(r.li,{children:"Toast with token amount received and SOL spent"}),`
`,e.jsx(r.li,{children:"Solscan transaction link"}),`
`,e.jsxs(r.li,{children:["Position appears in ",e.jsx(r.a,{href:"https://interstate.trade/portfolio",children:"Portfolio"})]}),`
`,e.jsx(r.li,{children:"Unrealized PnL updates live as the price moves"}),`
`]}),`
`,e.jsxs(r.h2,{id:"common-errors",children:["Common errors",e.jsx(r.a,{"aria-hidden":"true",tabIndex:"-1",href:"#common-errors",children:e.jsx(r.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(r.table,{children:[e.jsx(r.thead,{children:e.jsxs(r.tr,{children:[e.jsx(r.th,{children:"Error"}),e.jsx(r.th,{children:"Meaning"})]})}),e.jsxs(r.tbody,{children:[e.jsxs(r.tr,{children:[e.jsx(r.td,{children:e.jsx(r.code,{children:"NO_ACTIVE_POOL"})}),e.jsx(r.td,{children:"No pool above the liquidity floor for this token"})]}),e.jsxs(r.tr,{children:[e.jsx(r.td,{children:e.jsx(r.code,{children:"POOL_GRADUATED"})}),e.jsx(r.td,{children:"Pool graduated between price quote and submission — retry"})]}),e.jsxs(r.tr,{children:[e.jsx(r.td,{children:"Insufficient SOL"}),e.jsx(r.td,{children:"Your wallet balance is below the trade amount plus fees"})]})]})]}),`
`,e.jsxs(r.p,{children:["See ",e.jsx(r.a,{href:"/trading/solana-spot/pool-discovery",children:"Pool discovery"})," for the full error taxonomy."]}),`
`,e.jsxs(r.h2,{id:"read-next",children:["Read next",e.jsx(r.a,{"aria-hidden":"true",tabIndex:"-1",href:"#read-next",children:e.jsx(r.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(r.ul,{children:[`
`,e.jsxs(r.li,{children:[e.jsx(r.a,{href:"/trading/solana-spot/limit-orders",children:"Limit orders"})," — target a market cap instead"]}),`
`,e.jsx(r.li,{children:e.jsx(r.a,{href:"/trading/solana-spot/quick-buy-presets",children:"Quick-buy presets"})}),`
`,e.jsx(r.li,{children:e.jsx(r.a,{href:"/trading/solana-spot/slippage-priority-fees",children:"Slippage and priority fees"})}),`
`,e.jsx(r.li,{children:e.jsx(r.a,{href:"/trading/order-execution",children:"Order execution"})}),`
`]})]})}function a(n={}){const{wrapper:r}={...i(),...n.components};return r?e.jsx(r,{...n,children:e.jsx(t,{...n})}):t(n)}export{a as default,d as frontmatter};
