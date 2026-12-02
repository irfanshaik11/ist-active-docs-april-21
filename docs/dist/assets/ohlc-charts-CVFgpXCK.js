import{u as t,j as e}from"./index-R9Jm-Ows.js";const i={title:"OHLC charts",description:"Interstate's candlestick charts — supported intervals, timeframes, the 1,500-point cap, and real-time candle streaming."};function s(r){const n={a:"a",code:"code",div:"div",h1:"h1",h2:"h2",header:"header",li:"li",p:"p",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...t(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(n.header,{children:e.jsxs(n.h1,{id:"ohlc-charts",children:["OHLC charts",e.jsx(n.a,{"aria-hidden":"true",tabIndex:"-1",href:"#ohlc-charts",children:e.jsx(n.div,{"data-autolink-icon":!0})})]})}),`
`,e.jsx(n.p,{children:"Every trade page on Interstate renders a candlestick chart for the token. Charts combine historical OHLC data with a real-time WebSocket stream so the current candle updates as trades land."}),`
`,e.jsxs(n.h2,{id:"supported-intervals",children:["Supported intervals",e.jsx(n.a,{"aria-hidden":"true",tabIndex:"-1",href:"#supported-intervals",children:e.jsx(n.div,{"data-autolink-icon":!0})})]}),`
`,e.jsx(n.p,{children:"Candle sizes you can select:"}),`
`,e.jsxs(n.p,{children:[e.jsx(n.code,{children:"1s"})," · ",e.jsx(n.code,{children:"5s"})," · ",e.jsx(n.code,{children:"15s"})," · ",e.jsx(n.code,{children:"30s"})," · ",e.jsx(n.code,{children:"1m"})," · ",e.jsx(n.code,{children:"5m"})," · ",e.jsx(n.code,{children:"15m"})," · ",e.jsx(n.code,{children:"30m"})," · ",e.jsx(n.code,{children:"1h"})," · ",e.jsx(n.code,{children:"4h"})," · ",e.jsx(n.code,{children:"1D"})," · ",e.jsx(n.code,{children:"1W"})]}),`
`,e.jsx(n.p,{children:"Shorter intervals are useful for launchpad trading and scalps; longer intervals for position context."}),`
`,e.jsxs(n.h2,{id:"supported-timeframes",children:["Supported timeframes",e.jsx(n.a,{"aria-hidden":"true",tabIndex:"-1",href:"#supported-timeframes",children:e.jsx(n.div,{"data-autolink-icon":!0})})]}),`
`,e.jsx(n.p,{children:"Historical windows you can load:"}),`
`,e.jsxs(n.p,{children:[e.jsx(n.code,{children:"1h"})," · ",e.jsx(n.code,{children:"4h"})," · ",e.jsx(n.code,{children:"24h"})," · ",e.jsx(n.code,{children:"7d"})," · ",e.jsx(n.code,{children:"30d"})," · ",e.jsx(n.code,{children:"90d"})," · ",e.jsx(n.code,{children:"180d"})," · ",e.jsx(n.code,{children:"365d"})]}),`
`,e.jsx(n.p,{children:"Up to one year of history is available where the token has been trading that long."}),`
`,e.jsxs(n.h2,{id:"the-1500-point-cap",children:["The 1,500-point cap",e.jsx(n.a,{"aria-hidden":"true",tabIndex:"-1",href:"#the-1500-point-cap",children:e.jsx(n.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(n.p,{children:["Every chart request is capped at ",e.jsx(n.strong,{children:"1,500 data points"}),". That's a hard limit — combinations that would exceed it return a descriptive error."]}),`
`,e.jsx(n.p,{children:"Practical coverage:"}),`
`,e.jsxs(n.table,{children:[e.jsx(n.thead,{children:e.jsxs(n.tr,{children:[e.jsx(n.th,{children:"Interval"}),e.jsx(n.th,{children:"Maximum coverage"})]})}),e.jsxs(n.tbody,{children:[e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"1s"}),e.jsx(n.td,{children:"~25 minutes"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"1m"}),e.jsx(n.td,{children:"~25 hours"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"5m"}),e.jsx(n.td,{children:"~5 days"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"1h"}),e.jsx(n.td,{children:"~62 days"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"1d"}),e.jsx(n.td,{children:"~4 years"})]})]})]}),`
`,e.jsx(n.p,{children:"If you ask for 1-second candles over 7 days, the request is rejected — that would be ~600,000 points."}),`
`,e.jsxs(n.h2,{id:"optimizetrue--automatic-shortening",children:[e.jsx(n.code,{children:"optimize=true"})," — automatic shortening",e.jsx(n.a,{"aria-hidden":"true",tabIndex:"-1",href:"#optimizetrue--automatic-shortening",children:e.jsx(n.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(n.p,{children:["Passing ",e.jsx(n.code,{children:"optimize=true"})," tells the chart service to shorten your requested timeframe automatically so the response stays under 1,500 points. Useful when you want the finest interval possible without manually doing the math."]}),`
`,e.jsxs(n.p,{children:["Example behavior: request 1-second candles over 24 hours with ",e.jsx(n.code,{children:"optimize=true"})," → the service returns the most recent ~25 minutes at 1-second resolution instead of rejecting the request."]}),`
`,e.jsxs(n.h2,{id:"real-time-candle-streaming",children:["Real-time candle streaming",e.jsx(n.a,{"aria-hidden":"true",tabIndex:"-1",href:"#real-time-candle-streaming",children:e.jsx(n.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(n.p,{children:["Charts are not static. A persistent WebSocket connection streams ",e.jsx(n.code,{children:"ohlc_update"})," messages as trades land:"]}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:["The ",e.jsx(n.strong,{children:"current candle"})," updates with every new trade — open, high, low, close, volume all change live"]}),`
`,e.jsx(n.li,{children:"When the candle's interval closes, a new candle is started and the closed one is finalized"}),`
`,e.jsx(n.li,{children:"Historical candles are loaded once on connect as a snapshot; afterwards only deltas are pushed"}),`
`]}),`
`,e.jsx(n.p,{children:"You can subscribe and unsubscribe from token pairs without reconnecting the WebSocket."}),`
`,e.jsxs(n.h2,{id:"candle-data",children:["Candle data",e.jsx(n.a,{"aria-hidden":"true",tabIndex:"-1",href:"#candle-data",children:e.jsx(n.div,{"data-autolink-icon":!0})})]}),`
`,e.jsx(n.p,{children:"Each bar in the response carries:"}),`
`,e.jsxs(n.table,{children:[e.jsx(n.thead,{children:e.jsxs(n.tr,{children:[e.jsx(n.th,{children:"Field"}),e.jsx(n.th,{children:"Meaning"})]})}),e.jsxs(n.tbody,{children:[e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.code,{children:"unix_time"})}),e.jsx(n.td,{children:"Timestamp in seconds"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.code,{children:"o"})}),e.jsx(n.td,{children:"Open price, USD"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.code,{children:"h"})}),e.jsx(n.td,{children:"High price, USD"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.code,{children:"l"})}),e.jsx(n.td,{children:"Low price, USD"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.code,{children:"c"})}),e.jsx(n.td,{children:"Close price, USD"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.code,{children:"v_usd"})}),e.jsx(n.td,{children:"Volume traded in that candle, USD"})]})]})]}),`
`,e.jsx(n.p,{children:"All prices are denominated in USD."}),`
`,e.jsxs(n.h2,{id:"how-to-read-launchpad-charts",children:["How to read launchpad charts",e.jsx(n.a,{"aria-hidden":"true",tabIndex:"-1",href:"#how-to-read-launchpad-charts",children:e.jsx(n.div,{"data-autolink-icon":!0})})]}),`
`,e.jsx(n.p,{children:"Early launchpad charts can look extreme. A few pointers:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:["The ",e.jsx(n.strong,{children:"1s"})," and ",e.jsx(n.strong,{children:"5s"})," intervals are most useful in the first minutes of a launch — longer intervals collapse early volatility into a single candle."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Wicks"})," often reflect bonding-curve trades across many quick buys; they're not always meaningful price rejection."]}),`
`,e.jsxs(n.li,{children:["Migration from the bonding curve to a permanent pool creates a ",e.jsx(n.strong,{children:"clean cut"})," in liquidity — the chart continues, but pricing is now AMM-based rather than curve-based. See ",e.jsx(n.a,{href:"/discovery/pulse-lifecycle",children:"Pulse lifecycle"}),"."]}),`
`]}),`
`,e.jsxs(n.h2,{id:"what-to-read-next",children:["What to read next",e.jsx(n.a,{"aria-hidden":"true",tabIndex:"-1",href:"#what-to-read-next",children:e.jsx(n.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.a,{href:"/discovery/token-analytics",children:"Token analytics"})," — the safety panel next to the chart"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.a,{href:"/discovery/top-traders-holders",children:"Top traders and holders"})," — who holds the token"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.a,{href:"/trading/solana-spot/market-orders",children:"Market orders"})," — executing against the chart"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.a,{href:"/discovery/pulse",children:"Pulse"})," — live feed where most of these charts start"]}),`
`]})]})}function a(r={}){const{wrapper:n}={...t(),...r.components};return n?e.jsx(n,{...r,children:e.jsx(s,{...r})}):s(r)}export{a as default,i as frontmatter};
