import{u as r,j as e}from"./index-R9Jm-Ows.js";const d={title:"Quick-buy presets",description:"Three one-click buy profiles. Each stores amount, sell %, slippage, priority fee, MEV mode, and custom RPC."};function i(s){const n={a:"a",code:"code",div:"div",h1:"h1",h2:"h2",header:"header",li:"li",ol:"ol",p:"p",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...r(),...s.components};return e.jsxs(e.Fragment,{children:[e.jsx(n.header,{children:e.jsxs(n.h1,{id:"quick-buy-presets",children:["Quick-buy presets",e.jsx(n.a,{"aria-hidden":"true",tabIndex:"-1",href:"#quick-buy-presets",children:e.jsx(n.div,{"data-autolink-icon":!0})})]})}),`
`,e.jsxs(n.p,{children:["Three configurable presets — shown as ",e.jsx(n.strong,{children:"P1"}),", ",e.jsx(n.strong,{children:"P2"}),", ",e.jsx(n.strong,{children:"P3"})," — each holding a full set of trade parameters. Pick the active preset and every quick-buy pill in Trenches (Pulse), Trending, and the watchlist uses it."]}),`
`,e.jsxs(n.h2,{id:"what-each-preset-stores",children:["What each preset stores",e.jsx(n.a,{"aria-hidden":"true",tabIndex:"-1",href:"#what-each-preset-stores",children:e.jsx(n.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(n.table,{children:[e.jsx(n.thead,{children:e.jsxs(n.tr,{children:[e.jsx(n.th,{children:"Setting"}),e.jsx(n.th,{children:"What it controls"})]})}),e.jsxs(n.tbody,{children:[e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"Buy amount"})}),e.jsx(n.td,{children:"SOL spent per quick buy"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"Sell %"})}),e.jsx(n.td,{children:"Default % used by quick sell pills"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"Slippage"})}),e.jsx(n.td,{children:"Max slippage for the trade (% — 0.1 floor, 100 max)"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"Priority fee"})}),e.jsx(n.td,{children:"SOL tip to validators"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"MEV mode"})}),e.jsx(n.td,{children:"Off / Reduced / Secure — Solana only"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"Custom RPC"})}),e.jsx(n.td,{children:"Override the default RPC endpoint — Solana only"})]})]})]}),`
`,e.jsx(n.p,{children:"Settings are stored server-side per user and sync on login. Switching the active preset is instant — no reload needed."}),`
`,e.jsxs(n.h2,{id:"setting-presets",children:["Setting presets",e.jsx(n.a,{"aria-hidden":"true",tabIndex:"-1",href:"#setting-presets",children:e.jsx(n.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(n.ol,{children:[`
`,e.jsxs(n.li,{children:["Open the ",e.jsx(n.strong,{children:"Quick Buy settings"})," (gear icon on the quick-buy pill, or from the trade page)."]}),`
`,e.jsx(n.li,{children:"Pick P1 / P2 / P3."}),`
`,e.jsx(n.li,{children:"Enter amount, sell %, slippage, priority fee."}),`
`,e.jsx(n.li,{children:"Pick MEV mode (Solana only)."}),`
`,e.jsx(n.li,{children:"Optionally set a custom RPC (Solana only)."}),`
`,e.jsx(n.li,{children:"Save."}),`
`]}),`
`,e.jsxs(n.h2,{id:"switching-the-active-preset",children:["Switching the active preset",e.jsx(n.a,{"aria-hidden":"true",tabIndex:"-1",href:"#switching-the-active-preset",children:e.jsx(n.div,{"data-autolink-icon":!0})})]}),`
`,e.jsx(n.p,{children:"One click on the preset tab. The pill updates immediately. All subsequent quick-buys use the new preset until you switch again."}),`
`,e.jsxs(n.h2,{id:"where-quick-buys-appear",children:["Where quick-buys appear",e.jsx(n.a,{"aria-hidden":"true",tabIndex:"-1",href:"#where-quick-buys-appear",children:e.jsx(n.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Trenches (Pulse)"})," — buy pill on every row, in New / Soon / Migrated columns"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Trending"})," — buy pill on Trending, New Pairs, Gainers and Top rows"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Watchlist"})," — quick buy from the watchlist overlay"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Search"})," — buy pill on search results"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Wallet Tracker"})," — quick buy next to a tracked wallet's trade"]}),`
`]}),`
`,e.jsxs(n.h2,{id:"warnings-before-a-trade-submits",children:["Warnings before a trade submits",e.jsx(n.a,{"aria-hidden":"true",tabIndex:"-1",href:"#warnings-before-a-trade-submits",children:e.jsx(n.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(n.p,{children:["If the preset's slippage or priority fee is unusually high, a confirmation dialog fires when you click the pill. You must confirm to proceed. See ",e.jsx(n.a,{href:"/trading/solana-spot/slippage-priority-fees",children:"Slippage and priority fees"}),"."]}),`
`,e.jsxs(n.h2,{id:"preset-behavior-on-evm-chains",children:["Preset behavior on EVM chains",e.jsx(n.a,{"aria-hidden":"true",tabIndex:"-1",href:"#preset-behavior-on-evm-chains",children:e.jsx(n.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(n.p,{children:["Ethereum, Base, BNB Chain and Robinhood Chain keep their own per-chain preset with slippage and gas (auto or manual). They do ",e.jsx(n.strong,{children:"not"})," expose:"]}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"MEV mode"})," — Solana only"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Custom RPC"})," override — Solana only"]}),`
`]}),`
`,e.jsx(n.p,{children:"Other EVM chains use fixed one-click buy amounts and sell percentages instead of presets."}),`
`,e.jsxs(n.h2,{id:"suggested-preset-layouts",children:["Suggested preset layouts",e.jsx(n.a,{"aria-hidden":"true",tabIndex:"-1",href:"#suggested-preset-layouts",children:e.jsx(n.div,{"data-autolink-icon":!0})})]}),`
`,e.jsx(n.p,{children:"No right answer — build what you trade. A common layout:"}),`
`,e.jsxs(n.table,{children:[e.jsx(n.thead,{children:e.jsxs(n.tr,{children:[e.jsx(n.th,{children:"Preset"}),e.jsx(n.th,{children:"Amount"}),e.jsx(n.th,{children:"Slippage"}),e.jsx(n.th,{children:"MEV mode"}),e.jsx(n.th,{children:"Use case"})]})}),e.jsxs(n.tbody,{children:[e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"P1"}),e.jsxs(n.td,{children:[e.jsx(n.code,{children:"0.05"})," SOL"]}),e.jsx(n.td,{children:"15%"}),e.jsx(n.td,{children:"Off"}),e.jsx(n.td,{children:"Safe probes on new tokens"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"P2"}),e.jsxs(n.td,{children:[e.jsx(n.code,{children:"0.25"})," SOL"]}),e.jsx(n.td,{children:"20%"}),e.jsx(n.td,{children:"Reduced"}),e.jsx(n.td,{children:"Normal size on trending"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"P3"}),e.jsxs(n.td,{children:[e.jsx(n.code,{children:"1.0"})," SOL"]}),e.jsx(n.td,{children:"25%"}),e.jsx(n.td,{children:"Secure"}),e.jsx(n.td,{children:"Conviction buys on liquid pools"})]})]})]}),`
`,e.jsx(n.p,{children:"Adjust for your portfolio size and risk."}),`
`,e.jsxs(n.h2,{id:"migration-and-pool-changes",children:["Migration and pool changes",e.jsx(n.a,{"aria-hidden":"true",tabIndex:"-1",href:"#migration-and-pool-changes",children:e.jsx(n.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(n.p,{children:["Quick-buys on the ",e.jsx(n.strong,{children:"Migrated"})," column of Pulse route to the post-graduation pool automatically. If a pool migrates mid-session, the quick-buy verifies the active pool server-side before submission. See ",e.jsx(n.a,{href:"/trading/solana-spot/migration-buy-sell",children:"Migration buy and sell"}),"."]}),`
`,e.jsxs(n.h2,{id:"read-next",children:["Read next",e.jsx(n.a,{"aria-hidden":"true",tabIndex:"-1",href:"#read-next",children:e.jsx(n.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:e.jsx(n.a,{href:"/trading/solana-spot/market-orders",children:"Market orders"})}),`
`,e.jsx(n.li,{children:e.jsx(n.a,{href:"/trading/solana-spot/slippage-priority-fees",children:"Slippage and priority fees"})}),`
`,e.jsx(n.li,{children:e.jsx(n.a,{href:"/trading/mev-protection",children:"MEV protection"})}),`
`,e.jsx(n.li,{children:e.jsx(n.a,{href:"/trading/solana-spot/pool-discovery",children:"Pool discovery"})}),`
`]})]})}function l(s={}){const{wrapper:n}={...r(),...s.components};return n?e.jsx(n,{...s,children:e.jsx(i,{...s})}):i(s)}export{l as default,d as frontmatter};
