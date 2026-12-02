import{u as s,j as e}from"./index-R9Jm-Ows.js";const a={title:"Watchlist",description:"Pin tokens for live monitoring. Quick-buy from the watchlist. Pool address is re-validated at buy time."};function i(n){const t={a:"a",div:"div",em:"em",h1:"h1",h2:"h2",header:"header",li:"li",ol:"ol",p:"p",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...s(),...n.components};return e.jsxs(e.Fragment,{children:[e.jsx(t.header,{children:e.jsxs(t.h1,{id:"watchlist",children:["Watchlist",e.jsx(t.a,{"aria-hidden":"true",tabIndex:"-1",href:"#watchlist",children:e.jsx(t.div,{"data-autolink-icon":!0})})]})}),`
`,e.jsx(t.p,{children:"The watchlist lets you pin tokens for live monitoring — prices, market caps, and liquidity update over WebSocket while the modal is open. You can trade directly from the list without navigating to each token's trade page."}),`
`,e.jsx(t.p,{children:"Open it from the header or from any trade page."}),`
`,e.jsxs(t.h2,{id:"adding-and-removing-tokens",children:["Adding and removing tokens",e.jsx(t.a,{"aria-hidden":"true",tabIndex:"-1",href:"#adding-and-removing-tokens",children:e.jsx(t.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(t.p,{children:["Any token row across Interstate — ",e.jsx(t.a,{href:"/discovery/pulse",children:"Pulse"}),", ",e.jsx(t.a,{href:"/discovery/discover-tabs",children:"Discover"}),", search results, trade pages — has a star / bookmark icon. Tap it to add. Tap again to remove."]}),`
`,e.jsx(t.p,{children:"Watchlists are stored per user and sync across devices when you sign in."}),`
`,e.jsxs(t.h2,{id:"what-you-see",children:["What you see",e.jsx(t.a,{"aria-hidden":"true",tabIndex:"-1",href:"#what-you-see",children:e.jsx(t.div,{"data-autolink-icon":!0})})]}),`
`,e.jsx(t.p,{children:"Every row in the watchlist shows:"}),`
`,e.jsxs(t.ul,{children:[`
`,e.jsx(t.li,{children:"Name, symbol, logo, contract address"}),`
`,e.jsxs(t.li,{children:[e.jsx(t.strong,{children:"Live price"})," (USD)"]}),`
`,e.jsxs(t.li,{children:[e.jsx(t.strong,{children:"Market cap"})," (USD)"]}),`
`,e.jsxs(t.li,{children:[e.jsx(t.strong,{children:"Liquidity"})," (USD)"]}),`
`,e.jsxs(t.li,{children:[e.jsx(t.strong,{children:"24h change"})," where available"]}),`
`,e.jsxs(t.li,{children:[e.jsx(t.strong,{children:"Quick-buy pill"})," — one-click buy at your active ",e.jsx(t.a,{href:"/trading/solana-spot/quick-buy-presets",children:"Quick-buy preset"})]}),`
`]}),`
`,e.jsx(t.p,{children:"Prices update via WebSocket as trades land — watch a watchlist token move without opening its chart."}),`
`,e.jsxs(t.h2,{id:"quick-buy-from-the-watchlist",children:["Quick-buy from the watchlist",e.jsx(t.a,{"aria-hidden":"true",tabIndex:"-1",href:"#quick-buy-from-the-watchlist",children:e.jsx(t.div,{"data-autolink-icon":!0})})]}),`
`,e.jsx(t.p,{children:"Clicking the quick-buy pill on a watchlist row behaves exactly like quick-buy elsewhere in the app:"}),`
`,e.jsxs(t.ol,{children:[`
`,e.jsx(t.li,{children:"The trade is submitted at your active preset's amount, slippage, priority fee, and MEV mode"}),`
`,e.jsx(t.li,{children:"You see a success toast with SOL spent and tokens received"}),`
`,e.jsx(t.li,{children:"The new position appears in your portfolio"}),`
`]}),`
`,e.jsxs(t.p,{children:["One important behavior: ",e.jsx(t.strong,{children:"the pool address is re-validated at buy time"}),"."]}),`
`,e.jsxs(t.h2,{id:"pool-re-validation-at-buy-time",children:["Pool re-validation at buy time",e.jsx(t.a,{"aria-hidden":"true",tabIndex:"-1",href:"#pool-re-validation-at-buy-time",children:e.jsx(t.div,{"data-autolink-icon":!0})})]}),`
`,e.jsx(t.p,{children:"A token you added to your watchlist a week ago may have migrated since — its bonding-curve pool could be retired and a new permanent AMM pool active. Interstate handles this transparently:"}),`
`,e.jsxs(t.ul,{children:[`
`,e.jsx(t.li,{children:"When you click quick-buy, the backend looks up the current live pool for the token"}),`
`,e.jsx(t.li,{children:"If the pool has changed (e.g., the token migrated), the trade routes to the new pool automatically"}),`
`,e.jsx(t.li,{children:"You don't need to remove and re-add the token"}),`
`]}),`
`,e.jsx(t.p,{children:"If the pool has migrated while the watchlist is open, a sell will show a toast prompting you to refresh — the frontend needs fresh metadata before a sell can route correctly."}),`
`,e.jsxs(t.h2,{id:"when-to-use-the-watchlist-vs-pulse-vs-portfolio",children:["When to use the watchlist vs Pulse vs Portfolio",e.jsx(t.a,{"aria-hidden":"true",tabIndex:"-1",href:"#when-to-use-the-watchlist-vs-pulse-vs-portfolio",children:e.jsx(t.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(t.table,{children:[e.jsx(t.thead,{children:e.jsxs(t.tr,{children:[e.jsxs(t.th,{children:["Use the ",e.jsx(t.strong,{children:"watchlist"})," when"]}),e.jsxs(t.th,{children:["Use ",e.jsx(t.strong,{children:"Pulse"})," when"]}),e.jsxs(t.th,{children:["Use ",e.jsx(t.strong,{children:"Portfolio"})," when"]})]})}),e.jsxs(t.tbody,{children:[e.jsxs(t.tr,{children:[e.jsx(t.td,{children:"You want to monitor tokens you haven't bought"}),e.jsx(t.td,{children:"You want the live launchpad firehose"}),e.jsx(t.td,{children:"You're tracking positions you already hold"})]}),e.jsxs(t.tr,{children:[e.jsx(t.td,{children:"You want fast quick-buys without scrolling"}),e.jsx(t.td,{children:"You want to catch new arrivals"}),e.jsx(t.td,{children:"You want PnL and trade history"})]})]})]}),`
`,e.jsx(t.p,{children:"The watchlist is a cheap way to narrow the universe of tokens to the ones you care about without committing capital."}),`
`,e.jsxs(t.h2,{id:"caveats",children:["Caveats",e.jsx(t.a,{"aria-hidden":"true",tabIndex:"-1",href:"#caveats",children:e.jsx(t.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(t.ul,{children:[`
`,e.jsxs(t.li,{children:[e.jsx(t.strong,{children:"Watchlist is not an alert system."})," There's no price-target alert — use ",e.jsx(t.a,{href:"/trading/solana-spot/limit-orders",children:"limit orders"})," for market-cap-triggered execution."]}),`
`,e.jsxs(t.li,{children:[e.jsx(t.strong,{children:"No auto-buy."})," The watchlist does not buy for you. Triggered auto-buys are ",e.jsx(t.a,{href:"/trading/solana-spot/sniper",children:"Sniper"}),"."]}),`
`,e.jsxs(t.li,{children:[e.jsx(t.strong,{children:"Large watchlists can get noisy."})," Prune tokens that have migrated, rugged, or stopped trading."]}),`
`]}),`
`,e.jsxs(t.h2,{id:"related-pages",children:["Related pages",e.jsx(t.a,{"aria-hidden":"true",tabIndex:"-1",href:"#related-pages",children:e.jsx(t.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(t.ul,{children:[`
`,e.jsxs(t.li,{children:[e.jsx(t.a,{href:"/trading/solana-spot/quick-buy-presets",children:"Quick-buy presets"})," — the preset driving one-click buys"]}),`
`,e.jsxs(t.li,{children:[e.jsx(t.a,{href:"/trading/solana-spot/market-orders",children:"Market orders"})," — what actually runs when you click buy"]}),`
`,e.jsxs(t.li,{children:[e.jsx(t.a,{href:"/discovery/pulse",children:"Pulse"})," — where most watched tokens originate"]}),`
`,e.jsxs(t.li,{children:[e.jsx(t.a,{href:"#TODO",children:"Portfolio"})," ",e.jsx(t.em,{children:"(coming soon)"})," — where positions land after a buy"]}),`
`]})]})}function o(n={}){const{wrapper:t}={...s(),...n.components};return t?e.jsx(t,{...n,children:e.jsx(i,{...n})}):i(n)}export{o as default,a as frontmatter};
