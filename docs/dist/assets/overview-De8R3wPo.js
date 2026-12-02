import{u as i,j as e}from"./index-R9Jm-Ows.js";const d={title:"Solana Spot Trading",description:"Buy and sell memecoins on Solana across every major DEX. Automatic pool routing. No DEX picker."};function t(n){const r={a:"a",code:"code",div:"div",h1:"h1",h2:"h2",header:"header",li:"li",ol:"ol",p:"p",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...i(),...n.components};return e.jsxs(e.Fragment,{children:[e.jsx(r.header,{children:e.jsxs(r.h1,{id:"solana-spot-trading",children:["Solana Spot Trading",e.jsx(r.a,{"aria-hidden":"true",tabIndex:"-1",href:"#solana-spot-trading",children:e.jsx(r.div,{"data-autolink-icon":!0})})]})}),`
`,e.jsx(r.p,{children:"Interstate routes every spot trade on Solana to the correct DEX automatically. You enter an amount, pick buy or sell, confirm. The backend finds the active pool, picks the right protocol, and executes."}),`
`,e.jsxs(r.h2,{id:"dex-coverage",children:["DEX coverage",e.jsx(r.a,{"aria-hidden":"true",tabIndex:"-1",href:"#dex-coverage",children:e.jsx(r.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(r.table,{children:[e.jsx(r.thead,{children:e.jsxs(r.tr,{children:[e.jsx(r.th,{children:"Protocol"}),e.jsx(r.th,{children:"What it covers"})]})}),e.jsxs(r.tbody,{children:[e.jsxs(r.tr,{children:[e.jsx(r.td,{children:e.jsx(r.strong,{children:"Pump.fun"})}),e.jsx(r.td,{children:"Pre-graduation bonding curve"})]}),e.jsxs(r.tr,{children:[e.jsxs(r.td,{children:[e.jsx(r.strong,{children:"PumpSwap"})," (PumpAmm)"]}),e.jsx(r.td,{children:"Post-graduation Pump.fun pools"})]}),e.jsxs(r.tr,{children:[e.jsx(r.td,{children:e.jsx(r.strong,{children:"Raydium CPMM"})}),e.jsx(r.td,{children:"Constant-product AMM"})]}),e.jsxs(r.tr,{children:[e.jsx(r.td,{children:e.jsx(r.strong,{children:"Raydium CLMM"})}),e.jsx(r.td,{children:"Concentrated liquidity"})]}),e.jsxs(r.tr,{children:[e.jsx(r.td,{children:e.jsx(r.strong,{children:"Raydium Launchpad"})}),e.jsx(r.td,{children:"Launchpad pools"})]}),e.jsxs(r.tr,{children:[e.jsx(r.td,{children:e.jsx(r.strong,{children:"Meteora DBC"})}),e.jsx(r.td,{children:"Dynamic bonding curve"})]}),e.jsxs(r.tr,{children:[e.jsx(r.td,{children:e.jsx(r.strong,{children:"Meteora AMM V1 / V2 (CPAMM)"})}),e.jsx(r.td,{children:"Meteora AMMs, including graduated DBC tokens"})]}),e.jsxs(r.tr,{children:[e.jsx(r.td,{children:e.jsx(r.strong,{children:"Meteora DLMM"})}),e.jsx(r.td,{children:"Dynamic liquidity market maker"})]}),e.jsxs(r.tr,{children:[e.jsx(r.td,{children:e.jsx(r.strong,{children:"MoonShot"})}),e.jsx(r.td,{children:"MoonShot launches"})]})]})]}),`
`,e.jsx(r.p,{children:"You do not pick the DEX. Interstate picks it for you based on the token's active pool."}),`
`,e.jsxs(r.h2,{id:"trade-flow",children:["Trade flow",e.jsx(r.a,{"aria-hidden":"true",tabIndex:"-1",href:"#trade-flow",children:e.jsx(r.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(r.ol,{children:[`
`,e.jsx(r.li,{children:"You enter an amount (SOL for buys; tokens or % for sells) and hit Buy or Sell."}),`
`,e.jsx(r.li,{children:"The backend looks up the active pool via DexScreener and Jupiter. If the pool has graduated or migrated, it auto-corrects to the new pool."}),`
`,e.jsxs(r.li,{children:["The transaction is signed and submitted. Turnkey wallets go through the standard RPC path. Imported local wallets can route through Jito or Nozomi for MEV protection. See ",e.jsx(r.a,{href:"/trading/mev-protection",children:"MEV protection"}),"."]}),`
`,e.jsxs(r.li,{children:["On success you get the token amount received, the SOL spent, and a Solscan link. The position shows up in ",e.jsx(r.a,{href:"https://interstate.trade/portfolio",children:"Portfolio"}),"."]}),`
`]}),`
`,e.jsxs(r.h2,{id:"entry-points",children:["Entry points",e.jsx(r.a,{"aria-hidden":"true",tabIndex:"-1",href:"#entry-points",children:e.jsx(r.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(r.ul,{children:[`
`,e.jsxs(r.li,{children:[e.jsx(r.strong,{children:"Token page"})," — ",e.jsx(r.code,{children:"interstate.trade/trade/[contractAddress]"})," for Solana tokens (EVM tokens live at ",e.jsx(r.code,{children:"/trade/[chain]/[address]"})," or ",e.jsx(r.code,{children:"/t/[chain]/[address]"}),"). Full UI: chart, analytics, buy/sell panel, limit orders."]}),`
`,e.jsxs(r.li,{children:[e.jsx(r.strong,{children:"Quick buy"})," from ",e.jsx(r.a,{href:"https://interstate.trade/pulse",children:"Trenches (Pulse)"})," or Trending — one click using your active preset. See ",e.jsx(r.a,{href:"/trading/solana-spot/quick-buy-presets",children:"Quick-buy presets"}),"."]}),`
`,e.jsxs(r.li,{children:[e.jsx(r.strong,{children:"Search"})," — header search, type name, symbol, or paste a contract address."]}),`
`]}),`
`,e.jsxs(r.h2,{id:"whats-on-each-page",children:["What's on each page",e.jsx(r.a,{"aria-hidden":"true",tabIndex:"-1",href:"#whats-on-each-page",children:e.jsx(r.div,{"data-autolink-icon":!0})})]}),`
`,e.jsx(r.p,{children:"Every trade page shows:"}),`
`,e.jsxs(r.ul,{children:[`
`,e.jsx(r.li,{children:"Live price, market cap, liquidity"}),`
`,e.jsx(r.li,{children:"OHLC chart"}),`
`,e.jsx(r.li,{children:"Token analytics on the right — sniper %, bundler %, insider %, top-10 holder %, total holders"}),`
`,e.jsx(r.li,{children:"Duplicate-image and similar-token flags for rug detection"}),`
`,e.jsx(r.li,{children:"Top traders and holders tabs"}),`
`,e.jsx(r.li,{children:"Buy / sell / limit panel"}),`
`]}),`
`,e.jsxs(r.h2,{id:"pool-migration",children:["Pool migration",e.jsx(r.a,{"aria-hidden":"true",tabIndex:"-1",href:"#pool-migration",children:e.jsx(r.div,{"data-autolink-icon":!0})})]}),`
`,e.jsx(r.p,{children:"When a Pump.fun (or other bonding-curve) token graduates, its pool changes. Interstate handles this automatically:"}),`
`,e.jsxs(r.ul,{children:[`
`,e.jsxs(r.li,{children:["The ",e.jsx(r.a,{href:"https://interstate.trade/pulse",children:"Pulse"})," feed has a ",e.jsx(r.strong,{children:"Migrated"})," column for graduated tokens."]}),`
`,e.jsx(r.li,{children:"Quick-buys on migrated tokens route to the post-graduation pool."}),`
`,e.jsx(r.li,{children:"Sells fall back gracefully if the pool migrates mid-session. If a refresh is needed, you see a toast."}),`
`]}),`
`,e.jsxs(r.p,{children:["See ",e.jsx(r.a,{href:"/trading/solana-spot/migration-buy-sell",children:"Migration buy and sell"}),"."]}),`
`,e.jsxs(r.h2,{id:"limits-and-minimums",children:["Limits and minimums",e.jsx(r.a,{"aria-hidden":"true",tabIndex:"-1",href:"#limits-and-minimums",children:e.jsx(r.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(r.ul,{children:[`
`,e.jsxs(r.li,{children:[e.jsx(r.strong,{children:"Slippage"}),": 0.01% minimum, 100% maximum. Default 20%. See ",e.jsx(r.a,{href:"/trading/solana-spot/slippage-priority-fees",children:"Slippage and priority fees"}),"."]}),`
`,e.jsxs(r.li,{children:[e.jsx(r.strong,{children:"Liquidity floor"}),": pools under ~$50 liquidity are excluded from automatic discovery."]}),`
`,e.jsxs(r.li,{children:[e.jsx(r.strong,{children:"Meteora DBC (CPAMM)"}),": minimum trade size 0.0001 SOL."]}),`
`]}),`
`,e.jsxs(r.h2,{id:"errors-you-might-see",children:["Errors you might see",e.jsx(r.a,{"aria-hidden":"true",tabIndex:"-1",href:"#errors-you-might-see",children:e.jsx(r.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(r.table,{children:[e.jsx(r.thead,{children:e.jsxs(r.tr,{children:[e.jsx(r.th,{children:"Error"}),e.jsx(r.th,{children:"What it means"}),e.jsx(r.th,{children:"What to do"})]})}),e.jsxs(r.tbody,{children:[e.jsxs(r.tr,{children:[e.jsx(r.td,{children:e.jsx(r.code,{children:"NO_ACTIVE_POOL"})}),e.jsx(r.td,{children:"No pool with liquidity above the $50 floor"}),e.jsx(r.td,{children:"Wait a minute and retry, or search another token"})]}),e.jsxs(r.tr,{children:[e.jsx(r.td,{children:e.jsx(r.code,{children:"POOL_GRADUATED"})}),e.jsx(r.td,{children:"Bonding curve has graduated mid-trade"}),e.jsx(r.td,{children:"Retry — Interstate will route to the new pool"})]})]})]}),`
`,e.jsxs(r.p,{children:["See ",e.jsx(r.a,{href:"/trading/solana-spot/pool-discovery",children:"Pool discovery"})," for the full list."]}),`
`,e.jsxs(r.h2,{id:"read-next",children:["Read next",e.jsx(r.a,{"aria-hidden":"true",tabIndex:"-1",href:"#read-next",children:e.jsx(r.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(r.ul,{children:[`
`,e.jsx(r.li,{children:e.jsx(r.a,{href:"/trading/solana-spot/market-orders",children:"Market orders"})}),`
`,e.jsx(r.li,{children:e.jsx(r.a,{href:"/trading/solana-spot/limit-orders",children:"Limit orders"})}),`
`,e.jsx(r.li,{children:e.jsx(r.a,{href:"/trading/solana-spot/quick-buy-presets",children:"Quick-buy presets"})}),`
`,e.jsx(r.li,{children:e.jsx(r.a,{href:"/trading/solana-spot/slippage-priority-fees",children:"Slippage and priority fees"})}),`
`,e.jsx(r.li,{children:e.jsx(r.a,{href:"/trading/mev-protection",children:"MEV protection"})}),`
`,e.jsx(r.li,{children:e.jsx(r.a,{href:"/getting-started/first-trade",children:"Your first trade"})}),`
`]})]})}function a(n={}){const{wrapper:r}={...i(),...n.components};return r?e.jsx(r,{...n,children:e.jsx(t,{...n})}):t(n)}export{a as default,d as frontmatter};
