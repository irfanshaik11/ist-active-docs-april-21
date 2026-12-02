import{u as t,j as e}from"./index-R9Jm-Ows.js";const a={title:"Order execution",description:"How a trade goes from your click to an on-chain transaction. Turnkey-signed vs imported local wallet. RPC paths and MEV routing."};function r(i){const n={a:"a",code:"code",div:"div",h1:"h1",h2:"h2",header:"header",li:"li",ol:"ol",p:"p",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...t(),...i.components};return e.jsxs(e.Fragment,{children:[e.jsx(n.header,{children:e.jsxs(n.h1,{id:"order-execution",children:["Order execution",e.jsx(n.a,{"aria-hidden":"true",tabIndex:"-1",href:"#order-execution",children:e.jsx(n.div,{"data-autolink-icon":!0})})]})}),`
`,e.jsxs(n.p,{children:["Every trade on Interstate follows roughly the same path. The path differs in ",e.jsx(n.strong,{children:"who signs"})," and ",e.jsx(n.strong,{children:"where the transaction submits"}),"."]}),`
`,e.jsxs(n.h2,{id:"two-wallet-types",children:["Two wallet types",e.jsx(n.a,{"aria-hidden":"true",tabIndex:"-1",href:"#two-wallet-types",children:e.jsx(n.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(n.table,{children:[e.jsx(n.thead,{children:e.jsxs(n.tr,{children:[e.jsx(n.th,{children:"Wallet"}),e.jsx(n.th,{children:"How you got it"}),e.jsx(n.th,{children:"How it signs"})]})}),e.jsxs(n.tbody,{children:[e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"Turnkey wallet"})}),e.jsx(n.td,{children:"Default — created at email / Google signup. Key lives in a Turnkey HSM enclave."}),e.jsx(n.td,{children:"Interstate backend requests a signature from Turnkey on your behalf. Your key never leaves the enclave in plaintext."})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"Imported local wallet"})}),e.jsx(n.td,{children:"You imported an existing Solana private key or mnemonic."}),e.jsx(n.td,{children:"Sign locally with your key."})]})]})]}),`
`,e.jsxs(n.p,{children:["You can hold both. The active wallet in the header's ",e.jsx(n.code,{children:"WalletSwitcher"})," is the one that signs the next trade."]}),`
`,e.jsxs(n.h2,{id:"the-execution-path",children:["The execution path",e.jsx(n.a,{"aria-hidden":"true",tabIndex:"-1",href:"#the-execution-path",children:e.jsx(n.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(n.ol,{children:[`
`,e.jsx(n.li,{children:"You click Buy / Sell (or a limit-order trigger fires)."}),`
`,e.jsx(n.li,{children:"The backend pre-checks balance, slippage, and pool."}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Pool discovery"})," — the correct DEX pool is identified. See ",e.jsx(n.a,{href:"/trading/solana-spot/pool-discovery",children:"Pool discovery"}),"."]}),`
`,e.jsx(n.li,{children:"A Solana transaction is built for the correct protocol (Pumpfun, PumpSwap, Raydium CPMM/CLMM/Launchpad, Meteora DBC/AMM V1/V2/DLMM, MoonShot)."}),`
`,e.jsx(n.li,{children:"The transaction is signed — either by Turnkey on your behalf, or locally if you're using an imported wallet."}),`
`,e.jsx(n.li,{children:"The transaction is submitted to the chain."}),`
`,e.jsx(n.li,{children:"On confirmation, the backend records the trade, updates your portfolio, and returns the result."}),`
`]}),`
`,e.jsxs(n.h2,{id:"standard-rpc-submission",children:["Standard RPC submission",e.jsx(n.a,{"aria-hidden":"true",tabIndex:"-1",href:"#standard-rpc-submission",children:e.jsx(n.div,{"data-autolink-icon":!0})})]}),`
`,e.jsx(n.p,{children:"The default path. The signed transaction goes through the platform's RPC endpoint to a validator. This is the path used for:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"All Turnkey wallets, regardless of MEV mode"}),`
`,e.jsxs(n.li,{children:["Any Solana trade with MEV mode ",e.jsx(n.strong,{children:"Off"})]}),`
`]}),`
`,e.jsxs(n.h2,{id:"mev-protected-submission",children:["MEV-protected submission",e.jsx(n.a,{"aria-hidden":"true",tabIndex:"-1",href:"#mev-protected-submission",children:e.jsx(n.div,{"data-autolink-icon":!0})})]}),`
`,e.jsx(n.p,{children:"Imported local wallets can opt in to MEV protection. When enabled, the signed transaction routes through either:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Jito"})," — bundle submission to Jito block engine"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Nozomi"})," — multi-region transaction forwarding"]}),`
`]}),`
`,e.jsxs(n.p,{children:[`::: danger MEV protection only works for imported local wallets
If you signed up with email or Google, you have a `,e.jsx(n.strong,{children:"Turnkey wallet"}),", which silently falls back to standard RPC even when MEV mode is set to Reduced or Secure."]}),`
`,e.jsxs(n.p,{children:["To get actual Jito/Nozomi routing, you need to ",e.jsx(n.strong,{children:"import a local Solana wallet"})," and trade from that wallet. See ",e.jsx(n.a,{href:"/trading/mev-protection",children:"MEV protection"}),`.
:::`]}),`
`,e.jsxs(n.h2,{id:"helius-fast-send-for-pumpswap",children:["Helius fast-send for PumpSwap",e.jsx(n.a,{"aria-hidden":"true",tabIndex:"-1",href:"#helius-fast-send-for-pumpswap",children:e.jsx(n.div,{"data-autolink-icon":!0})})]}),`
`,e.jsx(n.p,{children:"PumpSwap (PumpAmm) buys use a Helius-based fast-send path for reduced latency. This is a transport optimization — it does not change signing semantics. Turnkey-signed PumpSwap buys still go through standard submission; the Helius path speeds up the round trip."}),`
`,e.jsxs(n.h2,{id:"pumpfun-buy--fire-and-record",children:["Pumpfun buy — fire-and-record",e.jsx(n.a,{"aria-hidden":"true",tabIndex:"-1",href:"#pumpfun-buy--fire-and-record",children:e.jsx(n.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(n.p,{children:["Buys on the Pump.fun bonding curve return a response ",e.jsx(n.strong,{children:"immediately"})," after submission. Confirmation and trade recording happen in a ",e.jsx(n.strong,{children:"background job"}),"."]}),`
`,e.jsx(n.p,{children:"What this means:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"The UI responds fast"}),`
`,e.jsx(n.li,{children:"The portfolio entry may lag by a second or two while the job confirms"}),`
`,e.jsx(n.li,{children:"A failed confirmation will surface as an error in the trade activity feed"}),`
`]}),`
`,e.jsxs(n.h2,{id:"parameters-carried-on-every-trade",children:["Parameters carried on every trade",e.jsx(n.a,{"aria-hidden":"true",tabIndex:"-1",href:"#parameters-carried-on-every-trade",children:e.jsx(n.div,{"data-autolink-icon":!0})})]}),`
`,e.jsx(n.p,{children:"Every trade request (market, quick-buy, limit-order fill) carries:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"Slippage"}),`
`,e.jsx(n.li,{children:"Priority fee"}),`
`,e.jsx(n.li,{children:"Optional bribe"}),`
`,e.jsx(n.li,{children:"MEV mode (Solana)"}),`
`,e.jsx(n.li,{children:"Optional custom RPC (Solana, imported local wallets)"}),`
`]}),`
`,e.jsxs(n.p,{children:["Limit orders ",e.jsx(n.strong,{children:"snapshot these at creation time"}),". They do not pick up preset changes made later. See ",e.jsx(n.a,{href:"/trading/solana-spot/limit-orders",children:"Limit orders"}),"."]}),`
`,e.jsxs(n.h2,{id:"multi-wallet-execution",children:["Multi-wallet execution",e.jsx(n.a,{"aria-hidden":"true",tabIndex:"-1",href:"#multi-wallet-execution",children:e.jsx(n.div,{"data-autolink-icon":!0})})]}),`
`,e.jsx(n.p,{children:"You can split a single trade across multiple wallets. Distribution strategies: proportional (default, recommended), equal, greedy. Executed sequentially on Solana to avoid RPC rate limits. Up to 5–10 wallets per trade is the reasonable practical ceiling."}),`
`,e.jsx(n.p,{children:"Each child trade returns its own tx hash; the parent result aggregates them. Partial success (some wallets fill, some fail) is possible."}),`
`,e.jsxs(n.h2,{id:"what-you-get-back-on-success",children:["What you get back on success",e.jsx(n.a,{"aria-hidden":"true",tabIndex:"-1",href:"#what-you-get-back-on-success",children:e.jsx(n.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"Token amount received (for buys) or SOL / native coin received (for sells)"}),`
`,e.jsx(n.li,{children:"Transaction hash — linkable to Solscan or the chain's block explorer"}),`
`,e.jsx(n.li,{children:"Per-wallet hashes if multi-wallet"}),`
`,e.jsx(n.li,{children:"Updated portfolio position with live PnL"}),`
`]}),`
`,e.jsxs(n.h2,{id:"what-you-get-on-failure",children:["What you get on failure",e.jsx(n.a,{"aria-hidden":"true",tabIndex:"-1",href:"#what-you-get-on-failure",children:e.jsx(n.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:["Error code — e.g., ",e.jsx(n.code,{children:"NO_ACTIVE_POOL"}),", ",e.jsx(n.code,{children:"POOL_GRADUATED"}),", insufficient balance, slippage exceeded"]}),`
`,e.jsx(n.li,{children:"Human-readable reason"}),`
`,e.jsx(n.li,{children:"For limit orders: retry attempt number (up to 3)"}),`
`]}),`
`,e.jsxs(n.h2,{id:"read-next",children:["Read next",e.jsx(n.a,{"aria-hidden":"true",tabIndex:"-1",href:"#read-next",children:e.jsx(n.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:e.jsx(n.a,{href:"/trading/mev-protection",children:"MEV protection"})}),`
`,e.jsx(n.li,{children:e.jsx(n.a,{href:"/trading/solana-spot/pool-discovery",children:"Pool discovery"})}),`
`,e.jsx(n.li,{children:e.jsx(n.a,{href:"/trading/solana-spot/limit-orders",children:"Limit orders"})}),`
`,e.jsx(n.li,{children:e.jsx(n.a,{href:"/trading/solana-spot/slippage-priority-fees",children:"Slippage and priority fees"})}),`
`]})]})}function l(i={}){const{wrapper:n}={...t(),...i.components};return n?e.jsx(n,{...i,children:e.jsx(r,{...i})}):r(i)}export{l as default,a as frontmatter};
