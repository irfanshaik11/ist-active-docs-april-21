import{u as i,j as e}from"./index-R9Jm-Ows.js";const a={title:"Convert",description:"In-app swap between SOL, USDC, and other assets held in your Interstate wallet. Convert tab in the deposit modal."};function r(n){const t={a:"a",div:"div",h1:"h1",h2:"h2",header:"header",li:"li",ol:"ol",p:"p",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...i(),...n.components};return e.jsxs(e.Fragment,{children:[e.jsx(t.header,{children:e.jsxs(t.h1,{id:"convert",children:["Convert",e.jsx(t.a,{"aria-hidden":"true",tabIndex:"-1",href:"#convert",children:e.jsx(t.div,{"data-autolink-icon":!0})})]})}),`
`,e.jsx(t.p,{children:"Swap between assets you already hold — without opening a trade page, without a contract address. Use this when you bought the wrong asset on the onramp, or want to park a position in USDC before re-entering."}),`
`,e.jsxs(t.h2,{id:"where-to-find-it",children:["Where to find it",e.jsx(t.a,{"aria-hidden":"true",tabIndex:"-1",href:"#where-to-find-it",children:e.jsx(t.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(t.p,{children:["Header → ",e.jsx(t.strong,{children:"Deposit"})," → ",e.jsx(t.strong,{children:"Convert"})," tab."]}),`
`,e.jsx(t.p,{children:"The Convert tab sits alongside Deposit, Withdraw, and Buy in the same modal."}),`
`,e.jsxs(t.h2,{id:"what-it-does",children:["What it does",e.jsx(t.a,{"aria-hidden":"true",tabIndex:"-1",href:"#what-it-does",children:e.jsx(t.div,{"data-autolink-icon":!0})})]}),`
`,e.jsx(t.p,{children:"A simple two-sided swap:"}),`
`,e.jsxs(t.ol,{children:[`
`,e.jsxs(t.li,{children:["Pick the asset you're swapping ",e.jsx(t.strong,{children:"from"})," (e.g., SOL)"]}),`
`,e.jsxs(t.li,{children:["Pick the asset you're swapping ",e.jsx(t.strong,{children:"to"})," (e.g., USDC)"]}),`
`,e.jsx(t.li,{children:"Enter the amount"}),`
`,e.jsx(t.li,{children:"Confirm"}),`
`]}),`
`,e.jsx(t.p,{children:"The swap executes against Solana DEX liquidity, using the same routing backbone as a normal trade. You'll see the quote, price impact, and the amount you'll receive before you confirm."}),`
`,e.jsxs(t.h2,{id:"supported-pairs",children:["Supported pairs",e.jsx(t.a,{"aria-hidden":"true",tabIndex:"-1",href:"#supported-pairs",children:e.jsx(t.div,{"data-autolink-icon":!0})})]}),`
`,e.jsx(t.p,{children:"Convert is primarily for utility swaps on Solana:"}),`
`,e.jsxs(t.ul,{children:[`
`,e.jsx(t.li,{children:"SOL ↔ USDC"}),`
`,e.jsx(t.li,{children:"SOL ↔ USDT"}),`
`,e.jsx(t.li,{children:"USDC ↔ USDT"}),`
`,e.jsx(t.li,{children:"Plus common large-cap Solana assets"}),`
`]}),`
`,e.jsx(t.p,{children:"If the pair you want isn't in Convert, open the token's trade page and swap there — the full spot flow supports any tradeable token on Solana."}),`
`,e.jsxs(t.h2,{id:"when-to-use-convert-vs-trade",children:["When to use Convert vs. Trade",e.jsx(t.a,{"aria-hidden":"true",tabIndex:"-1",href:"#when-to-use-convert-vs-trade",children:e.jsx(t.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(t.table,{children:[e.jsx(t.thead,{children:e.jsxs(t.tr,{children:[e.jsx(t.th,{children:"Situation"}),e.jsx(t.th,{children:"Use"})]})}),e.jsxs(t.tbody,{children:[e.jsxs(t.tr,{children:[e.jsx(t.td,{children:'"I bought USDC on the ramp, need SOL to trade"'}),e.jsx(t.td,{children:e.jsx(t.strong,{children:"Convert"})})]}),e.jsxs(t.tr,{children:[e.jsx(t.td,{children:'"I want to exit to stables before tonight"'}),e.jsxs(t.td,{children:[e.jsx(t.strong,{children:"Convert"})," (SOL → USDC)"]})]}),e.jsxs(t.tr,{children:[e.jsx(t.td,{children:'"I want to buy a specific memecoin"'}),e.jsxs(t.td,{children:[e.jsx(t.strong,{children:"Trade page"})," — ",e.jsx(t.a,{href:"/getting-started/first-trade",children:"Your first trade"})]})]}),e.jsxs(t.tr,{children:[e.jsx(t.td,{children:'"I want a limit order"'}),e.jsxs(t.td,{children:[e.jsx(t.strong,{children:"Trade page"})," (Convert is market-only)"]})]})]})]}),`
`,e.jsx(t.p,{children:"Convert is market-only and meant for known stable-ish pairs. For memecoin trading with slippage / priority fee control, use the trade page."}),`
`,e.jsxs(t.h2,{id:"fees",children:["Fees",e.jsx(t.a,{"aria-hidden":"true",tabIndex:"-1",href:"#fees",children:e.jsx(t.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(t.ul,{children:[`
`,e.jsxs(t.li,{children:[e.jsx(t.strong,{children:"Platform fee"})," — same Interstate trading fee as a normal swap. See ",e.jsx(t.a,{href:"/fees",children:"Fees"}),"."]}),`
`,e.jsxs(t.li,{children:[e.jsx(t.strong,{children:"DEX fee"})," — paid to the underlying pool (built into the quote)."]}),`
`,e.jsxs(t.li,{children:[e.jsx(t.strong,{children:"Network fee"})," — Solana priority fee, small."]}),`
`]}),`
`,e.jsx(t.p,{children:'No flat "convert" fee. The quote shown is what you get.'}),`
`,e.jsxs(t.h2,{id:"slippage-and-priority-fee",children:["Slippage and priority fee",e.jsx(t.a,{"aria-hidden":"true",tabIndex:"-1",href:"#slippage-and-priority-fee",children:e.jsx(t.div,{"data-autolink-icon":!0})})]}),`
`,e.jsx(t.p,{children:"Convert uses sensible defaults for stable-ish pairs. For very large amounts, price impact may exceed defaults — the quote shows expected impact before you confirm. If it's too high, split into smaller swaps or use the trade page with custom slippage."}),`
`,e.jsxs(t.h2,{id:"mev-protection",children:["MEV protection",e.jsx(t.a,{"aria-hidden":"true",tabIndex:"-1",href:"#mev-protection",children:e.jsx(t.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(t.p,{children:["Same caveat as normal trading: MEV protection only applies to ",e.jsx(t.strong,{children:"imported local wallets"}),". Turnkey wallets (the default for email / Google signup) route through standard RPC regardless of setting. See ",e.jsx(t.a,{href:"/trading/mev-protection",children:"MEV protection"}),"."]}),`
`,e.jsxs(t.p,{children:["For large stable-pair conversions where a sandwich is possible, import a local wallet first. See ",e.jsx(t.a,{href:"/funding/wallet-import-export",children:"Wallet import & export"}),"."]}),`
`,e.jsxs(t.h2,{id:"multi-wallet",children:["Multi-wallet",e.jsx(t.a,{"aria-hidden":"true",tabIndex:"-1",href:"#multi-wallet",children:e.jsx(t.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(t.p,{children:["Convert operates on the ",e.jsx(t.strong,{children:"currently selected wallet"})," in the header switcher. To convert from a different wallet, switch first. See ",e.jsx(t.a,{href:"/funding/multi-wallet-management",children:"Managing multiple wallets"}),"."]}),`
`,e.jsxs(t.h2,{id:"evm-chains-and-cross-chain",children:["EVM chains and cross-chain",e.jsx(t.a,{"aria-hidden":"true",tabIndex:"-1",href:"#evm-chains-and-cross-chain",children:e.jsx(t.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(t.p,{children:["Convert is Solana-only. To move funds between chains, use ",e.jsx(t.strong,{children:"Bridge"})," in the header account menu. To swap into an EVM token, use that token's trade page."]}),`
`,e.jsxs(t.h2,{id:"what-to-do-next",children:["What to do next",e.jsx(t.a,{"aria-hidden":"true",tabIndex:"-1",href:"#what-to-do-next",children:e.jsx(t.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(t.ul,{children:[`
`,e.jsxs(t.li,{children:["Withdraw stables out → ",e.jsx(t.a,{href:"/funding/withdrawals",children:"Withdrawals"})]}),`
`,e.jsxs(t.li,{children:["Buy with fiat → ",e.jsx(t.a,{href:"/funding/onramp",children:"Onramp"})]}),`
`,e.jsxs(t.li,{children:["Make a memecoin trade → ",e.jsx(t.a,{href:"/getting-started/first-trade",children:"Your first trade"})]}),`
`]})]})}function d(n={}){const{wrapper:t}={...i(),...n.components};return t?e.jsx(t,{...n,children:e.jsx(r,{...n})}):r(n)}export{d as default,a as frontmatter};
