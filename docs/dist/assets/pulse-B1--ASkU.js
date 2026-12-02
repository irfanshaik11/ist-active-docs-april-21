import{u as s,j as e}from"./index-R9Jm-Ows.js";const a={title:"Pulse",description:"Pulse is Interstate's real-time feed of Solana launchpad tokens, organized into New, Final Stretch, and Migrated columns."};function r(t){const n={a:"a",code:"code",div:"div",h1:"h1",h2:"h2",header:"header",li:"li",ol:"ol",p:"p",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...s(),...t.components};return e.jsxs(e.Fragment,{children:[e.jsx(n.header,{children:e.jsxs(n.h1,{id:"pulse",children:["Pulse",e.jsx(n.a,{"aria-hidden":"true",tabIndex:"-1",href:"#pulse",children:e.jsx(n.div,{"data-autolink-icon":!0})})]})}),`
`,e.jsx(n.p,{children:"Pulse is a live stream of Solana launchpad tokens. It shows every token that is currently launching, graduating, or freshly migrated — with prices, market caps, liquidity, bonding progress, and trade counts updating continuously."}),`
`,e.jsxs(n.p,{children:["Open it at ",e.jsx(n.a,{href:"https://interstate.trade/pulse",children:"interstate.trade/pulse"})," or as a slide-out panel from any trade page."]}),`
`,e.jsxs(n.h2,{id:"the-three-columns",children:["The three columns",e.jsx(n.a,{"aria-hidden":"true",tabIndex:"-1",href:"#the-three-columns",children:e.jsx(n.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(n.table,{children:[e.jsx(n.thead,{children:e.jsxs(n.tr,{children:[e.jsx(n.th,{children:"Column"}),e.jsx(n.th,{children:"What it shows"})]})}),e.jsxs(n.tbody,{children:[e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"New"})}),e.jsx(n.td,{children:"Tokens that have just been indexed from a supported launchpad — Pump.fun, Raydium (including Launchpad), Meteora. These are on the bonding curve and have not yet graduated."})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"Final Stretch"})}),e.jsx(n.td,{children:"Tokens that have crossed 80% of their bonding curve. They are close to migrating to a permanent DEX pool."})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"Migrated"})}),e.jsx(n.td,{children:"Tokens that have graduated from their bonding curve via a confirmed on-chain migration event. Trading here routes to the permanent pool."})]})]})]}),`
`,e.jsxs(n.p,{children:["For the exact rules that move a token between columns, see ",e.jsx(n.a,{href:"/discovery/pulse-lifecycle",children:"Pulse lifecycle"}),"."]}),`
`,e.jsxs(n.h2,{id:"what-each-row-shows",children:["What each row shows",e.jsx(n.a,{"aria-hidden":"true",tabIndex:"-1",href:"#what-each-row-shows",children:e.jsx(n.div,{"data-autolink-icon":!0})})]}),`
`,e.jsx(n.p,{children:"Every row is a token card with:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[`
`,e.jsx(n.strong,{children:"Name, symbol, logo, contract address"}),`
`]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Price"})," (USD)"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Market cap"})," (USD)"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Liquidity"})," (USD)"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Bonding curve progress"})," (%) while in New / Final Stretch"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Volume and trade counts"})," in rolling windows"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Safety indicators"})," — sniper %, bundler %, insider %, dev %, top-10 holder concentration"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Quick-buy pill"})," — one-click buy using your active ",e.jsx(n.a,{href:"/trading/solana-spot/quick-buy-presets",children:"Quick-buy preset"})]}),`
`]}),`
`,e.jsxs(n.p,{children:["Click a token to open its full ",e.jsx(n.a,{href:"/getting-started/first-trade",children:"trade page"}),"."]}),`
`,e.jsxs(n.h2,{id:"update-cadence",children:["Update cadence",e.jsx(n.a,{"aria-hidden":"true",tabIndex:"-1",href:"#update-cadence",children:e.jsx(n.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(n.table,{children:[e.jsx(n.thead,{children:e.jsxs(n.tr,{children:[e.jsx(n.th,{children:"Signal"}),e.jsx(n.th,{children:"How often it updates"})]})}),e.jsxs(n.tbody,{children:[e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"List order / new arrivals"}),e.jsx(n.td,{children:"Every 500 ms"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Prices, market cap, liquidity"}),e.jsx(n.td,{children:"Pushed per-trade over WebSocket, typically under 2 s end-to-end"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Lifecycle transitions (New → Final Stretch → Migrated)"}),e.jsx(n.td,{children:"Event-driven, target latency under 50 ms from the on-chain event"})]})]})]}),`
`,e.jsx(n.p,{children:"New tokens are prepended to the New column the moment they arrive — you don't wait for the next refresh interval. The WebSocket connection is kept open across page navigation, so Pulse data is already warm when you come back to it."}),`
`,e.jsxs(n.h2,{id:"chain-selector",children:["Chain selector",e.jsx(n.a,{"aria-hidden":"true",tabIndex:"-1",href:"#chain-selector",children:e.jsx(n.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(n.p,{children:["Pulse defaults to Solana. You can switch to Monad via the chain switcher in the header or ",e.jsx(n.code,{children:"?chain=monad"}),"."]}),`
`,e.jsx(n.p,{children:`::: info Monad is beta
Data coverage on Monad is narrower than Solana. Some columns and safety signals may be missing or sparse.
:::`}),`
`,e.jsxs(n.h2,{id:"working-from-pulse",children:["Working from Pulse",e.jsx(n.a,{"aria-hidden":"true",tabIndex:"-1",href:"#working-from-pulse",children:e.jsx(n.div,{"data-autolink-icon":!0})})]}),`
`,e.jsx(n.p,{children:"Pulse is built to be a launchpad workstation, not a static feed. Traders typically:"}),`
`,e.jsxs(n.ol,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Scan New"})," for names, images, and early volume that look interesting"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Watch Final Stretch"})," for tokens about to graduate — these often see a liquidity event at migration"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Trade Migrated"})," once a token is safely on a permanent pool"]}),`
`]}),`
`,e.jsx(n.p,{children:"Every row supports:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Quick-buy"})," — one-click buy at your preset amount. See ",e.jsx(n.a,{href:"/trading/solana-spot/quick-buy-presets",children:"Quick-buy presets"})," for setup."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Snipe"})," — arm an auto-buy that fires when a new token matches criteria. Solana only."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Star to watchlist"})," — pin a token for monitoring. See ",e.jsx(n.a,{href:"/discovery/watchlist",children:"Watchlist"}),"."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Open trade page"})," — full chart, safety panel, trade history."]}),`
`]}),`
`,e.jsxs(n.h2,{id:"common-questions",children:["Common questions",e.jsx(n.a,{"aria-hidden":"true",tabIndex:"-1",href:"#common-questions",children:e.jsx(n.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"Why did a token move back from Final Stretch to New?"}),`
It didn't — at least not visibly. If a bonding curve % dips below 80% after the Final Stretch notification fired, the database is corrected silently. The UI does not surface backward transitions.`]}),`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"Why is a token still showing in New when it looks migrated?"}),`
Migration requires a confirmed on-chain migration event from the indexer, not just a high percentage. Until that event fires, the token stays in New or Final Stretch. See `,e.jsx(n.a,{href:"/discovery/pulse-lifecycle",children:"Pulse lifecycle"})," for the exact rules."]}),`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"Does Pulse show every launchpad?"}),`
Pump.fun, Raydium (including Launchpad), and Meteora are indexed. Tokens that never hit one of these launchpads won't appear in Pulse — use `,e.jsx(n.a,{href:"/discovery/discover-tabs",children:"Discover"})," or ",e.jsx(n.a,{href:"/discovery/token-search",children:"Search"})," for those."]}),`
`,e.jsxs(n.h2,{id:"what-to-read-next",children:["What to read next",e.jsx(n.a,{"aria-hidden":"true",tabIndex:"-1",href:"#what-to-read-next",children:e.jsx(n.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.a,{href:"/discovery/pulse-lifecycle",children:"Pulse lifecycle"})," — exact rules for column transitions"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.a,{href:"/discovery/discover-tabs",children:"Discover tabs"})," — Trending, New Pairs, DEX, Live"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.a,{href:"/discovery/watchlist",children:"Watchlist"})," — pin tokens for monitoring"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.a,{href:"/getting-started/first-trade",children:"Your first trade"})," — from Pulse to executed buy"]}),`
`]})]})}function d(t={}){const{wrapper:n}={...s(),...t.components};return n?e.jsx(n,{...t,children:e.jsx(r,{...t})}):r(t)}export{d as default,a as frontmatter};
