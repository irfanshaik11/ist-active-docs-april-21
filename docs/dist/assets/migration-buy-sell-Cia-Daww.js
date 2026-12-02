import{u as r,j as e}from"./index-R9Jm-Ows.js";const a={title:"Migration buy and sell",description:"Pump.fun and Meteora DBC tokens graduate to new pools. Interstate handles the migration automatically on both buys and sells."};function i(n){const t={a:"a",code:"code",div:"div",h1:"h1",h2:"h2",header:"header",li:"li",ol:"ol",p:"p",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...r(),...n.components};return e.jsxs(e.Fragment,{children:[e.jsx(t.header,{children:e.jsxs(t.h1,{id:"migration-buy-and-sell",children:["Migration buy and sell",e.jsx(t.a,{"aria-hidden":"true",tabIndex:"-1",href:"#migration-buy-and-sell",children:e.jsx(t.div,{"data-autolink-icon":!0})})]})}),`
`,e.jsx(t.p,{children:"When a token on a bonding curve (Pump.fun, Meteora DBC) hits its graduation threshold, liquidity migrates to a permanent pool — typically PumpSwap (for Pump.fun) or a Meteora AMM (for Meteora DBC). Trading on the old pool stops."}),`
`,e.jsx(t.p,{children:"Interstate handles this transparently."}),`
`,e.jsxs(t.h2,{id:"the-migrated-column-on-pulse",children:["The Migrated column on Pulse",e.jsx(t.a,{"aria-hidden":"true",tabIndex:"-1",href:"#the-migrated-column-on-pulse",children:e.jsx(t.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(t.p,{children:[e.jsx(t.a,{href:"https://interstate.trade/pulse",children:"Trenches (Pulse)"})," has three columns:"]}),`
`,e.jsxs(t.table,{children:[e.jsx(t.thead,{children:e.jsxs(t.tr,{children:[e.jsx(t.th,{children:"Column"}),e.jsx(t.th,{children:"What's in it"})]})}),e.jsxs(t.tbody,{children:[e.jsxs(t.tr,{children:[e.jsx(t.td,{children:e.jsx(t.strong,{children:"New"})}),e.jsx(t.td,{children:"Freshly launched tokens"})]}),e.jsxs(t.tr,{children:[e.jsx(t.td,{children:e.jsx(t.strong,{children:"Soon"})}),e.jsx(t.td,{children:'Tokens near their graduation threshold (formerly "Final Stretch")'})]}),e.jsxs(t.tr,{children:[e.jsx(t.td,{children:e.jsx(t.strong,{children:"Migrated"})}),e.jsx(t.td,{children:"Tokens whose pool has graduated"})]})]})]}),`
`,e.jsxs(t.p,{children:[`::: info Migration is an event, not a percentage
A token enters the `,e.jsx(t.strong,{children:"Migrated"})," column only after the on-chain migration event is detected by the indexer. The ",e.jsx(t.strong,{children:"Soon"}),` column threshold is a progress signal — it does not mean the token has migrated. Use the column the token is actually in.
:::`]}),`
`,e.jsxs(t.h2,{id:"quick-buy-on-migrated-tokens",children:["Quick-buy on migrated tokens",e.jsx(t.a,{"aria-hidden":"true",tabIndex:"-1",href:"#quick-buy-on-migrated-tokens",children:e.jsx(t.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(t.p,{children:["Quick-buy pills in the Migrated column route directly to the post-graduation pool. You don't select the pool — the backend reads ",e.jsx(t.code,{children:"migrated_pool_address"})," from the token metadata and uses it."]}),`
`,e.jsxs(t.h2,{id:"sell-fallback-if-a-pool-migrates-mid-session",children:["Sell fallback if a pool migrates mid-session",e.jsx(t.a,{"aria-hidden":"true",tabIndex:"-1",href:"#sell-fallback-if-a-pool-migrates-mid-session",children:e.jsx(t.div,{"data-autolink-icon":!0})})]}),`
`,e.jsx(t.p,{children:"You open a Pump.fun token. You hold it. Before you sell, the token graduates. You click sell."}),`
`,e.jsx(t.p,{children:"What happens:"}),`
`,e.jsxs(t.ol,{children:[`
`,e.jsx(t.li,{children:"The sell path checks the live pool address server-side."}),`
`,e.jsx(t.li,{children:"If the pool has migrated, the sell routes to the new pool automatically."}),`
`,e.jsxs(t.li,{children:["If the frontend was showing stale pool info, you see a toast: ",e.jsx(t.strong,{children:'"Pool has migrated. Refresh the page."'})]}),`
`]}),`
`,e.jsx(t.p,{children:"The sell still goes through using the correct pool. The toast tells you to refresh so the UI shows accurate live price and analytics data."}),`
`,e.jsxs(t.h2,{id:"where-graduated-tokens-live",children:["Where graduated tokens live",e.jsx(t.a,{"aria-hidden":"true",tabIndex:"-1",href:"#where-graduated-tokens-live",children:e.jsx(t.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(t.table,{children:[e.jsx(t.thead,{children:e.jsxs(t.tr,{children:[e.jsx(t.th,{children:"Source pool"}),e.jsx(t.th,{children:"Typical destination"})]})}),e.jsxs(t.tbody,{children:[e.jsxs(t.tr,{children:[e.jsx(t.td,{children:"Pump.fun bonding curve"}),e.jsxs(t.td,{children:[e.jsx(t.strong,{children:"PumpSwap"})," (PumpAmm)"]})]}),e.jsxs(t.tr,{children:[e.jsx(t.td,{children:"Meteora DBC"}),e.jsx(t.td,{children:e.jsx(t.strong,{children:"Meteora AMM V1 / V2 (CPAMM)"})})]})]})]}),`
`,e.jsx(t.p,{children:"If you try to trade a graduated bonding curve directly, you see a human-readable error pointing you to the migrated pool — this is rare in practice because Interstate auto-corrects."}),`
`,e.jsxs(t.h2,{id:"watchlist-and-pool-verification",children:["Watchlist and pool verification",e.jsx(t.a,{"aria-hidden":"true",tabIndex:"-1",href:"#watchlist-and-pool-verification",children:e.jsx(t.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(t.p,{children:["The watchlist quick-buy ",e.jsx(t.strong,{children:"re-verifies the live pool address before transacting"}),", so a token you bookmarked weeks ago still trades correctly even if its pool has since migrated."]}),`
`,e.jsxs(t.h2,{id:"limit-orders-on-tokens-that-may-migrate",children:["Limit orders on tokens that may migrate",e.jsx(t.a,{"aria-hidden":"true",tabIndex:"-1",href:"#limit-orders-on-tokens-that-may-migrate",children:e.jsx(t.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(t.p,{children:[e.jsx(t.a,{href:"/trading/solana-spot/limit-orders",children:"Limit orders"})," use whatever pool is active at trigger time, not at creation time. So a limit order placed pre-graduation will fill against the post-graduation pool if that's what's active when the market cap hits your target."]}),`
`,e.jsxs(t.h2,{id:"common-symptoms-of-a-migration-you-havent-noticed",children:["Common symptoms of a migration you haven't noticed",e.jsx(t.a,{"aria-hidden":"true",tabIndex:"-1",href:"#common-symptoms-of-a-migration-you-havent-noticed",children:e.jsx(t.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(t.ul,{children:[`
`,e.jsx(t.li,{children:"Price on the trade page looks frozen — chart isn't updating"}),`
`,e.jsx(t.li,{children:"A sell attempt returns a graduated-pool error"}),`
`,e.jsx(t.li,{children:"The token disappeared from the New or Soon column"}),`
`]}),`
`,e.jsx(t.p,{children:"Refresh the page. If the token migrated, it will show up in the Migrated column with the new pool wired up."}),`
`,e.jsxs(t.h2,{id:"read-next",children:["Read next",e.jsx(t.a,{"aria-hidden":"true",tabIndex:"-1",href:"#read-next",children:e.jsx(t.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(t.ul,{children:[`
`,e.jsx(t.li,{children:e.jsx(t.a,{href:"/trading/solana-spot/overview",children:"Solana Spot overview"})}),`
`,e.jsx(t.li,{children:e.jsx(t.a,{href:"/trading/solana-spot/pool-discovery",children:"Pool discovery"})}),`
`,e.jsx(t.li,{children:e.jsx(t.a,{href:"/trading/solana-spot/market-orders",children:"Market orders"})}),`
`,e.jsx(t.li,{children:e.jsx(t.a,{href:"/trading/solana-spot/quick-buy-presets",children:"Quick-buy presets"})}),`
`]})]})}function o(n={}){const{wrapper:t}={...r(),...n.components};return t?e.jsx(t,{...n,children:e.jsx(i,{...n})}):i(n)}export{o as default,a as frontmatter};
