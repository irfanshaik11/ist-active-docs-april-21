import{u as s,j as e}from"./index-R9Jm-Ows.js";const d={title:"Your first trade",description:"End-to-end walkthrough for your first Solana spot trade on Interstate — find a token, buy, confirm, and see it in your portfolio."};function r(t){const n={a:"a",code:"code",div:"div",em:"em",h1:"h1",h2:"h2",header:"header",li:"li",ol:"ol",p:"p",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...s(),...t.components};return e.jsxs(e.Fragment,{children:[e.jsx(n.header,{children:e.jsxs(n.h1,{id:"your-first-trade",children:["Your first trade",e.jsx(n.a,{"aria-hidden":"true",tabIndex:"-1",href:"#your-first-trade",children:e.jsx(n.div,{"data-autolink-icon":!0})})]})}),`
`,e.jsx(n.p,{children:"This is the complete path from signup to your first position. It takes under two minutes."}),`
`,e.jsxs(n.h2,{id:"before-you-start",children:["Before you start",e.jsx(n.a,{"aria-hidden":"true",tabIndex:"-1",href:"#before-you-start",children:e.jsx(n.div,{"data-autolink-icon":!0})})]}),`
`,e.jsx(n.p,{children:"You need:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:["A signed-in account (",e.jsx(n.a,{href:"/getting-started/signup",children:"Sign up and sign in"}),")"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"SOL in your Interstate wallet"})," — ",e.jsx(n.a,{href:"/funding/deposits",children:"deposit SOL"})," or buy with fiat through the ",e.jsx(n.a,{href:"/funding/onramp",children:"onramp"}),"."]}),`
`]}),`
`,e.jsxs(n.p,{children:[`::: info Minimum SOL
You need at least the buy amount `,e.jsx(n.strong,{children:"plus ~0.002 SOL"}),` for network fees and, on first-time buys of a token, a one-time Solana account creation cost. A small buffer (e.g., 0.01 SOL) is safer.
:::`]}),`
`,e.jsxs(n.h2,{id:"step-1--find-a-token",children:["Step 1 — Find a token",e.jsx(n.a,{"aria-hidden":"true",tabIndex:"-1",href:"#step-1--find-a-token",children:e.jsx(n.div,{"data-autolink-icon":!0})})]}),`
`,e.jsx(n.p,{children:"Three ways:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Pulse"})," — live feed of new, graduating, and migrated tokens at ",e.jsx(n.a,{href:"https://interstate.trade/pulse",children:"interstate.trade/pulse"})]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Discover"})," — trending, new pairs, DEX-listed tokens at ",e.jsx(n.a,{href:"https://interstate.trade/discover",children:"interstate.trade/discover"})]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Search"})," — click the search icon in the header and type a name, symbol, or paste a contract address"]}),`
`]}),`
`,e.jsx(n.p,{children:"Click any token to open its trade page."}),`
`,e.jsxs(n.h2,{id:"step-2--review-the-token",children:["Step 2 — Review the token",e.jsx(n.a,{"aria-hidden":"true",tabIndex:"-1",href:"#step-2--review-the-token",children:e.jsx(n.div,{"data-autolink-icon":!0})})]}),`
`,e.jsx(n.p,{children:"The right panel on every trade page shows safety metrics that matter for memecoins:"}),`
`,e.jsxs(n.table,{children:[e.jsx(n.thead,{children:e.jsxs(n.tr,{children:[e.jsx(n.th,{children:"Metric"}),e.jsx(n.th,{children:"What it means"})]})}),e.jsxs(n.tbody,{children:[e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"Sniper %"})}),e.jsx(n.td,{children:"How much of the supply is held by wallets that bought in the first seconds after launch. High = risk of coordinated dump."})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"Bundler %"})}),e.jsx(n.td,{children:"Supply held by wallets that bought in the same block. High = likely coordinated, often rug risk."})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"Insider %"})}),e.jsx(n.td,{children:"Supply held by wallets connected to the deployer."})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"Top-10 holder %"})}),e.jsx(n.td,{children:"Concentration in the largest 10 wallets. High concentration = higher rug / dump risk."})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"Total holders"})}),e.jsx(n.td,{children:"Unique addresses holding the token."})]})]})]}),`
`,e.jsx(n.p,{children:"Look for duplicate-image warnings and similar-token flags in the right panel — these catch common rug patterns where scammers reuse a successful token's logo."}),`
`,e.jsxs(n.h2,{id:"step-3--buy",children:["Step 3 — Buy",e.jsx(n.a,{"aria-hidden":"true",tabIndex:"-1",href:"#step-3--buy",children:e.jsx(n.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(n.p,{children:["On the trade page, the buy panel is on the right. Make sure ",e.jsx(n.strong,{children:"Market"})," is selected (not Limit)."]}),`
`,e.jsxs(n.ol,{children:[`
`,e.jsxs(n.li,{children:["Enter the amount in ",e.jsx(n.strong,{children:"SOL"})," (e.g., ",e.jsx(n.code,{children:"0.1"}),")."]}),`
`,e.jsxs(n.li,{children:["Review your ",e.jsx(n.strong,{children:"slippage"})," and ",e.jsx(n.strong,{children:"priority fee"})," under the settings gear:",`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Slippage"}),": default 20%. Memecoin prices move fast; lower slippage often fails. 15–25% is typical."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Priority fee"}),": the tip paid to Solana validators. Higher = faster inclusion. Default is safe."]}),`
`]}),`
`]}),`
`,e.jsxs(n.li,{children:["Click ",e.jsx(n.strong,{children:"Buy"}),"."]}),`
`]}),`
`,e.jsx(n.p,{children:"If the slippage or priority fee is unusually high, you'll see a confirmation dialog before the trade submits."}),`
`,e.jsxs(n.p,{children:[`::: tip Quick-buy presets
If you plan to trade a lot, set up `,e.jsx(n.a,{href:"/trading/solana-spot/quick-buy-presets",children:"Quick-buy presets"})," ",e.jsx(n.em,{children:"(coming soon)"}),`. You can buy directly from Pulse or Discover with one click, no trade page needed.
:::`]}),`
`,e.jsxs(n.h2,{id:"step-4--confirm",children:["Step 4 — Confirm",e.jsx(n.a,{"aria-hidden":"true",tabIndex:"-1",href:"#step-4--confirm",children:e.jsx(n.div,{"data-autolink-icon":!0})})]}),`
`,e.jsx(n.p,{children:"The trade executes on-chain. You'll see:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:["A success toast with the ",e.jsx(n.strong,{children:"token amount received"})," and ",e.jsx(n.strong,{children:"SOL spent"})]}),`
`,e.jsxs(n.li,{children:["A link to view the transaction on ",e.jsx(n.strong,{children:"Solscan"})]}),`
`,e.jsxs(n.li,{children:["The position appears in your ",e.jsx(n.strong,{children:"Portfolio"})]}),`
`]}),`
`,e.jsx(n.p,{children:"Interstate automatically routes the trade to the right DEX for that token — Pump.fun bonding curve, PumpSwap, Raydium (CPMM, CLMM, or Launchpad), Meteora (DBC, AMM, or DLMM), or MoonShot. You don't pick the DEX; the backend finds the pool with liquidity."}),`
`,e.jsxs(n.p,{children:["If the token has no active pool with sufficient liquidity, you'll see an error like ",e.jsx(n.code,{children:"NO_ACTIVE_POOL"}),". Try again in a minute — a new pool may be indexing — or search for a different token."]}),`
`,e.jsxs(n.h2,{id:"step-5--track-and-sell",children:["Step 5 — Track and sell",e.jsx(n.a,{"aria-hidden":"true",tabIndex:"-1",href:"#step-5--track-and-sell",children:e.jsx(n.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(n.p,{children:["Go to ",e.jsx(n.a,{href:"https://interstate.trade/portfolio",children:"Portfolio"})," to see your position on the ",e.jsx(n.strong,{children:"Holding"})," tab."]}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Unrealized PnL"})," updates live as the price moves."]}),`
`,e.jsxs(n.li,{children:["To ",e.jsx(n.strong,{children:"sell"}),", click ",e.jsx(n.strong,{children:"Sell"})," on the position's row, pick ",e.jsx(n.strong,{children:"25%"}),", ",e.jsx(n.strong,{children:"50%"})," or ",e.jsx(n.strong,{children:"100%"})," (or type a percentage), then click ",e.jsx(n.strong,{children:"Sell N%"}),"."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Realized PnL"})," is recorded when you sell."]}),`
`]}),`
`,e.jsxs(n.p,{children:["See ",e.jsx(n.a,{href:"/account/portfolio",children:"Portfolio"})," for everything else on that page."]}),`
`,e.jsxs(n.h2,{id:"what-just-happened-in-the-background",children:["What just happened in the background",e.jsx(n.a,{"aria-hidden":"true",tabIndex:"-1",href:"#what-just-happened-in-the-background",children:e.jsx(n.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:["Your buy earned ",e.jsx(n.strong,{children:"Credits"})," toward your Airdrop Genesis rank"]}),`
`,e.jsxs(n.li,{children:["A share of the platform fee came back to you as ",e.jsx(n.strong,{children:"SOL cashback"})," (rate depends on your rank — starts at 10%, up to 35% at Titan)"]}),`
`,e.jsx(n.li,{children:"The trade is on the public leaderboard counting toward your volume and PnL rankings"}),`
`]}),`
`,e.jsxs(n.h2,{id:"what-to-read-next",children:["What to read next",e.jsx(n.a,{"aria-hidden":"true",tabIndex:"-1",href:"#what-to-read-next",children:e.jsx(n.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.a,{href:"/trading/solana-spot/limit-orders",children:"Limit orders"})," ",e.jsx(n.em,{children:"(coming soon)"})," — set a market-cap target instead of buying immediately"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.a,{href:"/trading/solana-spot/quick-buy-presets",children:"Quick-buy presets"})," ",e.jsx(n.em,{children:"(coming soon)"})," — one-click trading from Pulse"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.a,{href:"/credits",children:"How Credits, Ranks & Rewards work"})," — the full Airdrop Genesis mechanics"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.a,{href:"/discovery/pulse",children:"Pulse feed"})," ",e.jsx(n.em,{children:"(coming soon)"})," — how to read the three-column live feed"]}),`
`]})]})}function o(t={}){const{wrapper:n}={...s(),...t.components};return n?e.jsx(n,{...t,children:e.jsx(r,{...t})}):r(t)}export{o as default,d as frontmatter};
