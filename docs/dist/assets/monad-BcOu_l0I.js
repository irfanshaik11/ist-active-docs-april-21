import{u as r,j as e}from"./index-R9Jm-Ows.js";const s={title:"Trading on Monad",description:"Spot trading on Monad via Uniswap V2/V3 and the Universal Router. Beta — some Solana features are unavailable."};function t(i){const n={a:"a",code:"code",div:"div",h1:"h1",h2:"h2",header:"header",li:"li",ol:"ol",p:"p",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...r(),...i.components};return e.jsxs(e.Fragment,{children:[e.jsx(n.header,{children:e.jsxs(n.h1,{id:"trading-on-monad",children:["Trading on Monad",e.jsx(n.a,{"aria-hidden":"true",tabIndex:"-1",href:"#trading-on-monad",children:e.jsx(n.div,{"data-autolink-icon":!0})})]})}),`
`,e.jsxs(n.p,{children:["Monad spot trading is ",e.jsx(n.strong,{children:"beta"}),". Same UX surface as Solana — buy, sell by percentage, sell exact amount — with a different execution engine underneath."]}),`
`,e.jsxs(n.p,{children:[`::: warning Beta status
Monad trading works but has narrower feature coverage than Solana. See `,e.jsx(n.a,{href:"#whats-unavailable-on-monad",children:"What's unavailable on Monad"}),` below.
:::`]}),`
`,e.jsxs(n.h2,{id:"what-interstate-routes-through",children:["What Interstate routes through",e.jsx(n.a,{"aria-hidden":"true",tabIndex:"-1",href:"#what-interstate-routes-through",children:e.jsx(n.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(n.table,{children:[e.jsx(n.thead,{children:e.jsxs(n.tr,{children:[e.jsx(n.th,{children:"Protocol"}),e.jsx(n.th,{children:"Coverage"})]})}),e.jsxs(n.tbody,{children:[e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"Uniswap V2"})}),e.jsx(n.td,{children:"Constant-product pools"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"Uniswap V3"})}),e.jsx(n.td,{children:"0.05%, 0.3%, 1% fee tiers"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"Universal Router"})}),e.jsx(n.td,{children:"Trade path aggregation"})]})]})]}),`
`,e.jsx(n.p,{children:"Pool discovery queries Uniswap V2 and V3 factory contracts and picks the highest-TVL pool for the token."}),`
`,e.jsxs(n.h2,{id:"native-asset",children:["Native asset",e.jsx(n.a,{"aria-hidden":"true",tabIndex:"-1",href:"#native-asset",children:e.jsx(n.div,{"data-autolink-icon":!0})})]}),`
`,e.jsx(n.table,{children:e.jsx(n.thead,{children:e.jsxs(n.tr,{children:[e.jsx(n.th,{children:"Asset"}),e.jsx(n.th,{children:"MON"})]})})}),`
`,e.jsx(n.p,{children:"You pay for trades in MON and the platform denominates sells in MON. ERC-20 tokens on Monad are traded against native MON."}),`
`,e.jsxs(n.h2,{id:"10-mon-reserve",children:["10 MON reserve",e.jsx(n.a,{"aria-hidden":"true",tabIndex:"-1",href:"#10-mon-reserve",children:e.jsx(n.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(n.p,{children:[`::: danger 10 MON must remain in your wallet at all times
The pre-check on every Monad trade enforces this. A trade that would drop your MON balance below `,e.jsx(n.strong,{children:"10 MON"}),` after gas and value transfer is rejected. This keeps your wallet funded for future gas.
:::`]}),`
`,e.jsx(n.p,{children:"Plan trade sizes to leave at least 10 MON headroom plus an estimate for gas."}),`
`,e.jsxs(n.h2,{id:"gas--charged-on-gaslimit-not-on-use",children:["Gas — charged on gasLimit, not on use",e.jsx(n.a,{"aria-hidden":"true",tabIndex:"-1",href:"#gas--charged-on-gaslimit-not-on-use",children:e.jsx(n.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(n.p,{children:["::: warning Monad charges gas on ",e.jsx(n.code,{children:"gasLimit"}),", not ",e.jsx(n.code,{children:"gasUsed"}),`
Unlike Ethereum mainnet, Monad charges you for the full `,e.jsx(n.code,{children:"gasLimit"}),` you send — not just what the transaction actually consumed.
:::`]}),`
`,e.jsx(n.p,{children:"To avoid overpaying while still ensuring trades land:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:["Interstate adds a ",e.jsx(n.strong,{children:"10% buffer"})," to its gas estimate."]}),`
`,e.jsxs(n.li,{children:["Gas is capped at ",e.jsx(n.strong,{children:"30 million per transaction"}),"."]}),`
`]}),`
`,e.jsx(n.p,{children:"You don't set this manually. The pre-check endpoint handles it. But know that your MON cost per trade is higher than it would be on a gas-refund chain."}),`
`,e.jsxs(n.h2,{id:"finality",children:["Finality",e.jsx(n.a,{"aria-hidden":"true",tabIndex:"-1",href:"#finality",children:e.jsx(n.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(n.table,{children:[e.jsx(n.thead,{children:e.jsxs(n.tr,{children:[e.jsx(n.th,{children:"State"}),e.jsx(n.th,{children:"Timing"})]})}),e.jsxs(n.tbody,{children:[e.jsxs(n.tr,{children:[e.jsxs(n.td,{children:[e.jsx(n.strong,{children:"Voted / speculative"})," (receipt available)"]}),e.jsx(n.td,{children:"~400ms"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"Finalized"})}),e.jsx(n.td,{children:"~800ms"})]})]})]}),`
`,e.jsx(n.p,{children:"Interstate treats Finalized as the execution confirmation for portfolio updates. Receipts surface faster but are not final."}),`
`,e.jsxs(n.h2,{id:"chain-ids",children:["Chain IDs",e.jsx(n.a,{"aria-hidden":"true",tabIndex:"-1",href:"#chain-ids",children:e.jsx(n.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(n.table,{children:[e.jsx(n.thead,{children:e.jsxs(n.tr,{children:[e.jsx(n.th,{children:"Network"}),e.jsx(n.th,{children:"Chain ID"})]})}),e.jsxs(n.tbody,{children:[e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Monad mainnet"}),e.jsx(n.td,{children:e.jsx(n.strong,{children:"143"})})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Monad testnet"}),e.jsx(n.td,{children:e.jsx(n.strong,{children:"10143"})})]})]})]}),`
`,e.jsxs(n.h2,{id:"how-trading-works",children:["How trading works",e.jsx(n.a,{"aria-hidden":"true",tabIndex:"-1",href:"#how-trading-works",children:e.jsx(n.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(n.ol,{children:[`
`,e.jsxs(n.li,{children:["Navigate to ",e.jsx(n.code,{children:"interstate.trade/trade/monad/[contractAddress]"}),", or switch the chain in the header ",e.jsx(n.code,{children:"BlockchainSwitcher"}),"."]}),`
`,e.jsx(n.li,{children:"Enter an amount (MON for buys; % or tokens for sells)."}),`
`,e.jsx(n.li,{children:"Confirm."}),`
`,e.jsx(n.li,{children:"Pool discovery picks the highest-TVL Uniswap V2 / V3 pool."}),`
`,e.jsx(n.li,{children:"The tx signs and submits via your Turnkey wallet."}),`
`,e.jsx(n.li,{children:"Portfolio updates once the tx is Finalized."}),`
`]}),`
`,e.jsxs(n.h2,{id:"whats-unavailable-on-monad",children:["What's unavailable on Monad",e.jsx(n.a,{"aria-hidden":"true",tabIndex:"-1",href:"#whats-unavailable-on-monad",children:e.jsx(n.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(n.p,{children:["The following Solana features are ",e.jsx(n.strong,{children:"not exposed"})," on Monad trading:"]}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"MEV mode"})," — no Jito/Nozomi equivalent. Transactions submit through the standard RPC. See ",e.jsx(n.a,{href:"/trading/mev-protection",children:"MEV protection"}),"."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Custom RPC"})," override in quick-buy presets"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Limit orders"})," — not currently available on Monad"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Live tab"})," on Discover — Monad is limited to Trending and New Pairs tabs"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Surge / xStocks tabs"})," — Solana-only"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Some token analytics"})," — data coverage is narrower than Solana"]}),`
`]}),`
`,e.jsxs(n.h2,{id:"multi-wallet-trading",children:["Multi-wallet trading",e.jsx(n.a,{"aria-hidden":"true",tabIndex:"-1",href:"#multi-wallet-trading",children:e.jsx(n.div,{"data-autolink-icon":!0})})]}),`
`,e.jsx(n.p,{children:"Multi-wallet trading is supported on Monad at the backend level. You can route a single buy or sell across multiple Monad wallets."}),`
`,e.jsxs(n.h2,{id:"portfolio",children:["Portfolio",e.jsx(n.a,{"aria-hidden":"true",tabIndex:"-1",href:"#portfolio",children:e.jsx(n.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(n.p,{children:["Monad positions show up in ",e.jsx(n.a,{href:"https://interstate.trade/portfolio",children:"Portfolio"})," alongside Solana positions. Chain is indicated on every row. The ",e.jsx(n.code,{children:"blockchain"})," filter switches between ",e.jsx(n.code,{children:"sol"})," and ",e.jsx(n.code,{children:"monad"}),"."]}),`
`,e.jsxs(n.h2,{id:"discover-on-monad",children:["Discover on Monad",e.jsx(n.a,{"aria-hidden":"true",tabIndex:"-1",href:"#discover-on-monad",children:e.jsx(n.div,{"data-autolink-icon":!0})})]}),`
`,e.jsx(n.p,{children:"Only two tabs are available on Monad Discover:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"Trending"}),`
`,e.jsx(n.li,{children:"New Pairs"}),`
`]}),`
`,e.jsx(n.p,{children:"Everything else is Solana-only for now."}),`
`,e.jsxs(n.h2,{id:"read-next",children:["Read next",e.jsx(n.a,{"aria-hidden":"true",tabIndex:"-1",href:"#read-next",children:e.jsx(n.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.a,{href:"/trading/solana-spot/overview",children:"Solana Spot overview"})," — for comparison"]}),`
`,e.jsx(n.li,{children:e.jsx(n.a,{href:"/trading/order-execution",children:"Order execution"})}),`
`,e.jsxs(n.li,{children:[e.jsx(n.a,{href:"/trading/mev-protection",children:"MEV protection"})," — why Monad doesn't have it yet"]}),`
`,e.jsx(n.li,{children:e.jsx(n.a,{href:"/getting-started/what-is-interstate",children:"What is Interstate"})}),`
`]})]})}function d(i={}){const{wrapper:n}={...r(),...i.components};return n?e.jsx(n,{...i,children:e.jsx(t,{...i})}):t(i)}export{d as default,s as frontmatter};
