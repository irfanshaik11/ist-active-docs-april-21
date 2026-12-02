import{u as i,j as e}from"./index-R9Jm-Ows.js";const d={title:"Live feed mechanics",description:"How fast trades reach your live feed — ingest cycles, live windows, and why some events land in history only."};function s(t){const n={a:"a",code:"code",div:"div",h1:"h1",h2:"h2",h3:"h3",header:"header",li:"li",p:"p",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...i(),...t.components};return e.jsxs(e.Fragment,{children:[e.jsx(n.header,{children:e.jsxs(n.h1,{id:"live-feed-mechanics",children:["Live feed mechanics",e.jsx(n.a,{"aria-hidden":"true",tabIndex:"-1",href:"#live-feed-mechanics",children:e.jsx(n.div,{"data-autolink-icon":!0})})]})}),`
`,e.jsx(n.p,{children:"The Wallet Tracker live feed is pushed over WebSocket. This page describes exactly when an event reaches you live, and when it quietly goes to history instead."}),`
`,e.jsxs(n.h2,{id:"solana",children:["Solana",e.jsx(n.a,{"aria-hidden":"true",tabIndex:"-1",href:"#solana",children:e.jsx(n.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(n.table,{children:[e.jsx(n.thead,{children:e.jsxs(n.tr,{children:[e.jsx(n.th,{children:"Stage"}),e.jsx(n.th,{children:"Timing"})]})}),e.jsxs(n.tbody,{children:[e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Ingestor poll cycle per watched wallet"}),e.jsx(n.td,{children:"~10 seconds"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Reconciliation of newly added wallets"}),e.jsx(n.td,{children:"~30 seconds"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Live window (event age at ingest)"}),e.jsx(n.td,{children:"30 seconds"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Push to subscribed WebSocket clients"}),e.jsx(n.td,{children:"Immediate after ingest"})]})]})]}),`
`,e.jsxs(n.p,{children:["Every ~10 seconds, the ingestor checks each watched Solana wallet for new transactions. When it finds a new swap, it parses the event and — if the event is within the ",e.jsx(n.strong,{children:"live window"})," — forwards it to every connected trader subscribed to that wallet."]}),`
`,e.jsxs(n.h3,{id:"the-30-second-live-window",children:["The 30-second live window",e.jsx(n.a,{"aria-hidden":"true",tabIndex:"-1",href:"#the-30-second-live-window",children:e.jsx(n.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(n.p,{children:["An event is only pushed live if it occurred ",e.jsx(n.strong,{children:"within the last 30 seconds at the moment of ingestion"}),". Older events are still parsed and stored, but they don't fire a live push."]}),`
`,e.jsx(n.p,{children:"Why it matters:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:["A swap that happened 45 seconds before the ingestor picked it up ",e.jsx(n.strong,{children:"won't toast"})," in your feed."]}),`
`,e.jsxs(n.li,{children:["It will appear when you query ",e.jsx(n.a,{href:"/monitors/historical-trades",children:"Historical trades"}),"."]}),`
`,e.jsx(n.li,{children:"Under normal conditions, the 10-second poll cycle keeps events well inside the 30-second window."}),`
`,e.jsx(n.li,{children:"Under RPC latency spikes or batching, some events can slip past. They aren't lost — they just don't fire live."}),`
`]}),`
`,e.jsxs(n.h3,{id:"balance-refresh",children:["Balance refresh",e.jsx(n.a,{"aria-hidden":"true",tabIndex:"-1",href:"#balance-refresh",children:e.jsx(n.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(n.p,{children:["Balance snapshots refresh every ",e.jsx(n.strong,{children:"5 minutes"}),". A balance update event streams to you right after each refresh, subject to the wallet's mute toggle."]}),`
`,e.jsxs(n.h2,{id:"subscription-model",children:["Subscription model",e.jsx(n.a,{"aria-hidden":"true",tabIndex:"-1",href:"#subscription-model",children:e.jsx(n.div,{"data-autolink-icon":!0})})]}),`
`,e.jsx(n.p,{children:"Opening the Wallet Tracker tab subscribes you to your watched wallets over WebSocket. Events flow in as they are detected."}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Navigating away"})," keeps the connection warm — you don't re-subscribe on every page."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Closing the tab"})," drops the subscription. When you come back, the connection is re-established."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Keepalive pings"})," fire every 30 seconds. If your client stops responding, the connection is closed and you'll need to reopen Wallet Tracker to resume live data."]}),`
`]}),`
`,e.jsxs(n.h2,{id:"event-ordering",children:["Event ordering",e.jsx(n.a,{"aria-hidden":"true",tabIndex:"-1",href:"#event-ordering",children:e.jsx(n.div,{"data-autolink-icon":!0})})]}),`
`,e.jsx(n.p,{children:"Events within the feed are ordered by on-chain timestamp, descending. If two events from different wallets arrive in the same poll tick, both are pushed; the UI sorts them by timestamp as they appear."}),`
`,e.jsxs(n.h2,{id:"what-counts-as-an-event",children:["What counts as an event",e.jsx(n.a,{"aria-hidden":"true",tabIndex:"-1",href:"#what-counts-as-an-event",children:e.jsx(n.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(n.table,{children:[e.jsx(n.thead,{children:e.jsxs(n.tr,{children:[e.jsx(n.th,{children:"Event type"}),e.jsx(n.th,{children:"Trigger"})]})}),e.jsxs(n.tbody,{children:[e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"Trade"})}),e.jsx(n.td,{children:"A swap detected in a watched wallet — buy or sell"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"Balance"})}),e.jsx(n.td,{children:"A periodic refresh detected a change in token holdings"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.strong,{children:"Subscription"})}),e.jsx(n.td,{children:"Confirmation that a wallet subscription succeeded"})]})]})]}),`
`,e.jsx(n.p,{children:"Transfers that are not swaps (plain SOL sends, token sends with no DEX involved) are not surfaced as trade events — Wallet Tracker is focused on trading activity."}),`
`,e.jsxs(n.h2,{id:"mute-behavior",children:["Mute behavior",e.jsx(n.a,{"aria-hidden":"true",tabIndex:"-1",href:"#mute-behavior",children:e.jsx(n.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(n.p,{children:["Muted wallets are processed identically at the ingestor level. Their events are stored in your history, but ",e.jsx(n.strong,{children:"no live push"})," is sent for them. Unmute and the next event lands live again — previous events from the mute window stay in history only; they don't replay."]}),`
`,e.jsxs(n.h2,{id:"troubleshooting",children:["Troubleshooting",e.jsx(n.a,{"aria-hidden":"true",tabIndex:"-1",href:"#troubleshooting",children:e.jsx(n.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"I see an event in history that I never saw live."}),`
It probably arrived at the ingestor more than 30 seconds after the on-chain timestamp. Expected — history is the source of truth, the live feed is best-effort.`]}),`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"The feed went silent."}),`
Check the chain selector (the watch list is per chain). Check that at least one wallet is not muted. If both are fine, close and reopen the `,e.jsx(n.code,{children:"/trackers"})," tab to re-establish the WebSocket."]}),`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"Events arrive a few seconds late."}),`
Normal. Solana polling adds up to ~10 seconds on top of on-chain confirmation.`]}),`
`,e.jsxs(n.h2,{id:"what-to-read-next",children:["What to read next",e.jsx(n.a,{"aria-hidden":"true",tabIndex:"-1",href:"#what-to-read-next",children:e.jsx(n.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.a,{href:"/monitors/historical-trades",children:"Historical trades"})," — the 90-day store"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.a,{href:"/monitors/wallet-tracker-overview",children:"Wallet Tracker overview"})," — what's in each event"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.a,{href:"/monitors/adding-wallets",children:"Adding wallets"})," — limits and bulk import"]}),`
`]})]})}function a(t={}){const{wrapper:n}={...i(),...t.components};return n?e.jsx(n,{...t,children:e.jsx(s,{...t})}):s(t)}export{a as default,d as frontmatter};
