import{u as s,j as e}from"./index-R9Jm-Ows.js";const a={title:"Historical trades",description:"Query past trades for your watched wallets. 90-day window, up to 500 rows per request."};function i(n){const t={a:"a",div:"div",h1:"h1",h2:"h2",header:"header",li:"li",p:"p",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...s(),...n.components};return e.jsxs(e.Fragment,{children:[e.jsx(t.header,{children:e.jsxs(t.h1,{id:"historical-trades",children:["Historical trades",e.jsx(t.a,{"aria-hidden":"true",tabIndex:"-1",href:"#historical-trades",children:e.jsx(t.div,{"data-autolink-icon":!0})})]})}),`
`,e.jsx(t.p,{children:"The live feed is best-effort — events older than 30 seconds at ingest go straight to history without a live push. History is the source of truth."}),`
`,e.jsxs(t.h2,{id:"window",children:["Window",e.jsx(t.a,{"aria-hidden":"true",tabIndex:"-1",href:"#window",children:e.jsx(t.div,{"data-autolink-icon":!0})})]}),`
`,e.jsx(t.p,{children:`| Default look-back | 90 days |
| Maximum window | 90 days |`}),`
`,e.jsx(t.p,{children:"You can narrow the window client-side when querying, but 90 days is the outer limit. Older events may be pruned."}),`
`,e.jsxs(t.h2,{id:"row-limits",children:["Row limits",e.jsx(t.a,{"aria-hidden":"true",tabIndex:"-1",href:"#row-limits",children:e.jsx(t.div,{"data-autolink-icon":!0})})]}),`
`,e.jsx(t.p,{children:`| Default rows per request | 50 |
| Maximum rows per request | 500 |`}),`
`,e.jsx(t.p,{children:"If you need more than 500 events, paginate by narrowing the window (e.g., query one week at a time)."}),`
`,e.jsxs(t.h2,{id:"what-each-row-contains",children:["What each row contains",e.jsx(t.a,{"aria-hidden":"true",tabIndex:"-1",href:"#what-each-row-contains",children:e.jsx(t.div,{"data-autolink-icon":!0})})]}),`
`,e.jsx(t.p,{children:"Same shape as the live feed:"}),`
`,e.jsxs(t.table,{children:[e.jsx(t.thead,{children:e.jsxs(t.tr,{children:[e.jsx(t.th,{children:"Field"}),e.jsx(t.th,{children:"Notes"})]})}),e.jsxs(t.tbody,{children:[e.jsxs(t.tr,{children:[e.jsx(t.td,{children:"Wallet address"}),e.jsx(t.td,{children:"The watched wallet"})]}),e.jsxs(t.tr,{children:[e.jsx(t.td,{children:"Side"}),e.jsx(t.td,{children:"Buy or sell"})]}),e.jsxs(t.tr,{children:[e.jsx(t.td,{children:"Token mint, symbol, name"}),e.jsx(t.td,{children:"Enriched from cached metadata"})]}),e.jsxs(t.tr,{children:[e.jsx(t.td,{children:"Amounts"}),e.jsx(t.td,{children:"Token amount + SOL / USDC moved"})]}),e.jsxs(t.tr,{children:[e.jsx(t.td,{children:"Price (USD)"}),e.jsx(t.td,{children:"At the time of the swap"})]}),e.jsxs(t.tr,{children:[e.jsx(t.td,{children:"Market cap (USD)"}),e.jsx(t.td,{children:"At the time of the swap"})]}),e.jsxs(t.tr,{children:[e.jsx(t.td,{children:"Tx signature"}),e.jsx(t.td,{children:"Solscan-linkable"})]}),e.jsxs(t.tr,{children:[e.jsx(t.td,{children:"Timestamp"}),e.jsx(t.td,{children:"On-chain timestamp, not ingest time"})]})]})]}),`
`,e.jsx(t.p,{children:"Sorted newest-first."}),`
`,e.jsxs(t.h2,{id:"how-its-served",children:["How it's served",e.jsx(t.a,{"aria-hidden":"true",tabIndex:"-1",href:"#how-its-served",children:e.jsx(t.div,{"data-autolink-icon":!0})})]}),`
`,e.jsx(t.p,{children:"Results are merged from a short-lived in-memory cache and the persistent event store. Repeat queries for the same wallet and window return quickly; fresh queries hit the store."}),`
`,e.jsxs(t.p,{children:["Because the live feed is filtered by a 30-second window but the store records everything, ",e.jsx(t.strong,{children:"history can contain events that never fired live"}),". This is expected."]}),`
`,e.jsxs(t.h2,{id:"backfill-on-wallet-add",children:["Backfill on wallet add",e.jsx(t.a,{"aria-hidden":"true",tabIndex:"-1",href:"#backfill-on-wallet-add",children:e.jsx(t.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(t.p,{children:["When you add a new wallet, Interstate kicks off a backfill that pulls roughly the ",e.jsx(t.strong,{children:"last 10 transactions"})," for that wallet. You can start scanning history immediately after adding."]}),`
`,e.jsxs(t.ul,{children:[`
`,e.jsx(t.li,{children:"Backfill runs in the background and usually completes within a minute."}),`
`,e.jsx(t.li,{children:"If the wallet was recently inactive, history may be sparse until new events arrive."}),`
`]}),`
`,e.jsxs(t.h2,{id:"muted-wallets",children:["Muted wallets",e.jsx(t.a,{"aria-hidden":"true",tabIndex:"-1",href:"#muted-wallets",children:e.jsx(t.div,{"data-autolink-icon":!0})})]}),`
`,e.jsx(t.p,{children:"Events from muted wallets are stored and queryable in history exactly like events from unmuted wallets. Muting only suppresses the live push."}),`
`,e.jsxs(t.h2,{id:"multi-wallet-queries",children:["Multi-wallet queries",e.jsx(t.a,{"aria-hidden":"true",tabIndex:"-1",href:"#multi-wallet-queries",children:e.jsx(t.div,{"data-autolink-icon":!0})})]}),`
`,e.jsx(t.p,{children:"You can query across multiple wallets in one request. The response merges events from all requested wallets and sorts by timestamp. Row limits apply to the merged result, not per wallet."}),`
`,e.jsx(t.p,{children:"For a wide scan (say, 50 smart-money wallets over 30 days), expect results to be dominated by the most active wallets in the set."}),`
`,e.jsxs(t.h2,{id:"time-zones",children:["Time zones",e.jsx(t.a,{"aria-hidden":"true",tabIndex:"-1",href:"#time-zones",children:e.jsx(t.div,{"data-autolink-icon":!0})})]}),`
`,e.jsx(t.p,{children:"Timestamps are stored and returned as Unix epoch milliseconds. The UI displays them in your local browser time zone. On-chain timestamp is authoritative; ingest time is not shown."}),`
`,e.jsxs(t.h2,{id:"what-history-doesnt-include",children:["What history doesn't include",e.jsx(t.a,{"aria-hidden":"true",tabIndex:"-1",href:"#what-history-doesnt-include",children:e.jsx(t.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(t.ul,{children:[`
`,e.jsxs(t.li,{children:[e.jsx(t.strong,{children:"Transfers that aren't swaps."})," Plain sends don't appear."]}),`
`,e.jsxs(t.li,{children:[e.jsx(t.strong,{children:"Failed transactions."})," Only successful, parsed swaps are stored."]}),`
`,e.jsxs(t.li,{children:[e.jsx(t.strong,{children:"Private transactions."})," Anything that didn't hit a DEX Interstate indexes won't appear."]}),`
`,e.jsxs(t.li,{children:[e.jsx(t.strong,{children:"PnL calculations for the watched wallet."})," History is a list of swaps, not a computed performance view."]}),`
`]}),`
`,e.jsxs(t.h2,{id:"working-from-history",children:["Working from history",e.jsx(t.a,{"aria-hidden":"true",tabIndex:"-1",href:"#working-from-history",children:e.jsx(t.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(t.p,{children:["Historical trades pair well with ",e.jsx(t.a,{href:"/discovery/token-analytics",children:"Token analytics"})," — pick a swap a watched wallet made last week, open the token's trade page, and review the safety metrics before deciding whether to buy now."]}),`
`,e.jsxs(t.h2,{id:"troubleshooting",children:["Troubleshooting",e.jsx(t.a,{"aria-hidden":"true",tabIndex:"-1",href:"#troubleshooting",children:e.jsx(t.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(t.p,{children:[e.jsx(t.strong,{children:"Empty history for a wallet I just added."}),`
Backfill is still running, or the wallet has had no recent activity in the indexed DEXes. Wait ~60 seconds and query again.`]}),`
`,e.jsxs(t.p,{children:[e.jsx(t.strong,{children:"Row counts capped at 50."}),`
That's the default page size. Pass a larger limit (up to 500) if the client exposes it.`]}),`
`,e.jsxs(t.p,{children:[e.jsx(t.strong,{children:"Events older than 90 days missing."}),`
Outside the retention window. Not recoverable.`]}),`
`,e.jsxs(t.h2,{id:"what-to-read-next",children:["What to read next",e.jsx(t.a,{"aria-hidden":"true",tabIndex:"-1",href:"#what-to-read-next",children:e.jsx(t.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(t.ul,{children:[`
`,e.jsxs(t.li,{children:[e.jsx(t.a,{href:"/monitors/live-feed-mechanics",children:"Live feed mechanics"})," — why live and history can diverge"]}),`
`,e.jsxs(t.li,{children:[e.jsx(t.a,{href:"/monitors/wallet-tracker-overview",children:"Wallet Tracker overview"})," — feed structure"]}),`
`,e.jsxs(t.li,{children:[e.jsx(t.a,{href:"/discovery/token-analytics",children:"Token analytics"})," — safety metrics for tokens in the history feed"]}),`
`]})]})}function d(n={}){const{wrapper:t}={...s(),...n.components};return t?e.jsx(t,{...n,children:e.jsx(i,{...n})}):i(n)}export{d as default,a as frontmatter};
