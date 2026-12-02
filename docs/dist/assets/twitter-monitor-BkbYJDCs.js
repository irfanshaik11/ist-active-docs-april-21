import{u as s,j as e}from"./index-R9Jm-Ows.js";const d={title:"Twitter / X Monitor",description:"Follow approved alpha accounts from inside Interstate. Allowlist-gated to ~1,500 handles. Last 15 days of tweets."};function r(n){const t={a:"a",code:"code",div:"div",h1:"h1",h2:"h2",header:"header",li:"li",ol:"ol",p:"p",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...s(),...n.components};return e.jsxs(e.Fragment,{children:[e.jsx(t.header,{children:e.jsxs(t.h1,{id:"twitter--x-monitor",children:["Twitter / X Monitor",e.jsx(t.a,{"aria-hidden":"true",tabIndex:"-1",href:"#twitter--x-monitor",children:e.jsx(t.div,{"data-autolink-icon":!0})})]})}),`
`,e.jsx(t.p,{children:"Twitter / X Monitor lets you build a personal feed of tweets from approved crypto accounts without leaving Interstate."}),`
`,e.jsxs(t.p,{children:["Open it at ",e.jsx(t.a,{href:"https://interstate.trade/trackers",children:"interstate.trade/trackers"})," in the ",e.jsx(t.strong,{children:"Social"})," panel — pick ",e.jsx(t.strong,{children:"X"}),". Its views are ",e.jsx(t.strong,{children:"Tracked Accounts"}),", ",e.jsx(t.strong,{children:"X Feed"})," and ",e.jsx(t.strong,{children:"Add X Accounts"}),"."]}),`
`,e.jsxs(t.p,{children:[`::: warning Allowlist-gated
Only handles on Interstate's approved list (approximately `,e.jsx(t.strong,{children:"1,500 accounts"}),`) can be tracked. You cannot follow an arbitrary Twitter handle. If the handle you want isn't on the list, the add action will fail — there is no opt-in or request flow inside the app today.
:::`]}),`
`,e.jsxs(t.h2,{id:"what-you-see",children:["What you see",e.jsx(t.a,{"aria-hidden":"true",tabIndex:"-1",href:"#what-you-see",children:e.jsx(t.div,{"data-autolink-icon":!0})})]}),`
`,e.jsx(t.p,{children:"For each tracked handle:"}),`
`,e.jsxs(t.table,{children:[e.jsx(t.thead,{children:e.jsxs(t.tr,{children:[e.jsx(t.th,{children:"Field"}),e.jsx(t.th,{children:"What it is"})]})}),e.jsxs(t.tbody,{children:[e.jsxs(t.tr,{children:[e.jsx(t.td,{children:e.jsx(t.strong,{children:"Profile"})}),e.jsx(t.td,{children:"Avatar, display name, handle, bio"})]}),e.jsxs(t.tr,{children:[e.jsx(t.td,{children:e.jsx(t.strong,{children:"Followers"})}),e.jsx(t.td,{children:"Current follower count"})]}),e.jsxs(t.tr,{children:[e.jsx(t.td,{children:e.jsx(t.strong,{children:"Recent tweets"})}),e.jsx(t.td,{children:"Posts from the last 15 days only"})]})]})]}),`
`,e.jsx(t.p,{children:"Older tweets are not returned — the 15-day window is a hard cap."}),`
`,e.jsxs(t.h2,{id:"add-a-handle",children:["Add a handle",e.jsx(t.a,{"aria-hidden":"true",tabIndex:"-1",href:"#add-a-handle",children:e.jsx(t.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(t.ol,{children:[`
`,e.jsxs(t.li,{children:["Click ",e.jsx(t.strong,{children:"Add Twitter Handle"}),"."]}),`
`,e.jsxs(t.li,{children:["Type the handle (without the ",e.jsx(t.code,{children:"@"}),")."]}),`
`,e.jsx(t.li,{children:"Confirm."}),`
`]}),`
`,e.jsx(t.p,{children:"If the handle is on the approved list, it's added to your tracker. If not, you'll see an error and the handle is not added."}),`
`,e.jsxs(t.h2,{id:"remove-a-handle",children:["Remove a handle",e.jsx(t.a,{"aria-hidden":"true",tabIndex:"-1",href:"#remove-a-handle",children:e.jsx(t.div,{"data-autolink-icon":!0})})]}),`
`,e.jsx(t.p,{children:"Click the remove button on the handle's row. It unsubscribes you from that handle's feed."}),`
`,e.jsxs(t.h2,{id:"multi-account-feed",children:["Multi-account feed",e.jsx(t.a,{"aria-hidden":"true",tabIndex:"-1",href:"#multi-account-feed",children:e.jsx(t.div,{"data-autolink-icon":!0})})]}),`
`,e.jsx(t.p,{children:"The Twitter tab aggregates tweets from all your tracked handles into one timeline, sorted newest-first. The aggregated feed:"}),`
`,e.jsxs(t.ul,{children:[`
`,e.jsxs(t.li,{children:["Accepts up to ",e.jsx(t.strong,{children:"50 handles"})," per request"]}),`
`,e.jsxs(t.li,{children:["Returns up to a configurable ",e.jsx(t.strong,{children:"tweet count"})," (default 20)"]}),`
`,e.jsxs(t.li,{children:["Only includes tweets from the last ",e.jsx(t.strong,{children:"15 days"})]}),`
`]}),`
`,e.jsx(t.p,{children:"If you track more than 50 handles, the feed pulls from a subset per request. Narrow your tracked list if you want full coverage in a single pull."}),`
`,e.jsxs(t.h2,{id:"update-cadence",children:["Update cadence",e.jsx(t.a,{"aria-hidden":"true",tabIndex:"-1",href:"#update-cadence",children:e.jsx(t.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(t.p,{children:["Twitter / X Monitor is ",e.jsx(t.strong,{children:"on-demand"})," — there is no background polling loop. Every time you open the tab or refresh the feed, tweets are fetched fresh from the X API."]}),`
`,e.jsx(t.p,{children:"No push notifications. No WebSocket stream. Opening the tab is the trigger."}),`
`,e.jsxs(t.h2,{id:"what-it-doesnt-do",children:["What it doesn't do",e.jsx(t.a,{"aria-hidden":"true",tabIndex:"-1",href:"#what-it-doesnt-do",children:e.jsx(t.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(t.ul,{children:[`
`,e.jsxs(t.li,{children:[e.jsx(t.strong,{children:"No alerts."})," Nothing fires when a tracked account tweets. You have to open the tab."]}),`
`,e.jsxs(t.li,{children:[e.jsx(t.strong,{children:"No full history."})," Anything older than 15 days is unavailable."]}),`
`,e.jsxs(t.li,{children:[e.jsx(t.strong,{children:"No private accounts."})," Only public X profiles work."]}),`
`,e.jsxs(t.li,{children:[e.jsx(t.strong,{children:"No DMs, no replies, no quote reconstruction."})," The monitor shows the tracked handle's posts as returned by the X API; it doesn't stitch together reply threads."]}),`
`,e.jsxs(t.li,{children:[e.jsx(t.strong,{children:"No posting."})," Twitter / X Monitor is read-only. You can't tweet from inside Interstate."]}),`
`]}),`
`,e.jsxs(t.h2,{id:"why-the-allowlist",children:["Why the allowlist",e.jsx(t.a,{"aria-hidden":"true",tabIndex:"-1",href:"#why-the-allowlist",children:e.jsx(t.div,{"data-autolink-icon":!0})})]}),`
`,e.jsx(t.p,{children:"X API access is rate-limited and the per-handle cost is non-trivial. The allowlist caps spend and ensures the handles surfaced are relevant to the memecoin and broader crypto context Interstate serves. Expect the list to grow over time."}),`
`,e.jsxs(t.h2,{id:"using-the-monitor-alongside-trading",children:["Using the monitor alongside trading",e.jsx(t.a,{"aria-hidden":"true",tabIndex:"-1",href:"#using-the-monitor-alongside-trading",children:e.jsx(t.div,{"data-autolink-icon":!0})})]}),`
`,e.jsx(t.p,{children:"A common pattern:"}),`
`,e.jsxs(t.ol,{children:[`
`,e.jsx(t.li,{children:"Scan the aggregated feed for mentions of new tokens or contract addresses"}),`
`,e.jsx(t.li,{children:"Copy a contract address"}),`
`,e.jsx(t.li,{children:"Paste it into Interstate's search or open it directly on a trade page"}),`
`,e.jsxs(t.li,{children:["Review ",e.jsx(t.a,{href:"/discovery/token-analytics",children:"Token analytics"})," before buying"]}),`
`]}),`
`,e.jsxs(t.p,{children:["Twitter / X Monitor is a discovery tool. It doesn't auto-create trades or watch wallets — pair it with ",e.jsx(t.a,{href:"/discovery/pulse",children:"Pulse"})," and ",e.jsx(t.a,{href:"/monitors/wallet-tracker-overview",children:"Wallet Tracker"})," for end-to-end flow."]}),`
`,e.jsxs(t.h2,{id:"troubleshooting",children:["Troubleshooting",e.jsx(t.a,{"aria-hidden":"true",tabIndex:"-1",href:"#troubleshooting",children:e.jsx(t.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(t.p,{children:[e.jsx(t.strong,{children:'"Handle not approved" error.'}),`
The handle isn't on the allowlist. Nothing to do from the client side.`]}),`
`,e.jsxs(t.p,{children:[e.jsx(t.strong,{children:"Handle exists but no tweets."}),`
The account hasn't tweeted in the last 15 days, or its recent activity is protected. Try another handle.`]}),`
`,e.jsxs(t.p,{children:[e.jsx(t.strong,{children:"Feed is empty despite tracked handles."}),`
No tracked handle has tweeted in the 15-day window. Or the X API call is rate-limited — refresh after a minute.`]}),`
`,e.jsxs(t.p,{children:[e.jsx(t.strong,{children:"Tweet from yesterday doesn't appear."}),`
Rare — the X API sometimes delays indexing. Refreshing the tab refetches live.`]}),`
`,e.jsxs(t.h2,{id:"what-to-read-next",children:["What to read next",e.jsx(t.a,{"aria-hidden":"true",tabIndex:"-1",href:"#what-to-read-next",children:e.jsx(t.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(t.ul,{children:[`
`,e.jsxs(t.li,{children:[e.jsx(t.a,{href:"/monitors/telegram-monitor",children:"Telegram Monitor"})," — the other social feed"]}),`
`,e.jsxs(t.li,{children:[e.jsx(t.a,{href:"/monitors/wallet-tracker-overview",children:"Wallet Tracker overview"})," — on-chain smart-money tracking"]}),`
`,e.jsxs(t.li,{children:[e.jsx(t.a,{href:"/discovery/pulse",children:"Pulse"})," — live launchpad feed"]}),`
`,e.jsxs(t.li,{children:[e.jsx(t.a,{href:"/getting-started/first-trade",children:"Your first trade"})," — taking action on a signal"]}),`
`]})]})}function a(n={}){const{wrapper:t}={...s(),...n.components};return t?e.jsx(t,{...n,children:e.jsx(r,{...n})}):r(n)}export{a as default,d as frontmatter};
