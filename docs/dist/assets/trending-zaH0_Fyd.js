import{u as s,j as e}from"./index-R9Jm-Ows.js";const d={title:"Trending",description:"How Interstate ranks trending tokens — weights, time windows, and the blacklist."};function t(r){const n={a:"a",div:"div",h1:"h1",h2:"h2",header:"header",li:"li",ol:"ol",p:"p",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...s(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(n.header,{children:e.jsxs(n.h1,{id:"trending",children:["Trending",e.jsx(n.a,{"aria-hidden":"true",tabIndex:"-1",href:"#trending",children:e.jsx(n.div,{"data-autolink-icon":!0})})]})}),`
`,e.jsxs(n.p,{children:["The Trending tab on ",e.jsx(n.a,{href:"/discovery/discover-tabs",children:"Discover"})," is Interstate's own momentum ranking. It combines several live trading signals into a single score. You can view the ranking over four windows: ",e.jsx(n.strong,{children:"1 minute"}),", ",e.jsx(n.strong,{children:"5 minutes"}),", ",e.jsx(n.strong,{children:"30 minutes"})," and ",e.jsx(n.strong,{children:"1 hour"})," (the default)."]}),`
`,e.jsxs(n.h2,{id:"score-weights",children:["Score weights",e.jsx(n.a,{"aria-hidden":"true",tabIndex:"-1",href:"#score-weights",children:e.jsx(n.div,{"data-autolink-icon":!0})})]}),`
`,e.jsx(n.p,{children:"Every ranked token gets a score computed from the following signals:"}),`
`,e.jsxs(n.table,{children:[e.jsx(n.thead,{children:e.jsxs(n.tr,{children:[e.jsx(n.th,{children:"Signal"}),e.jsx(n.th,{children:"Weight"}),e.jsx(n.th,{children:"Window"})]})}),e.jsxs(n.tbody,{children:[e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Volume (USD)"}),e.jsx(n.td,{children:"50%"}),e.jsx(n.td,{children:"5 minutes"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Transaction count"}),e.jsx(n.td,{children:"20%"}),e.jsx(n.td,{children:"5 minutes"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Price change"}),e.jsx(n.td,{children:"20%"}),e.jsx(n.td,{children:"5 minutes"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Volume growth (momentum)"}),e.jsx(n.td,{children:"10%"}),e.jsx(n.td,{children:"5 minutes"})]})]})]}),`
`,e.jsx(n.p,{children:`Volume dominates. Raw traded USD matters more than anything else in the score. Transaction count and price change pull similar weight — a token that's moving with many distinct trades ranks higher than a token with the same volume in a handful of large trades. Volume growth is the smallest factor but it's what separates "big" from "accelerating."`}),`
`,e.jsxs(n.h2,{id:"time-windows",children:["Time windows",e.jsx(n.a,{"aria-hidden":"true",tabIndex:"-1",href:"#time-windows",children:e.jsx(n.div,{"data-autolink-icon":!0})})]}),`
`,e.jsx(n.p,{children:"The ranked lists can be viewed over four windows:"}),`
`,e.jsxs(n.table,{children:[e.jsx(n.thead,{children:e.jsxs(n.tr,{children:[e.jsx(n.th,{children:"Timeframe"}),e.jsx(n.th,{children:"Use it for"})]})}),e.jsxs(n.tbody,{children:[e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"1m"})}),e.jsx(n.td,{children:"The very latest moves."})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"5m"})}),e.jsx(n.td,{children:"Hottest right now. Short-lived pumps, fresh momentum."})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"30m"})}),e.jsx(n.td,{children:"Runners that have held up for a while."})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"1h"})}),e.jsx(n.td,{children:"Consistent runners. The default window."})]})]})]}),`
`,e.jsx(n.p,{children:"Switching timeframes changes which tokens are near the top. A token can rank #1 on 5m and not appear on 1h, and vice versa."}),`
`,e.jsxs(n.h2,{id:"why-one-token-outranks-another",children:["Why one token outranks another",e.jsx(n.a,{"aria-hidden":"true",tabIndex:"-1",href:"#why-one-token-outranks-another",children:e.jsx(n.div,{"data-autolink-icon":!0})})]}),`
`,e.jsx(n.p,{children:"A token ranks higher when it has more buy/sell volume, more unique transactions, a stronger positive price move, and faster volume acceleration relative to its own recent baseline."}),`
`,e.jsx(n.p,{children:"Two useful intuitions:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"High absolute volume with flat growth"})," loses rank to a smaller token that's accelerating rapidly."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Big single trades"})," contribute less than many small trades that add up to the same volume — transaction count matters."]}),`
`]}),`
`,e.jsxs(n.h2,{id:"update-cadence",children:["Update cadence",e.jsx(n.a,{"aria-hidden":"true",tabIndex:"-1",href:"#update-cadence",children:e.jsx(n.div,{"data-autolink-icon":!0})})]}),`
`,e.jsx(n.p,{children:"Scores refresh every few seconds. Ranks that change are pushed to the UI over WebSocket, so you don't need to reload the page. Names, prices, market caps, and liquidity are refreshed inline."}),`
`,e.jsx(n.p,{children:"Each rank entry is enriched with:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"Name, symbol, logo, contract address"}),`
`,e.jsx(n.li,{children:"Current price, market cap, liquidity"}),`
`,e.jsx(n.li,{children:"Holder count"}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Safety signals"})," — sniper %, insider %, dev %, top-10 %, bundle %. See ",e.jsx(n.a,{href:"/discovery/token-analytics",children:"token analytics"}),"."]}),`
`]}),`
`,e.jsxs(n.h2,{id:"blacklist",children:["Blacklist",e.jsx(n.a,{"aria-hidden":"true",tabIndex:"-1",href:"#blacklist",children:e.jsx(n.div,{"data-autolink-icon":!0})})]}),`
`,e.jsx(n.p,{children:"A hardcoded blacklist removes:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Wrapped SOL"})," (wSOL) — it would otherwise dominate by volume"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Known spam / wash-traded tokens"})," identified by the indexer"]}),`
`]}),`
`,e.jsx(n.p,{children:"Blacklist results never appear in Trending, regardless of score."}),`
`,e.jsxs(n.h2,{id:"working-from-trending",children:["Working from Trending",e.jsx(n.a,{"aria-hidden":"true",tabIndex:"-1",href:"#working-from-trending",children:e.jsx(n.div,{"data-autolink-icon":!0})})]}),`
`,e.jsx(n.p,{children:"Typical flow:"}),`
`,e.jsxs(n.ol,{children:[`
`,e.jsxs(n.li,{children:["Pick a window (",e.jsx(n.strong,{children:"1m"}),"/",e.jsx(n.strong,{children:"5m"})," for scalps, ",e.jsx(n.strong,{children:"30m"}),"/",e.jsx(n.strong,{children:"1h"})," for runners)."]}),`
`,e.jsx(n.li,{children:"Scan the top rows for names, safety indicators, and recent price moves."}),`
`,e.jsxs(n.li,{children:["Click a row to open the full ",e.jsx(n.a,{href:"/getting-started/first-trade",children:"trade page"})," — chart, analytics panel, trade history."]}),`
`,e.jsxs(n.li,{children:["Quick-buy directly from the row using your active ",e.jsx(n.a,{href:"/trading/solana-spot/quick-buy-presets",children:"preset"})," if you don't need a chart."]}),`
`]}),`
`,e.jsxs(n.h2,{id:"what-to-read-next",children:["What to read next",e.jsx(n.a,{"aria-hidden":"true",tabIndex:"-1",href:"#what-to-read-next",children:e.jsx(n.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.a,{href:"/discovery/token-analytics",children:"Token analytics"})," — the safety signals on each row"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.a,{href:"/discovery/ohlc-charts",children:"OHLC charts"})," — the chart you see after clicking a row"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.a,{href:"/trading/solana-spot/market-orders",children:"Market orders"})," — executing the buy"]}),`
`]})]})}function a(r={}){const{wrapper:n}={...s(),...r.components};return n?e.jsx(n,{...r,children:e.jsx(t,{...r})}):t(r)}export{a as default,d as frontmatter};
