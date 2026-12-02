import{u as i,j as e}from"./index-R9Jm-Ows.js";const d={title:"Buy with fiat (Onramp)",description:"Buy SOL and other crypto with a card or bank via Onramper. Embedded in the deposit modal with your Solana wallet pre-filled."};function t(r){const n={a:"a",code:"code",div:"div",h1:"h1",h2:"h2",header:"header",li:"li",ol:"ol",p:"p",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...i(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(n.header,{children:e.jsxs(n.h1,{id:"buy-with-fiat",children:["Buy with fiat",e.jsx(n.a,{"aria-hidden":"true",tabIndex:"-1",href:"#buy-with-fiat",children:e.jsx(n.div,{"data-autolink-icon":!0})})]})}),`
`,e.jsx(n.p,{children:"Buy crypto with a card, bank transfer, or Apple Pay without leaving the app. Funds land in your Interstate wallet directly."}),`
`,e.jsxs(n.h2,{id:"provider",children:["Provider",e.jsx(n.a,{"aria-hidden":"true",tabIndex:"-1",href:"#provider",children:e.jsx(n.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(n.p,{children:["Interstate uses ",e.jsx(n.strong,{children:"Onramper"})," — an aggregator that routes you to the best-priced fiat-on-ramp for your region and payment method. Onramper replaced the previous MoonPay integration."]}),`
`,e.jsx(n.p,{children:"Onramper itself is not the exchange — it picks between underlying providers (including Coinbase, Transak, and others) per order."}),`
`,e.jsxs(n.h2,{id:"where-to-find-it",children:["Where to find it",e.jsx(n.a,{"aria-hidden":"true",tabIndex:"-1",href:"#where-to-find-it",children:e.jsx(n.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(n.p,{children:["Header → ",e.jsx(n.strong,{children:"Deposit"})," → ",e.jsx(n.strong,{children:"Buy"})," tab."]}),`
`,e.jsx(n.p,{children:"The tab embeds the Onramper widget in an iframe. Your primary Solana wallet address is pre-filled as the destination — you don't paste it. After paying, the provider sends crypto straight to your Interstate wallet."}),`
`,e.jsxs(n.h2,{id:"payment-methods",children:["Payment methods",e.jsx(n.a,{"aria-hidden":"true",tabIndex:"-1",href:"#payment-methods",children:e.jsx(n.div,{"data-autolink-icon":!0})})]}),`
`,e.jsx(n.p,{children:"Varies by country. Typical options:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"Credit and debit card (Visa, Mastercard)"}),`
`,e.jsx(n.li,{children:"Apple Pay / Google Pay"}),`
`,e.jsx(n.li,{children:"SEPA bank transfer (EU)"}),`
`,e.jsx(n.li,{children:"ACH / Wire (US, where supported)"}),`
`,e.jsx(n.li,{children:"Local bank rails in supported regions"}),`
`]}),`
`,e.jsx(n.p,{children:"Final availability is shown in the widget after you enter amount and country."}),`
`,e.jsxs(n.h2,{id:"coinbase-500week-no-kyc",children:["Coinbase $500/week no-KYC",e.jsx(n.a,{"aria-hidden":"true",tabIndex:"-1",href:"#coinbase-500week-no-kyc",children:e.jsx(n.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(n.p,{children:["One of the routed providers is ",e.jsx(n.strong,{children:"Coinbase Onramp"}),", which offers up to ",e.jsx(n.strong,{children:"$500/week with no KYC"})," for eligible users (US-heavy, subject to Coinbase's own checks). When Onramper routes your order through Coinbase, this applies — no document upload, no video verification."]}),`
`,e.jsx(n.p,{children:"Above the threshold, or for other providers, standard KYC (ID + selfie) is required."}),`
`,e.jsxs(n.p,{children:["The ",e.jsx(n.code,{children:"$500/week no-KYC"})," allowance is set and enforced by Coinbase, not Interstate. Interstate cannot raise it or bypass it."]}),`
`,e.jsxs(n.h2,{id:"what-you-can-buy",children:["What you can buy",e.jsx(n.a,{"aria-hidden":"true",tabIndex:"-1",href:"#what-you-can-buy",children:e.jsx(n.div,{"data-autolink-icon":!0})})]}),`
`,e.jsx(n.p,{children:"The Buy tab is Solana-side:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"SOL"})," — recommended; used for every Solana trade"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"USDC"})," (Solana) — stable, useful for pre-funding before a volatile move"]}),`
`]}),`
`,e.jsxs(n.p,{children:["After purchase, if you ended up with a different asset than you want, use the ",e.jsx(n.a,{href:"/funding/convert",children:"Convert"})," tab to swap in-app."]}),`
`,e.jsxs(n.p,{children:["EVM chains are not funded through the onramp directly. Buy SOL or USDC, then use ",e.jsx(n.strong,{children:"Bridge"})," in the header account menu, or deposit to your EVM address from an exchange. See ",e.jsx(n.a,{href:"/funding/deposits",children:"Deposits"}),"."]}),`
`,e.jsxs(n.h2,{id:"fees",children:["Fees",e.jsx(n.a,{"aria-hidden":"true",tabIndex:"-1",href:"#fees",children:e.jsx(n.div,{"data-autolink-icon":!0})})]}),`
`,e.jsx(n.p,{children:"Two fee layers:"}),`
`,e.jsxs(n.ol,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Provider fee"})," — charged by Coinbase / Transak / etc. Varies per method."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Network fee"})," — on-chain transfer fee from the provider to your wallet."]}),`
`]}),`
`,e.jsx(n.p,{children:"Both are shown in the widget before you confirm. Interstate does not add a fee on top."}),`
`,e.jsxs(n.h2,{id:"settlement-time",children:["Settlement time",e.jsx(n.a,{"aria-hidden":"true",tabIndex:"-1",href:"#settlement-time",children:e.jsx(n.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(n.table,{children:[e.jsx(n.thead,{children:e.jsxs(n.tr,{children:[e.jsx(n.th,{children:"Method"}),e.jsx(n.th,{children:"Typical"})]})}),e.jsxs(n.tbody,{children:[e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Card / Apple Pay"}),e.jsx(n.td,{children:"Minutes."})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"ACH / SEPA"}),e.jsx(n.td,{children:"1–3 business days."})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Wire"}),e.jsx(n.td,{children:"Same-day once received."})]})]})]}),`
`,e.jsx(n.p,{children:"The widget shows a status screen. You can close it and come back — funds arrive in your Interstate wallet when the provider settles."}),`
`,e.jsxs(n.h2,{id:"troubleshooting",children:["Troubleshooting",e.jsx(n.a,{"aria-hidden":"true",tabIndex:"-1",href:"#troubleshooting",children:e.jsx(n.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Card declined"})," — your bank may block crypto merchants. Call the bank to authorize, or try a different card."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Region not supported"})," — Onramper coverage is wide but not global. If your country isn't in the list, ",e.jsx(n.a,{href:"/funding/deposits",children:"deposit"})," from an exchange instead."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:'Order "pending" for hours'})," — provider-side KYC review. Check the email the provider sent."]}),`
`]}),`
`,e.jsxs(n.h2,{id:"what-to-do-next",children:["What to do next",e.jsx(n.a,{"aria-hidden":"true",tabIndex:"-1",href:"#what-to-do-next",children:e.jsx(n.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:["Make your first trade → ",e.jsx(n.a,{href:"/getting-started/first-trade",children:"Your first trade"})]}),`
`,e.jsxs(n.li,{children:["Swap the asset you bought → ",e.jsx(n.a,{href:"/funding/convert",children:"Convert"})]}),`
`,e.jsxs(n.li,{children:["Already have crypto? → ",e.jsx(n.a,{href:"/funding/deposits",children:"Deposits"})]}),`
`]})]})}function a(r={}){const{wrapper:n}={...i(),...r.components};return n?e.jsx(n,{...r,children:e.jsx(t,{...r})}):t(r)}export{a as default,d as frontmatter};
