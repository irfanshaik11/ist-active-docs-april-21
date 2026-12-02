import{u as n,j as e}from"./index-R9Jm-Ows.js";const a={title:"Multi-wallet trading",description:"Split one buy or sell across multiple wallets at once. Strategies: Proportional, Equal, Greedy, Auto. ~0.0035 SOL per-wallet minimum. 5–10 wallets recommended."};function s(l){const t={a:"a",code:"code",div:"div",h1:"h1",h2:"h2",header:"header",li:"li",p:"p",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...n(),...l.components};return e.jsxs(e.Fragment,{children:[e.jsx(t.header,{children:e.jsxs(t.h1,{id:"multi-wallet-trading",children:["Multi-wallet trading",e.jsx(t.a,{"aria-hidden":"true",tabIndex:"-1",href:"#multi-wallet-trading",children:e.jsx(t.div,{"data-autolink-icon":!0})})]})}),`
`,e.jsx(t.p,{children:"One click, one trade, executed simultaneously from multiple wallets on your account. Useful for avoiding per-wallet size flags on fresh launches, spreading a large order across addresses, or stress-testing a fill."}),`
`,e.jsxs(t.h2,{id:"how-it-works",children:["How it works",e.jsx(t.a,{"aria-hidden":"true",tabIndex:"-1",href:"#how-it-works",children:e.jsx(t.div,{"data-autolink-icon":!0})})]}),`
`,e.jsx(t.p,{children:"You select a set of wallets, pick a split strategy, and submit the trade. Interstate fans the single trade out into one on-chain transaction per wallet and tracks them all under a parent trade ID."}),`
`,e.jsx(t.p,{children:"Each child trade has:"}),`
`,e.jsxs(t.ul,{children:[`
`,e.jsx(t.li,{children:"Its own transaction hash"}),`
`,e.jsx(t.li,{children:"Its own slippage / priority fee (inherited from the parent trade settings)"}),`
`,e.jsx(t.li,{children:"Its own success/failure outcome"}),`
`]}),`
`,e.jsx(t.p,{children:"Partial success is possible — some wallets fill, some fail — and the UI shows both."}),`
`,e.jsxs(t.h2,{id:"enable-multi-wallet-mode",children:["Enable multi-wallet mode",e.jsx(t.a,{"aria-hidden":"true",tabIndex:"-1",href:"#enable-multi-wallet-mode",children:e.jsx(t.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(t.p,{children:["On a trade page, open the ",e.jsx(t.strong,{children:"wallet selector"}),' in the buy/sell panel. Pick more than one wallet. The trade button now says "Buy from N wallets" (or Sell).']}),`
`,e.jsx(t.p,{children:"By default, the trade uses all selected wallets. To remove a wallet for a single trade, uncheck it in the selector."}),`
`,e.jsxs(t.h2,{id:"split-strategies",children:["Split strategies",e.jsx(t.a,{"aria-hidden":"true",tabIndex:"-1",href:"#split-strategies",children:e.jsx(t.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(t.table,{children:[e.jsx(t.thead,{children:e.jsxs(t.tr,{children:[e.jsx(t.th,{children:"Strategy"}),e.jsx(t.th,{children:"How the amount is distributed"})]})}),e.jsxs(t.tbody,{children:[e.jsxs(t.tr,{children:[e.jsx(t.td,{children:e.jsx(t.strong,{children:"Proportional"})}),e.jsxs(t.td,{children:["Each wallet contributes in proportion to its available balance. ",e.jsx(t.strong,{children:"Recommended"})," — the natural fit for most situations."]})]}),e.jsxs(t.tr,{children:[e.jsx(t.td,{children:e.jsx(t.strong,{children:"Equal"})}),e.jsx(t.td,{children:"Every selected wallet trades the same amount. Skips wallets that can't meet the equal amount."})]}),e.jsxs(t.tr,{children:[e.jsx(t.td,{children:e.jsx(t.strong,{children:"Greedy"})}),e.jsx(t.td,{children:"Fills from the largest-balance wallet first, then moves down the list. Useful when you want size concentrated in the big wallet but with a fallback."})]}),e.jsxs(t.tr,{children:[e.jsx(t.td,{children:e.jsx(t.strong,{children:"Auto"})}),e.jsx(t.td,{children:"Backend picks between the above based on balances and order size. Safe default if you don't want to choose."})]})]})]}),`
`,e.jsxs(t.h2,{id:"per-wallet-minimum",children:["Per-wallet minimum",e.jsx(t.a,{"aria-hidden":"true",tabIndex:"-1",href:"#per-wallet-minimum",children:e.jsx(t.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(t.p,{children:[`::: warning ~0.0035 SOL minimum per wallet
A wallet needs roughly `,e.jsx(t.strong,{children:"0.0035 SOL"})," available — trade amount + Solana transaction fee + a wallet-reserve cushion + priority fee — to participate. Wallets below this threshold are ",e.jsx(t.strong,{children:"skipped silently"}),`, and the trade runs with the remaining eligible wallets.
:::`]}),`
`,e.jsx(t.p,{children:"If your selected set is 10 wallets but 4 are below the threshold, the trade runs with 6."}),`
`,e.jsxs(t.h2,{id:"how-many-wallets",children:["How many wallets",e.jsx(t.a,{"aria-hidden":"true",tabIndex:"-1",href:"#how-many-wallets",children:e.jsx(t.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(t.table,{children:[e.jsx(t.thead,{children:e.jsxs(t.tr,{children:[e.jsx(t.th,{children:"Count"}),e.jsx(t.th,{children:"Outcome"})]})}),e.jsxs(t.tbody,{children:[e.jsxs(t.tr,{children:[e.jsx(t.td,{children:"2–4"}),e.jsx(t.td,{children:"Clean, fast, almost always succeeds."})]}),e.jsxs(t.tr,{children:[e.jsx(t.td,{children:e.jsx(t.strong,{children:"5–10"})}),e.jsxs(t.td,{children:[e.jsx(t.strong,{children:"Recommended maximum"}),". Sequential execution stays within RPC rate limits."]})]}),e.jsxs(t.tr,{children:[e.jsx(t.td,{children:"10+"}),e.jsx(t.td,{children:"Supported but slower. More risk of partial failure due to RPC throttling."})]})]})]}),`
`,e.jsxs(t.p,{children:["Execution is ",e.jsx(t.strong,{children:"sequential by default on Solana"})," — safer, avoids RPC rate limits and block-order conflicts on the same pool. Total time scales with wallet count."]}),`
`,e.jsxs(t.h2,{id:"partial-success",children:["Partial success",e.jsx(t.a,{"aria-hidden":"true",tabIndex:"-1",href:"#partial-success",children:e.jsx(t.div,{"data-autolink-icon":!0})})]}),`
`,e.jsx(t.p,{children:"A multi-wallet trade can land in any of three states:"}),`
`,e.jsxs(t.ul,{children:[`
`,e.jsxs(t.li,{children:[e.jsx(t.strong,{children:"All succeed"})," — every child transaction confirmed."]}),`
`,e.jsxs(t.li,{children:[e.jsx(t.strong,{children:"Partial"})," — some confirmed, some failed. You see the outcome per wallet; the ones that failed are isolated to that wallet."]}),`
`,e.jsxs(t.li,{children:[e.jsx(t.strong,{children:"All fail"})," — usually a pool-level issue (no liquidity, slippage too tight, graduated curve)."]}),`
`]}),`
`,e.jsx(t.p,{children:`Partial success is normal. It does not roll back the successful children. If you need "all or nothing," don't use multi-wallet — make single-wallet trades in sequence and stop after one fails.`}),`
`,e.jsxs(t.h2,{id:"what-the-result-looks-like",children:["What the result looks like",e.jsx(t.a,{"aria-hidden":"true",tabIndex:"-1",href:"#what-the-result-looks-like",children:e.jsx(t.div,{"data-autolink-icon":!0})})]}),`
`,e.jsx(t.p,{children:"After submission, the trade panel shows:"}),`
`,e.jsxs(t.ul,{children:[`
`,e.jsx(t.li,{children:"Parent trade ID"}),`
`,e.jsx(t.li,{children:"Per-wallet rows: wallet name, amount, tx hash, status"}),`
`,e.jsx(t.li,{children:"Aggregated totals (total token received, total SOL spent)"}),`
`]}),`
`,e.jsxs(t.p,{children:["Failed rows show a brief reason (",e.jsx(t.code,{children:"SLIPPAGE_EXCEEDED"}),", ",e.jsx(t.code,{children:"INSUFFICIENT_BALANCE"}),", ",e.jsx(t.code,{children:"NO_ACTIVE_POOL"}),", etc.)."]}),`
`,e.jsxs(t.h2,{id:"when-to-use-this",children:["When to use this",e.jsx(t.a,{"aria-hidden":"true",tabIndex:"-1",href:"#when-to-use-this",children:e.jsx(t.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(t.table,{children:[e.jsx(t.thead,{children:e.jsxs(t.tr,{children:[e.jsx(t.th,{children:"Situation"}),e.jsx(t.th,{children:"Good fit?"})]})}),e.jsxs(t.tbody,{children:[e.jsxs(t.tr,{children:[e.jsx(t.td,{children:"Fresh launch, want size from multiple wallets"}),e.jsx(t.td,{children:"Yes."})]}),e.jsxs(t.tr,{children:[e.jsx(t.td,{children:"Hiding a large order across addresses"}),e.jsx(t.td,{children:"Yes — subject to public on-chain traceability."})]}),e.jsxs(t.tr,{children:[e.jsx(t.td,{children:"Splitting risk across imported + Turnkey wallets"}),e.jsx(t.td,{children:"Yes."})]}),e.jsxs(t.tr,{children:[e.jsx(t.td,{children:"Need guaranteed atomic execution"}),e.jsx(t.td,{children:"No — use a single wallet."})]}),e.jsxs(t.tr,{children:[e.jsx(t.td,{children:"Very small total order"}),e.jsx(t.td,{children:"No — per-wallet minimum eats the size."})]})]})]}),`
`,e.jsxs(t.h2,{id:"imported-wallets-in-multi-wallet",children:["Imported wallets in multi-wallet",e.jsx(t.a,{"aria-hidden":"true",tabIndex:"-1",href:"#imported-wallets-in-multi-wallet",children:e.jsx(t.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(t.p,{children:["Turnkey wallets and imported local wallets can be mixed in the same multi-wallet trade. Imported wallets will route through ",e.jsx(t.a,{href:"/trading/mev-protection",children:"MEV protection"})," on Solana; Turnkey wallets will silently fall back to standard RPC in the same trade."]}),`
`,e.jsxs(t.h2,{id:"what-to-do-next",children:["What to do next",e.jsx(t.a,{"aria-hidden":"true",tabIndex:"-1",href:"#what-to-do-next",children:e.jsx(t.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(t.ul,{children:[`
`,e.jsxs(t.li,{children:["Manage the wallet set → ",e.jsx(t.a,{href:"/funding/multi-wallet-management",children:"Multi-wallet management"})]}),`
`,e.jsxs(t.li,{children:["Import a local wallet for MEV routing → ",e.jsx(t.a,{href:"/funding/wallet-import-export",children:"Wallet import & export"})]}),`
`,e.jsxs(t.li,{children:["Standard single-wallet trading → ",e.jsx(t.a,{href:"/getting-started/first-trade",children:"Your first trade"})]}),`
`]})]})}function r(l={}){const{wrapper:t}={...n(),...l.components};return t?e.jsx(t,{...l,children:e.jsx(s,{...l})}):s(l)}export{r as default,a as frontmatter};
