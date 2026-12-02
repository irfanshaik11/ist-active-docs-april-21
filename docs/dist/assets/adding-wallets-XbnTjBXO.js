import{u as i,j as e}from"./index-R9Jm-Ows.js";const r={title:"Adding wallets",description:"How to add, label, bulk-import, and remove wallets from your watch list. 500 wallets per chain."};function s(n){const t={a:"a",code:"code",div:"div",h1:"h1",h2:"h2",header:"header",li:"li",ol:"ol",p:"p",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...i(),...n.components};return e.jsxs(e.Fragment,{children:[e.jsx(t.header,{children:e.jsxs(t.h1,{id:"adding-wallets",children:["Adding wallets",e.jsx(t.a,{"aria-hidden":"true",tabIndex:"-1",href:"#adding-wallets",children:e.jsx(t.div,{"data-autolink-icon":!0})})]})}),`
`,e.jsxs(t.p,{children:["You add wallets from the ",e.jsx(t.code,{children:"/trackers"})," page under the ",e.jsx(t.strong,{children:"Wallets"})," tab. Changes apply instantly — the ingestor picks up newly added wallets within ~30 seconds."]}),`
`,e.jsxs(t.h2,{id:"single-add",children:["Single add",e.jsx(t.a,{"aria-hidden":"true",tabIndex:"-1",href:"#single-add",children:e.jsx(t.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(t.ol,{children:[`
`,e.jsxs(t.li,{children:["Click ",e.jsx(t.strong,{children:"Add Wallet"}),"."]}),`
`,e.jsx(t.li,{children:"Paste the address."}),`
`,e.jsxs(t.li,{children:["(Optional) Set a ",e.jsx(t.strong,{children:"name"})," and an ",e.jsx(t.strong,{children:"emoji"}),"."]}),`
`,e.jsx(t.li,{children:"Choose the chain — Solana, Ethereum, Base, BNB Chain or Robinhood Chain (the header chain switcher)."}),`
`,e.jsx(t.li,{children:"Save."}),`
`]}),`
`,e.jsx(t.p,{children:"Interstate backfills roughly the last 10 transactions for the wallet so you have immediate history to scan."}),`
`,e.jsxs(t.h2,{id:"bulk-import",children:["Bulk import",e.jsx(t.a,{"aria-hidden":"true",tabIndex:"-1",href:"#bulk-import",children:e.jsx(t.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(t.p,{children:["Bulk import accepts up to ",e.jsx(t.strong,{children:"500 addresses in a single call"}),". Useful when migrating a watch list from another tool or loading the default smart-money set in one go."]}),`
`,e.jsxs(t.h2,{id:"limits",children:["Limits",e.jsx(t.a,{"aria-hidden":"true",tabIndex:"-1",href:"#limits",children:e.jsx(t.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(t.table,{children:[e.jsx(t.thead,{children:e.jsxs(t.tr,{children:[e.jsx(t.th,{children:"Limit"}),e.jsx(t.th,{children:"Value"})]})}),e.jsxs(t.tbody,{children:[e.jsxs(t.tr,{children:[e.jsx(t.td,{children:"Max wallets per user, per chain"}),e.jsx(t.td,{children:"500"})]}),e.jsxs(t.tr,{children:[e.jsx(t.td,{children:"Max addresses per bulk import"}),e.jsx(t.td,{children:"500"})]})]})]}),`
`,e.jsxs(t.p,{children:["Duplicate addresses ",e.jsx(t.strong,{children:"on the same chain"})," are rejected with a clear error. The same address on two different chains is allowed (they resolve to different wallets)."]}),`
`,e.jsxs(t.h2,{id:"labels",children:["Labels",e.jsx(t.a,{"aria-hidden":"true",tabIndex:"-1",href:"#labels",children:e.jsx(t.div,{"data-autolink-icon":!0})})]}),`
`,e.jsx(t.p,{children:"Every wallet supports:"}),`
`,e.jsxs(t.ul,{children:[`
`,e.jsxs(t.li,{children:[e.jsx(t.strong,{children:"Name"})," — free text. Used to identify the wallet in the feed."]}),`
`,e.jsxs(t.li,{children:[e.jsx(t.strong,{children:"Emoji"})," — a single emoji shown next to the name."]}),`
`]}),`
`,e.jsx(t.p,{children:"Labels are personal. They are not visible to anyone else and do not travel with the wallet address."}),`
`,e.jsx(t.p,{children:"Edit a label at any time from the wallet's row in the tracker."}),`
`,e.jsxs(t.h2,{id:"default-wallets",children:["Default wallets",e.jsx(t.a,{"aria-hidden":"true",tabIndex:"-1",href:"#default-wallets",children:e.jsx(t.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(t.p,{children:["Interstate ships a curated list of known smart-money wallets. Click ",e.jsx(t.strong,{children:"Load default wallets"})," on the Wallet Tracker tab to add them in one operation. Defaults count against your 500-per-chain cap. Remove any you don't want."]}),`
`,e.jsx(t.p,{children:"Reloading defaults is idempotent — existing duplicates are skipped, not re-added."}),`
`,e.jsxs(t.h2,{id:"notification-toggle",children:["Notification toggle",e.jsx(t.a,{"aria-hidden":"true",tabIndex:"-1",href:"#notification-toggle",children:e.jsx(t.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(t.p,{children:["Every wallet has a ",e.jsx(t.strong,{children:"mute"})," switch. Muted wallets still record events to your history and appear in the feed when you open it, but they don't push live updates."]}),`
`,e.jsx(t.p,{children:"Mute is per-wallet, per-user. It doesn't delete the wallet and doesn't stop the backend from processing its events — those still go to the database so your history stays complete."}),`
`,e.jsxs(t.h2,{id:"remove",children:["Remove",e.jsx(t.a,{"aria-hidden":"true",tabIndex:"-1",href:"#remove",children:e.jsx(t.div,{"data-autolink-icon":!0})})]}),`
`,e.jsx(t.p,{children:"Click the remove button on a wallet row. Removal is immediate. The wallet stops being polled, and its history is no longer queried for your account."}),`
`,e.jsxs(t.p,{children:[`::: info History stays accessible
Removing a wallet stops new events from being associated with your watch list. Prior events recorded while the wallet was watched remain in the event store and can still be queried via `,e.jsx(t.a,{href:"/monitors/historical-trades",children:"Historical trades"}),` for as long as they fall in the 90-day window.
:::`]}),`
`,e.jsxs(t.h2,{id:"address-formats",children:["Address formats",e.jsx(t.a,{"aria-hidden":"true",tabIndex:"-1",href:"#address-formats",children:e.jsx(t.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(t.table,{children:[e.jsx(t.thead,{children:e.jsxs(t.tr,{children:[e.jsx(t.th,{children:"Chain"}),e.jsx(t.th,{children:"Expected format"})]})}),e.jsxs(t.tbody,{children:[e.jsxs(t.tr,{children:[e.jsx(t.td,{children:e.jsx(t.strong,{children:"Solana"})}),e.jsx(t.td,{children:"Base58 pubkey (32–44 characters). The trade page will reject malformed addresses."})]}),e.jsxs(t.tr,{children:[e.jsx(t.td,{children:e.jsx(t.strong,{children:"EVM chains"})}),e.jsxs(t.td,{children:[e.jsx(t.code,{children:"0x…"})," address (42 characters)."]})]})]})]}),`
`,e.jsx(t.p,{children:"Addresses are stored case-sensitively on Solana and case-insensitively on EVM chains (per EVM convention)."}),`
`,e.jsxs(t.h2,{id:"troubleshooting",children:["Troubleshooting",e.jsx(t.a,{"aria-hidden":"true",tabIndex:"-1",href:"#troubleshooting",children:e.jsx(t.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(t.p,{children:[e.jsx(t.strong,{children:'"Wallet already tracked" error.'}),`
The address is already in your watch list for that chain. Duplicates are rejected.`]}),`
`,e.jsxs(t.p,{children:[e.jsx(t.strong,{children:'"Wallet limit reached" error.'}),`
You are at the 500-per-chain cap. Remove some wallets before adding more.`]}),`
`,e.jsxs(t.p,{children:[e.jsx(t.strong,{children:"New wallet shows no activity."}),`
Give it ~30 seconds for the ingestor to pick it up, then check history — the backfill typically fills in within a minute.`]}),`
`,e.jsxs(t.p,{children:[e.jsx(t.strong,{children:"Solana address entered on an EVM chain (or vice versa)."}),`
Switch chains. The watch list is per-chain.`]}),`
`,e.jsxs(t.h2,{id:"what-to-read-next",children:["What to read next",e.jsx(t.a,{"aria-hidden":"true",tabIndex:"-1",href:"#what-to-read-next",children:e.jsx(t.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(t.ul,{children:[`
`,e.jsxs(t.li,{children:[e.jsx(t.a,{href:"/monitors/live-feed-mechanics",children:"Live feed mechanics"})," — how quickly events arrive"]}),`
`,e.jsxs(t.li,{children:[e.jsx(t.a,{href:"/monitors/historical-trades",children:"Historical trades"})," — query back 90 days"]}),`
`,e.jsxs(t.li,{children:[e.jsx(t.a,{href:"/monitors/wallet-tracker-overview",children:"Wallet Tracker overview"})," — what the feed shows"]}),`
`]})]})}function d(n={}){const{wrapper:t}={...i(),...n.components};return t?e.jsx(t,{...n,children:e.jsx(s,{...n})}):s(n)}export{d as default,r as frontmatter};
