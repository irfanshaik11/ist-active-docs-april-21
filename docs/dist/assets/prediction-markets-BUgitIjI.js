import{u as i,j as e}from"./index-R9Jm-Ows.js";const s={title:"Prediction markets",description:"Trade YES/NO on Polymarket events through Interstate. Live order book, price history, holder data, comments."};function t(n){const r={a:"a",code:"code",div:"div",h1:"h1",h2:"h2",header:"header",li:"li",ol:"ol",p:"p",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...i(),...n.components};return e.jsxs(e.Fragment,{children:[e.jsx(r.header,{children:e.jsxs(r.h1,{id:"prediction-markets",children:["Prediction markets",e.jsx(r.a,{"aria-hidden":"true",tabIndex:"-1",href:"#prediction-markets",children:e.jsx(r.div,{"data-autolink-icon":!0})})]})}),`
`,e.jsxs(r.p,{children:["Interstate integrates ",e.jsx(r.strong,{children:"Polymarket"})," for event-based YES/NO markets, routed via DFlow for swap execution."]}),`
`,e.jsxs(r.h2,{id:"where-to-trade",children:["Where to trade",e.jsx(r.a,{"aria-hidden":"true",tabIndex:"-1",href:"#where-to-trade",children:e.jsx(r.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(r.table,{children:[e.jsx(r.thead,{children:e.jsxs(r.tr,{children:[e.jsx(r.th,{children:"Route"}),e.jsx(r.th,{children:"Page"})]})}),e.jsxs(r.tbody,{children:[e.jsxs(r.tr,{children:[e.jsx(r.td,{children:"Market index"}),e.jsx(r.td,{children:e.jsx(r.code,{children:"interstate.trade/predictions"})})]}),e.jsxs(r.tr,{children:[e.jsx(r.td,{children:"Individual market"}),e.jsx(r.td,{children:e.jsx(r.code,{children:"interstate.trade/predictions/[ticker]"})})]})]})]}),`
`,e.jsx(r.p,{children:"From Predictions you can browse markets by category, see trending events, and click into any market to trade."}),`
`,e.jsxs(r.h2,{id:"whats-on-a-market-page",children:["What's on a market page",e.jsx(r.a,{"aria-hidden":"true",tabIndex:"-1",href:"#whats-on-a-market-page",children:e.jsx(r.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(r.ul,{children:[`
`,e.jsxs(r.li,{children:[e.jsx(r.strong,{children:"YES / NO"})," trade panel"]}),`
`,e.jsxs(r.li,{children:[`
`,e.jsx(r.strong,{children:"Live order book"}),`
`]}),`
`,e.jsxs(r.li,{children:[`
`,e.jsx(r.strong,{children:"Price history chart"}),`
`]}),`
`,e.jsxs(r.li,{children:[e.jsx(r.strong,{children:"Holders"})," — top positions in the market"]}),`
`,e.jsxs(r.li,{children:[e.jsx(r.strong,{children:"Comments"})," — social stream per market"]}),`
`,e.jsxs(r.li,{children:[e.jsx(r.strong,{children:"Activity feed"})," — recent trades in this market"]}),`
`,e.jsxs(r.li,{children:[e.jsx(r.strong,{children:"AI insights drawer"})," (where available) — summary narrative"]}),`
`]}),`
`,e.jsxs(r.h2,{id:"requires-a-polygon-wallet",children:["Requires a Polygon wallet",e.jsx(r.a,{"aria-hidden":"true",tabIndex:"-1",href:"#requires-a-polygon-wallet",children:e.jsx(r.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(r.p,{children:[`::: warning Polymarket runs on Polygon
Polymarket is a Polygon-based product. Trading requires a `,e.jsx(r.strong,{children:"Polygon wallet"}),` — the Polygon Wallet Card surfaces this in the UI. Your Solana wallet is not used for Polymarket trades.
:::`]}),`
`,e.jsx(r.p,{children:"When you open a predictions market for the first time, the UI walks you through wiring up your Polygon wallet."}),`
`,e.jsxs(r.h2,{id:"how-a-trade-places",children:["How a trade places",e.jsx(r.a,{"aria-hidden":"true",tabIndex:"-1",href:"#how-a-trade-places",children:e.jsx(r.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(r.ol,{children:[`
`,e.jsx(r.li,{children:"Pick YES or NO."}),`
`,e.jsx(r.li,{children:"Enter an amount."}),`
`,e.jsx(r.li,{children:"Review the price (price = implied probability)."}),`
`,e.jsx(r.li,{children:"Confirm."}),`
`]}),`
`,e.jsxs(r.p,{children:["Swap execution routes through ",e.jsx(r.strong,{children:"DFlow"}),". You receive outcome tokens (YES or NO shares) that redeem for $1 each if the market resolves in your favor, $0 if not."]}),`
`,e.jsxs(r.h2,{id:"positions-and-portfolio",children:["Positions and portfolio",e.jsx(r.a,{"aria-hidden":"true",tabIndex:"-1",href:"#positions-and-portfolio",children:e.jsx(r.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(r.p,{children:["Your prediction positions show up in ",e.jsx(r.a,{href:"https://interstate.trade/portfolio",children:"Portfolio"})," alongside spot and perps. Portfolio displays:"]}),`
`,e.jsxs(r.ul,{children:[`
`,e.jsx(r.li,{children:"Market and outcome (YES / NO)"}),`
`,e.jsx(r.li,{children:"Entry price and quantity"}),`
`,e.jsx(r.li,{children:"Current price"}),`
`,e.jsx(r.li,{children:"Unrealized PnL"}),`
`]}),`
`,e.jsxs(r.h2,{id:"market-resolution",children:["Market resolution",e.jsx(r.a,{"aria-hidden":"true",tabIndex:"-1",href:"#market-resolution",children:e.jsx(r.div,{"data-autolink-icon":!0})})]}),`
`,e.jsx(r.p,{children:"When a market resolves, winning outcome tokens redeem at $1 each. Losing tokens go to $0. You don't manually close the position — resolution is handled by Polymarket."}),`
`,e.jsxs(r.h2,{id:"ai-generated-markets-experimental",children:["AI-generated markets (experimental)",e.jsx(r.a,{"aria-hidden":"true",tabIndex:"-1",href:"#ai-generated-markets-experimental",children:e.jsx(r.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(r.p,{children:["Interstate also embeds ",e.jsx(r.strong,{children:"Talarion"}),", an experimental tool for AI-generated prediction markets. Talarion markets appear on the Predictions index alongside Polymarket events."]}),`
`,e.jsx(r.p,{children:`::: info Experimental
Talarion markets are a beta surface. Treat them as experimental — liquidity, resolution, and feature coverage may differ from standard Polymarket events.
:::`}),`
`,e.jsxs(r.h2,{id:"rewards-on-prediction-trades",children:["Rewards on prediction trades",e.jsx(r.a,{"aria-hidden":"true",tabIndex:"-1",href:"#rewards-on-prediction-trades",children:e.jsx(r.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(r.p,{children:["Prediction market trades earn ",e.jsx(r.strong,{children:"Credits"})," toward your Airdrop Genesis rank, exactly like spot trades:"]}),`
`,e.jsxs(r.ul,{children:[`
`,e.jsx(r.li,{children:"Volume counts toward lifetime Credits and rank-ups"}),`
`,e.jsx(r.li,{children:"Rank multiplier (up to 4× at Titan) applies"}),`
`,e.jsxs(r.li,{children:["Prediction trades have their own ",e.jsx(r.strong,{children:"daily and seasonal quest tracks"})," — separate from spot"]}),`
`,e.jsx(r.li,{children:"Streaks count: a prediction trade keeps your daily streak alive"}),`
`]}),`
`,e.jsxs(r.p,{children:["One thing to know: ",e.jsx(r.strong,{children:"SOL cashback applies to spot trades only"}),". Prediction markets have a different fee structure and are rewarded via the prediction quest tracks instead. See the ",e.jsx(r.a,{href:"/credits",children:"Credits guide"})," for the full mechanics."]}),`
`,e.jsxs(r.h2,{id:"live-data",children:["Live data",e.jsx(r.a,{"aria-hidden":"true",tabIndex:"-1",href:"#live-data",children:e.jsx(r.div,{"data-autolink-icon":!0})})]}),`
`,e.jsx(r.p,{children:"Prices, order book, and activity update live via WebSocket. The page does not need to be refreshed to see new trades or price moves."}),`
`,e.jsxs(r.h2,{id:"read-next",children:["Read next",e.jsx(r.a,{"aria-hidden":"true",tabIndex:"-1",href:"#read-next",children:e.jsx(r.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(r.ul,{children:[`
`,e.jsx(r.li,{children:e.jsx(r.a,{href:"/trading/perpetuals",children:"Perpetuals"})}),`
`,e.jsx(r.li,{children:e.jsx(r.a,{href:"/trading/solana-spot/overview",children:"Solana Spot overview"})}),`
`,e.jsx(r.li,{children:e.jsx(r.a,{href:"/credits",children:"How Credits, Ranks & Rewards work"})}),`
`,e.jsx(r.li,{children:e.jsx(r.a,{href:"/getting-started/what-is-interstate",children:"What is Interstate"})}),`
`]})]})}function d(n={}){const{wrapper:r}={...i(),...n.components};return r?e.jsx(r,{...n,children:e.jsx(t,{...n})}):t(n)}export{d as default,s as frontmatter};
