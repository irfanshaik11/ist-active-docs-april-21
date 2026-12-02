import{u as s,j as e}from"./index-R9Jm-Ows.js";const a={title:"Wallet security",description:"How your Interstate wallet is protected. Keys are generated and held by Turnkey inside secure enclaves and never leave them in plaintext."};function r(n){const t={a:"a",aside:"aside",div:"div",h1:"h1",h2:"h2",header:"header",li:"li",p:"p",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...s(),...n.components};return e.jsxs(e.Fragment,{children:[e.jsx(t.header,{children:e.jsxs(t.h1,{id:"wallet-security",children:["Wallet security",e.jsx(t.a,{"aria-hidden":"true",tabIndex:"-1",href:"#wallet-security",children:e.jsx(t.div,{"data-autolink-icon":!0})})]})}),`
`,e.jsx(t.p,{children:"Every Interstate account gets its own wallet the first time you sign in: one Solana address and one EVM address (used on Ethereum, Base, BNB Chain, Robinhood Chain and the other EVM chains). You never handle a seed phrase, but the keys are not held on Interstate's servers either."}),`
`,e.jsxs(t.h2,{id:"who-holds-the-keys",children:["Who holds the keys",e.jsx(t.a,{"aria-hidden":"true",tabIndex:"-1",href:"#who-holds-the-keys",children:e.jsx(t.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(t.p,{children:["Keys are generated and stored by ",e.jsx(t.strong,{children:"Turnkey"}),", a wallet-infrastructure provider. Turnkey keeps keys inside secure enclaves (hardware-isolated environments). The key is created there, used there, and never leaves in plaintext."]}),`
`,e.jsxs(t.table,{children:[e.jsx(t.thead,{children:e.jsxs(t.tr,{children:[e.jsx(t.th,{}),e.jsx(t.th,{children:"What happens"})]})}),e.jsxs(t.tbody,{children:[e.jsxs(t.tr,{children:[e.jsx(t.td,{children:e.jsx(t.strong,{children:"Key creation"})}),e.jsx(t.td,{children:"Inside the enclave. Interstate never sees the key."})]}),e.jsxs(t.tr,{children:[e.jsx(t.td,{children:e.jsx(t.strong,{children:"Key storage"})}),e.jsx(t.td,{children:"Inside the enclave, encrypted at rest."})]}),e.jsxs(t.tr,{children:[e.jsx(t.td,{children:e.jsx(t.strong,{children:"Signing a trade"})}),e.jsx(t.td,{children:"The enclave signs and returns the signed transaction. The key stays put."})]}),e.jsxs(t.tr,{children:[e.jsx(t.td,{children:e.jsx(t.strong,{children:"Export"})}),e.jsx(t.td,{children:"The key is shown only in a secure frame in your browser. Interstate's servers never see it."})]})]})]}),`
`,e.jsx(t.p,{children:"Each account's keys are isolated from every other account's."}),`
`,e.jsxs(t.h2,{id:"how-a-trade-gets-signed",children:["How a trade gets signed",e.jsx(t.a,{"aria-hidden":"true",tabIndex:"-1",href:"#how-a-trade-gets-signed",children:e.jsx(t.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(t.p,{children:["When you click ",e.jsx(t.strong,{children:"Buy"})," or ",e.jsx(t.strong,{children:"Sell"}),", the app builds the transaction and asks for it to be signed with your signed-in session. Your session can request signatures; it cannot read the key."]}),`
`,e.jsxs(t.h2,{id:"exporting-your-key",children:["Exporting your key",e.jsx(t.a,{"aria-hidden":"true",tabIndex:"-1",href:"#exporting-your-key",children:e.jsx(t.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(t.p,{children:["You can export a wallet's private key to use it in another wallet app or keep a backup. See ",e.jsx(t.a,{href:"/funding/wallet-import-export",children:"Wallet export"}),"."]}),`
`,e.jsx(t.aside,{"data-callout":"warning",children:e.jsx(t.p,{children:"Anyone with your private key controls your funds. Never paste it into a website, chat or support ticket. Interstate staff will never ask for it."})}),`
`,e.jsxs(t.h2,{id:"what-this-protects-against-and-what-it-doesnt",children:["What this protects against, and what it doesn't",e.jsx(t.a,{"aria-hidden":"true",tabIndex:"-1",href:"#what-this-protects-against-and-what-it-doesnt",children:e.jsx(t.div,{"data-autolink-icon":!0})})]}),`
`,e.jsx(t.strong,{children:"Protects against:"}),`
`,e.jsxs(t.ul,{children:[`
`,e.jsx(t.li,{children:"Key theft from a breach of Interstate's servers or database"}),`
`,e.jsx(t.li,{children:"Anyone at Interstate or Turnkey reading your key"}),`
`]}),`
`,e.jsx(t.strong,{children:"Does not protect against:"}),`
`,e.jsxs(t.ul,{children:[`
`,e.jsx(t.li,{children:"Someone getting into your sign-in method (your Google account or browser wallet). A signed-in attacker can trade from your wallet."}),`
`,e.jsx(t.li,{children:"An exported key stored somewhere insecure"}),`
`,e.jsx(t.li,{children:"Being tricked into approving a malicious transaction"}),`
`]}),`
`,e.jsx(t.p,{children:"Keep your Google account secured with 2-step verification, and keep your browser wallet locked when you're not using it."}),`
`,e.jsxs(t.h2,{id:"what-to-do-next",children:["What to do next",e.jsx(t.a,{"aria-hidden":"true",tabIndex:"-1",href:"#what-to-do-next",children:e.jsx(t.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(t.ul,{children:[`
`,e.jsx(t.li,{children:e.jsx(t.a,{href:"/funding/multi-wallet-management",children:"Manage multiple wallets"})}),`
`,e.jsx(t.li,{children:e.jsx(t.a,{href:"/funding/wallet-import-export",children:"Export a wallet"})}),`
`,e.jsxs(t.li,{children:["New here? ",e.jsx(t.a,{href:"/getting-started/signup",children:"Sign up and sign in"})]}),`
`]})]})}function d(n={}){const{wrapper:t}={...s(),...n.components};return t?e.jsx(t,{...n,children:e.jsx(r,{...n})}):r(n)}export{d as default,a as frontmatter};
