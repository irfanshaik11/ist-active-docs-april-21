import{u as t,j as e}from"./index-R9Jm-Ows.js";const s={title:"Perpetuals",description:"Long/short perpetual futures via Hyperliquid. Market and Limit orders. Client-side liquidation preview."};function n(i){const r={a:"a",code:"code",div:"div",h1:"h1",h2:"h2",header:"header",li:"li",p:"p",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...t(),...i.components};return e.jsxs(e.Fragment,{children:[e.jsx(r.header,{children:e.jsxs(r.h1,{id:"perpetuals",children:["Perpetuals",e.jsx(r.a,{"aria-hidden":"true",tabIndex:"-1",href:"#perpetuals",children:e.jsx(r.div,{"data-autolink-icon":!0})})]})}),`
`,e.jsxs(r.p,{children:["Interstate routes perpetual futures through ",e.jsx(r.strong,{children:"Hyperliquid"}),". Long or short any listed perp market with adjustable leverage."]}),`
`,e.jsxs(r.h2,{id:"where-to-trade",children:["Where to trade",e.jsx(r.a,{"aria-hidden":"true",tabIndex:"-1",href:"#where-to-trade",children:e.jsx(r.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(r.p,{children:["Perpetuals live at ",e.jsx(r.code,{children:"interstate.trade/perpetuals/[symbol]"})," — e.g., ",e.jsx(r.code,{children:"/perpetuals/BTC"}),", ",e.jsx(r.code,{children:"/perpetuals/ETH"}),", ",e.jsx(r.code,{children:"/perpetuals/SOL"}),"."]}),`
`,e.jsx(r.p,{children:"The perps page has:"}),`
`,e.jsxs(r.ul,{children:[`
`,e.jsx(r.li,{children:"Live order book"}),`
`,e.jsx(r.li,{children:"Recent trades"}),`
`,e.jsx(r.li,{children:"Open positions"}),`
`,e.jsx(r.li,{children:"Funding rate (expandable in the funding modal)"}),`
`,e.jsx(r.li,{children:"TradingView chart"}),`
`,e.jsx(r.li,{children:"Trade panel — side, leverage slider, order type, amount"}),`
`]}),`
`,e.jsxs(r.h2,{id:"order-types",children:["Order types",e.jsx(r.a,{"aria-hidden":"true",tabIndex:"-1",href:"#order-types",children:e.jsx(r.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(r.table,{children:[e.jsx(r.thead,{children:e.jsxs(r.tr,{children:[e.jsx(r.th,{children:"Type"}),e.jsx(r.th,{children:"Behavior"})]})}),e.jsxs(r.tbody,{children:[e.jsxs(r.tr,{children:[e.jsx(r.td,{children:e.jsx(r.strong,{children:"Market"})}),e.jsx(r.td,{children:"Fills immediately at current orderbook price"})]}),e.jsxs(r.tr,{children:[e.jsx(r.td,{children:e.jsx(r.strong,{children:"Limit"})}),e.jsx(r.td,{children:"Rests on the Hyperliquid order book at your price"})]})]})]}),`
`,e.jsx(r.p,{children:"Both are placed via the same trade panel. Pick the type before confirming."}),`
`,e.jsxs(r.h2,{id:"leverage",children:["Leverage",e.jsx(r.a,{"aria-hidden":"true",tabIndex:"-1",href:"#leverage",children:e.jsx(r.div,{"data-autolink-icon":!0})})]}),`
`,e.jsx(r.p,{children:"Leverage is adjustable via a slider with preset breakpoints. Each market has its own maximum (enforced by Hyperliquid)."}),`
`,e.jsx(r.p,{children:"Higher leverage means:"}),`
`,e.jsxs(r.ul,{children:[`
`,e.jsx(r.li,{children:"Smaller margin required for the same notional position"}),`
`,e.jsx(r.li,{children:"Smaller adverse price move before liquidation"}),`
`]}),`
`,e.jsx(r.p,{children:"Pick leverage deliberately. You can change it between positions but not mid-position."}),`
`,e.jsxs(r.h2,{id:"liquidation-preview",children:["Liquidation preview",e.jsx(r.a,{"aria-hidden":"true",tabIndex:"-1",href:"#liquidation-preview",children:e.jsx(r.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(r.p,{children:["Before you submit, the trade panel shows your ",e.jsx(r.strong,{children:"estimated liquidation price"})," — computed client-side from your entry, leverage, side, and the mark price."]}),`
`,e.jsx(r.p,{children:"This is an estimate. Actual liquidation is determined by Hyperliquid's mark price, maintenance margin, funding payments, and PnL at the moment the liquidation check runs. Treat the preview as directional, not exact."}),`
`,e.jsxs(r.h2,{id:"funding-rate",children:["Funding rate",e.jsx(r.a,{"aria-hidden":"true",tabIndex:"-1",href:"#funding-rate",children:e.jsx(r.div,{"data-autolink-icon":!0})})]}),`
`,e.jsx(r.p,{children:"Perpetual contracts pay funding between longs and shorts on a recurring schedule — this is the core mechanism that keeps perp prices aligned with spot."}),`
`,e.jsxs(r.p,{children:["The trade panel surfaces funding via the ",e.jsx(r.strong,{children:"funding rate modal"}),". It shows the current rate and which side is paying which. Sustained negative or positive funding has a meaningful effect on PnL over time."]}),`
`,e.jsxs(r.h2,{id:"execution-path",children:["Execution path",e.jsx(r.a,{"aria-hidden":"true",tabIndex:"-1",href:"#execution-path",children:e.jsx(r.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(r.p,{children:["All perps trades execute against Hyperliquid's API. Interstate is the interface; Hyperliquid is the venue. Your wallet and account are managed within Interstate, and your perps positions show up in ",e.jsx(r.a,{href:"https://interstate.trade/portfolio",children:"Portfolio"})," alongside spot."]}),`
`,e.jsxs(r.h2,{id:"wallet",children:["Wallet",e.jsx(r.a,{"aria-hidden":"true",tabIndex:"-1",href:"#wallet",children:e.jsx(r.div,{"data-autolink-icon":!0})})]}),`
`,e.jsx(r.p,{children:"Perpetuals use your primary Solana wallet — the one Turnkey provisions at signup, or a wallet you've imported. There is no separate perp wallet or deposit step on Interstate."}),`
`,e.jsxs(r.h2,{id:"where-this-differs-from-spot",children:["Where this differs from spot",e.jsx(r.a,{"aria-hidden":"true",tabIndex:"-1",href:"#where-this-differs-from-spot",children:e.jsx(r.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(r.table,{children:[e.jsx(r.thead,{children:e.jsxs(r.tr,{children:[e.jsx(r.th,{}),e.jsx(r.th,{children:"Spot"}),e.jsx(r.th,{children:"Perpetuals"})]})}),e.jsxs(r.tbody,{children:[e.jsxs(r.tr,{children:[e.jsx(r.td,{children:e.jsx(r.strong,{children:"Chain / venue"})}),e.jsx(r.td,{children:"Solana DEXs (Pump, Raydium, Meteora, etc)"}),e.jsx(r.td,{children:"Hyperliquid"})]}),e.jsxs(r.tr,{children:[e.jsx(r.td,{children:e.jsx(r.strong,{children:"Leverage"})}),e.jsx(r.td,{children:"1× only"}),e.jsx(r.td,{children:"Up to market-specific max"})]}),e.jsxs(r.tr,{children:[e.jsx(r.td,{children:e.jsx(r.strong,{children:"Order types"})}),e.jsx(r.td,{children:"Market, Limit (market-cap triggered)"}),e.jsx(r.td,{children:"Market, Limit (price)"})]}),e.jsxs(r.tr,{children:[e.jsx(r.td,{children:e.jsx(r.strong,{children:"Liquidation"})}),e.jsx(r.td,{children:"Not applicable"}),e.jsx(r.td,{children:"Yes — positions can be forcibly closed"})]}),e.jsxs(r.tr,{children:[e.jsx(r.td,{children:e.jsx(r.strong,{children:"Funding"})}),e.jsx(r.td,{children:"None"}),e.jsx(r.td,{children:"Yes"})]}),e.jsxs(r.tr,{children:[e.jsx(r.td,{children:e.jsx(r.strong,{children:"Chart"})}),e.jsx(r.td,{children:"Backend / Birdeye / Codex / Lightweight"}),e.jsx(r.td,{children:"TradingView widget"})]})]})]}),`
`,e.jsxs(r.h2,{id:"risk-to-understand",children:["Risk to understand",e.jsx(r.a,{"aria-hidden":"true",tabIndex:"-1",href:"#risk-to-understand",children:e.jsx(r.div,{"data-autolink-icon":!0})})]}),`
`,e.jsx(r.p,{children:"Perpetuals are a leveraged product. You can lose more than your entry size quickly."}),`
`,e.jsxs(r.ul,{children:[`
`,e.jsx(r.li,{children:"A 10× long gets liquidated on roughly a 10% adverse move."}),`
`,e.jsx(r.li,{children:"Funding payments accumulate over time and can flip a profitable position into a loss."}),`
`,e.jsx(r.li,{children:"Fees on entry + exit + funding stack. Account for all three when modeling PnL."}),`
`]}),`
`,e.jsxs(r.h2,{id:"rewards-on-perps",children:["Rewards on perps",e.jsx(r.a,{"aria-hidden":"true",tabIndex:"-1",href:"#rewards-on-perps",children:e.jsx(r.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(r.p,{children:["Perpetual trading does ",e.jsx(r.strong,{children:"not"})," currently earn SOL cashback like spot does. Spot cashback is specific to the Solana DEX fee structure. See the ",e.jsx(r.a,{href:"/credits",children:"Credits guide"})," for how Credits and cashback work in Airdrop Genesis."]}),`
`,e.jsxs(r.h2,{id:"read-next",children:["Read next",e.jsx(r.a,{"aria-hidden":"true",tabIndex:"-1",href:"#read-next",children:e.jsx(r.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(r.ul,{children:[`
`,e.jsx(r.li,{children:e.jsx(r.a,{href:"/trading/prediction-markets",children:"Prediction markets"})}),`
`,e.jsx(r.li,{children:e.jsx(r.a,{href:"/trading/solana-spot/overview",children:"Solana Spot overview"})}),`
`,e.jsx(r.li,{children:e.jsx(r.a,{href:"/getting-started/what-is-interstate",children:"What is Interstate"})}),`
`]})]})}function a(i={}){const{wrapper:r}={...t(),...i.components};return r?e.jsx(r,{...i,children:e.jsx(n,{...i})}):n(i)}export{a as default,s as frontmatter};
