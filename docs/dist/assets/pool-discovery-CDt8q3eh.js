import{u as o,j as e}from"./index-R9Jm-Ows.js";const s={title:"Pool discovery",description:"Interstate finds the active pool for every token automatically. Liquidity floor $50. Here is how it picks and what the error codes mean."};function i(r){const t={a:"a",code:"code",div:"div",h1:"h1",h2:"h2",header:"header",li:"li",ol:"ol",p:"p",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...o(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(t.header,{children:e.jsxs(t.h1,{id:"pool-discovery",children:["Pool discovery",e.jsx(t.a,{"aria-hidden":"true",tabIndex:"-1",href:"#pool-discovery",children:e.jsx(t.div,{"data-autolink-icon":!0})})]})}),`
`,e.jsx(t.p,{children:"You don't pick the pool. Interstate does."}),`
`,e.jsx(t.p,{children:"Every buy and sell on Solana runs through an automatic pool discovery step. It queries multiple data sources, finds an active pool with enough liquidity, and hands that pool to the trade executor."}),`
`,e.jsxs(t.h2,{id:"what-gets-checked",children:["What gets checked",e.jsx(t.a,{"aria-hidden":"true",tabIndex:"-1",href:"#what-gets-checked",children:e.jsx(t.div,{"data-autolink-icon":!0})})]}),`
`,e.jsx(t.p,{children:"When you submit a trade without specifying a pool:"}),`
`,e.jsxs(t.ol,{children:[`
`,e.jsxs(t.li,{children:["Interstate asks ",e.jsx(t.strong,{children:"DexScreener"})," for pairs on the token."]}),`
`,e.jsxs(t.li,{children:["It cross-references ",e.jsx(t.strong,{children:"Jupiter"})," for the best routable pool."]}),`
`,e.jsx(t.li,{children:"It filters out pools with liquidity below the floor."}),`
`,e.jsx(t.li,{children:"It picks the pool with the best combination of liquidity and protocol fit."}),`
`,e.jsx(t.li,{children:"Graduated or stale pools are auto-corrected to their live successors (Pump.fun → PumpSwap, Meteora DBC → Meteora AMM)."}),`
`]}),`
`,e.jsxs(t.h2,{id:"liquidity-floor",children:["Liquidity floor",e.jsx(t.a,{"aria-hidden":"true",tabIndex:"-1",href:"#liquidity-floor",children:e.jsx(t.div,{"data-autolink-icon":!0})})]}),`
`,e.jsx(t.table,{children:e.jsx(t.thead,{children:e.jsxs(t.tr,{children:[e.jsx(t.th,{children:"Minimum pool liquidity"}),e.jsx(t.th,{children:e.jsx(t.strong,{children:"~$50 USD"})})]})})}),`
`,e.jsx(t.p,{children:"Pools below this floor are excluded from automatic discovery. The reasoning: pools too thin for $50 to trade reliably are not worth executing against — slippage will be extreme and the trade will likely fail."}),`
`,e.jsxs(t.p,{children:["If you see a ",e.jsx(t.code,{children:"NO_ACTIVE_POOL"})," error on a token that clearly trades elsewhere, it usually means every pool Interstate found was under the floor."]}),`
`,e.jsxs(t.h2,{id:"protocols-checked",children:["Protocols checked",e.jsx(t.a,{"aria-hidden":"true",tabIndex:"-1",href:"#protocols-checked",children:e.jsx(t.div,{"data-autolink-icon":!0})})]}),`
`,e.jsx(t.p,{children:"All Solana DEX protocols Interstate supports are included in discovery:"}),`
`,e.jsxs(t.ul,{children:[`
`,e.jsx(t.li,{children:"Pump.fun bonding curve"}),`
`,e.jsx(t.li,{children:"PumpSwap (PumpAmm)"}),`
`,e.jsx(t.li,{children:"Raydium CPMM / CLMM / Launchpad"}),`
`,e.jsx(t.li,{children:"Meteora DBC / AMM V1 / AMM V2 (CPAMM) / DLMM"}),`
`,e.jsx(t.li,{children:"MoonShot"}),`
`]}),`
`,e.jsxs(t.h2,{id:"error-codes",children:["Error codes",e.jsx(t.a,{"aria-hidden":"true",tabIndex:"-1",href:"#error-codes",children:e.jsx(t.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(t.table,{children:[e.jsx(t.thead,{children:e.jsxs(t.tr,{children:[e.jsx(t.th,{children:"Code"}),e.jsx(t.th,{children:"Meaning"}),e.jsx(t.th,{children:"What to do"})]})}),e.jsxs(t.tbody,{children:[e.jsxs(t.tr,{children:[e.jsx(t.td,{children:e.jsx(t.code,{children:"NO_ACTIVE_POOL"})}),e.jsx(t.td,{children:"No pool above the $50 liquidity floor was found for this token"}),e.jsx(t.td,{children:"Wait a minute — a new pool may still be indexing. Or search for a different token."})]}),e.jsxs(t.tr,{children:[e.jsx(t.td,{children:e.jsx(t.code,{children:"POOL_GRADUATED"})}),e.jsx(t.td,{children:"The pool you (or the cached frontend state) tried to trade against has graduated to a new pool mid-request"}),e.jsx(t.td,{children:"Retry. Interstate auto-corrects — the retry should route to the new pool."})]})]})]}),`
`,e.jsx(t.p,{children:"You will see the human-readable version in your trade error toast."}),`
`,e.jsxs(t.h2,{id:"when-discovery-is-skipped",children:["When discovery is skipped",e.jsx(t.a,{"aria-hidden":"true",tabIndex:"-1",href:"#when-discovery-is-skipped",children:e.jsx(t.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(t.p,{children:["If you or the frontend passes an explicit ",e.jsx(t.code,{children:"poolAddress"}),", Interstate uses it directly — discovery is skipped. This is how the Migrated column on Pulse, the watchlist, and the limit-order worker operate: they already know the correct pool and pass it through."]}),`
`,e.jsx(t.p,{children:"If the explicit pool turns out to be invalid (graduated, removed, etc), the backend falls back to discovery."}),`
`,e.jsxs(t.h2,{id:"why-the-pool-might-not-be-what-you-expect",children:["Why the pool might not be what you expect",e.jsx(t.a,{"aria-hidden":"true",tabIndex:"-1",href:"#why-the-pool-might-not-be-what-you-expect",children:e.jsx(t.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(t.ul,{children:[`
`,e.jsxs(t.li,{children:[e.jsx(t.strong,{children:"Pump.fun pre-graduation"}),' — you trade the bonding curve, not a DEX pool. The "pool" is the curve contract.']}),`
`,e.jsxs(t.li,{children:[e.jsx(t.strong,{children:"Post-graduation"})," — the same token now trades on PumpSwap or Raydium. The bonding curve rejects trades."]}),`
`,e.jsxs(t.li,{children:[e.jsx(t.strong,{children:"Multi-pool tokens"})," — a token may have pools on both Raydium and Meteora. Interstate picks the one with better liquidity."]}),`
`,e.jsxs(t.li,{children:[e.jsx(t.strong,{children:"Fresh launches"})," — pool may only be indexed on one data source for the first few seconds."]}),`
`]}),`
`,e.jsxs(t.h2,{id:"watchlist-pool-verification",children:["Watchlist pool verification",e.jsx(t.a,{"aria-hidden":"true",tabIndex:"-1",href:"#watchlist-pool-verification",children:e.jsx(t.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(t.p,{children:["The watchlist quick-buy re-verifies the live pool before every trade, so a bookmarked token still trades correctly even after its pool has migrated. See ",e.jsx(t.a,{href:"/trading/solana-spot/migration-buy-sell",children:"Migration buy and sell"}),"."]}),`
`,e.jsxs(t.h2,{id:"what-this-means-for-limit-orders",children:["What this means for limit orders",e.jsx(t.a,{"aria-hidden":"true",tabIndex:"-1",href:"#what-this-means-for-limit-orders",children:e.jsx(t.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(t.p,{children:[e.jsx(t.a,{href:"/trading/solana-spot/limit-orders",children:"Limit orders"})," run discovery at ",e.jsx(t.strong,{children:"execution time"}),", not creation time. A limit order placed pre-graduation will route to the post-graduation pool if that's what's live when the market cap trigger fires."]}),`
`,e.jsxs(t.h2,{id:"read-next",children:["Read next",e.jsx(t.a,{"aria-hidden":"true",tabIndex:"-1",href:"#read-next",children:e.jsx(t.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(t.ul,{children:[`
`,e.jsx(t.li,{children:e.jsx(t.a,{href:"/trading/solana-spot/overview",children:"Solana Spot overview"})}),`
`,e.jsx(t.li,{children:e.jsx(t.a,{href:"/trading/solana-spot/market-orders",children:"Market orders"})}),`
`,e.jsx(t.li,{children:e.jsx(t.a,{href:"/trading/solana-spot/migration-buy-sell",children:"Migration buy and sell"})}),`
`,e.jsx(t.li,{children:e.jsx(t.a,{href:"/trading/solana-spot/limit-orders",children:"Limit orders"})}),`
`]})]})}function d(r={}){const{wrapper:t}={...o(),...r.components};return t?e.jsx(t,{...r,children:e.jsx(i,{...r})}):i(r)}export{d as default,s as frontmatter};
