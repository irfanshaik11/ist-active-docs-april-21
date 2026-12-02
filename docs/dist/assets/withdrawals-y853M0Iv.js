import{u as a,j as e}from"./index-R9Jm-Ows.js";const d={title:"Withdrawals",description:"Withdraw from Solana or EVM chains (Ethereum, Base, BNB Chain, Robinhood Chain). Flat 0.0005 SOL fee on Solana; network gas on EVM chains."};function i(t){const n={a:"a",code:"code",div:"div",h1:"h1",h2:"h2",header:"header",li:"li",p:"p",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...a(),...t.components};return e.jsxs(e.Fragment,{children:[e.jsx(n.header,{children:e.jsxs(n.h1,{id:"withdrawals",children:["Withdrawals",e.jsx(n.a,{"aria-hidden":"true",tabIndex:"-1",href:"#withdrawals",children:e.jsx(n.div,{"data-autolink-icon":!0})})]})}),`
`,e.jsx(n.p,{children:"Move funds out of your Interstate wallet to any external address."}),`
`,e.jsxs(n.h2,{id:"open-the-withdraw-tab",children:["Open the withdraw tab",e.jsx(n.a,{"aria-hidden":"true",tabIndex:"-1",href:"#open-the-withdraw-tab",children:e.jsx(n.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(n.p,{children:["Open the account menu in the header → ",e.jsx(n.strong,{children:"Withdraw"})," (alongside Deposit, Bridge and Buy)."]}),`
`,e.jsxs(n.h2,{id:"fees",children:["Fees",e.jsx(n.a,{"aria-hidden":"true",tabIndex:"-1",href:"#fees",children:e.jsx(n.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(n.table,{children:[e.jsx(n.thead,{children:e.jsxs(n.tr,{children:[e.jsx(n.th,{children:"Chain"}),e.jsx(n.th,{children:"Fee"})]})}),e.jsxs(n.tbody,{children:[e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"Solana"})}),e.jsxs(n.td,{children:[e.jsx(n.strong,{children:"0.0005 SOL flat"}),", per withdrawal."]})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"EVM chains"})}),e.jsx(n.td,{children:"Network gas, paid in the chain's native coin (ETH on Ethereum, Base and Robinhood Chain; BNB on BNB Chain)."})]})]})]}),`
`,e.jsx(n.p,{children:"The Solana fee is not a percentage. It's the same whether you withdraw 0.01 SOL or 100 SOL."}),`
`,e.jsxs(n.h2,{id:"chain-aware-routing",children:["Chain-aware routing",e.jsx(n.a,{"aria-hidden":"true",tabIndex:"-1",href:"#chain-aware-routing",children:e.jsx(n.div,{"data-autolink-icon":!0})})]}),`
`,e.jsx(n.p,{children:"The withdraw action is chain-aware. It uses the chain selected in the app header — Solana, Ethereum, Base, BNB Chain or Robinhood Chain. There is no separate per-chain withdraw button to hunt for."}),`
`,e.jsx(n.p,{children:"Pick the chain in the header before opening the modal. The amount and destination fields validate against that chain's format."}),`
`,e.jsxs(n.h2,{id:"destination-address-validation",children:["Destination address validation",e.jsx(n.a,{"aria-hidden":"true",tabIndex:"-1",href:"#destination-address-validation",children:e.jsx(n.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(n.table,{children:[e.jsx(n.thead,{children:e.jsxs(n.tr,{children:[e.jsx(n.th,{children:"Chain"}),e.jsx(n.th,{children:"Format expected"})]})}),e.jsxs(n.tbody,{children:[e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Solana"}),e.jsx(n.td,{children:"Base58, 32–44 chars, on the Ed25519 curve."})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"EVM chains"}),e.jsxs(n.td,{children:[e.jsx(n.code,{children:"0x"})," prefix, 40 hex chars, checksum-aware."]})]})]})]}),`
`,e.jsxs(n.p,{children:["Sending to the wrong-chain format is blocked at submission. Sending to a valid-format address on the wrong chain is ",e.jsx(n.strong,{children:"not"})," blocked — the burden is on you to pick a correct destination."]}),`
`,e.jsx(n.p,{children:`::: danger Double-check the address
Withdrawals are on-chain and irreversible. Paste the address fresh — clipboard hijacking malware is a known attack vector.
:::`}),`
`,e.jsxs(n.h2,{id:"multi-wallet-withdrawals",children:["Multi-wallet withdrawals",e.jsx(n.a,{"aria-hidden":"true",tabIndex:"-1",href:"#multi-wallet-withdrawals",children:e.jsx(n.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(n.p,{children:["Withdrawals debit the ",e.jsx(n.strong,{children:"wallet currently selected"})," in the header switcher. To withdraw from a different wallet, switch first."]}),`
`,e.jsxs(n.p,{children:["To see each wallet's balance first, open ",e.jsx(n.a,{href:"/account/portfolio",children:"Portfolio"})," → ",e.jsx(n.strong,{children:"Wallets"}),". See ",e.jsx(n.a,{href:"/funding/multi-wallet-management",children:"Managing multiple wallets"}),"."]}),`
`,e.jsxs(n.h2,{id:"withdrawal-history",children:["Withdrawal history",e.jsx(n.a,{"aria-hidden":"true",tabIndex:"-1",href:"#withdrawal-history",children:e.jsx(n.div,{"data-autolink-icon":!0})})]}),`
`,e.jsx(n.p,{children:"Accessible from the Withdraw tab. Shows:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"Destination address"}),`
`,e.jsx(n.li,{children:"Amount and chain"}),`
`,e.jsx(n.li,{children:"Status (pending / completed / failed)"}),`
`,e.jsx(n.li,{children:"Transaction hash (links to the chain's block explorer)"}),`
`]}),`
`,e.jsx(n.p,{children:"Use it to confirm a withdrawal landed before contacting support."}),`
`,e.jsxs(n.h2,{id:"common-failures",children:["Common failures",e.jsx(n.a,{"aria-hidden":"true",tabIndex:"-1",href:"#common-failures",children:e.jsx(n.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(n.table,{children:[e.jsx(n.thead,{children:e.jsxs(n.tr,{children:[e.jsx(n.th,{children:"Error"}),e.jsx(n.th,{children:"Cause"})]})}),e.jsxs(n.tbody,{children:[e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Insufficient balance"}),e.jsx(n.td,{children:"Amount + fee > wallet balance. Token withdrawals also need some native coin for the network fee."})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Invalid address"}),e.jsx(n.td,{children:"Wrong format for the selected chain."})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Network congestion"}),e.jsx(n.td,{children:"Solana priority-fee landing issues — retry after a minute."})]})]})]}),`
`,e.jsxs(n.h2,{id:"what-to-do-next",children:["What to do next",e.jsx(n.a,{"aria-hidden":"true",tabIndex:"-1",href:"#what-to-do-next",children:e.jsx(n.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:["Deposit more funds → ",e.jsx(n.a,{href:"/funding/deposits",children:"Deposits"})]}),`
`,e.jsxs(n.li,{children:["Swap before withdrawing → ",e.jsx(n.a,{href:"/funding/convert",children:"Convert"})]}),`
`,e.jsxs(n.li,{children:["Export your private key → ",e.jsx(n.a,{href:"/funding/wallet-import-export",children:"Wallet import & export"})]}),`
`]})]})}function s(t={}){const{wrapper:n}={...a(),...t.components};return n?e.jsx(n,{...t,children:e.jsx(i,{...t})}):i(t)}export{s as default,d as frontmatter};
