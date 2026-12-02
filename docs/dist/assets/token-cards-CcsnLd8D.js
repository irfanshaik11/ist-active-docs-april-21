import{u as t,j as e}from"./index-R9Jm-Ows.js";const h={title:"Token cards",description:"What the token card from @tradeonInterstateBot shows, which chains it covers, and what its buttons do."};function r(n){const s={a:"a",code:"code",div:"div",h1:"h1",h2:"h2",header:"header",li:"li",p:"p",pre:"pre",span:"span",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...t(),...n.components};return e.jsxs(e.Fragment,{children:[e.jsx(s.header,{children:e.jsxs(s.h1,{id:"token-cards",children:["Token cards",e.jsx(s.a,{"aria-hidden":"true",tabIndex:"-1",href:"#token-cards",children:e.jsx(s.div,{"data-autolink-icon":!0})})]})}),`
`,e.jsxs(s.p,{children:["Send the bot a contract address or a ",e.jsx(s.code,{children:"$ticker"})," and it replies with a token card. In your private chat, a Solana address gets the ",e.jsx(s.a,{href:"/telegram-bot/quick-buy-paste-ca",children:"trade card"})," with buy and sell buttons. Everything else gets the token card on this page. In groups and channels, the bot always posts this card."]}),`
`,e.jsxs(s.h2,{id:"get-a-card",children:["Get a card",e.jsx(s.a,{"aria-hidden":"true",tabIndex:"-1",href:"#get-a-card",children:e.jsx(s.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Contract address"}),": send a Solana address or an EVM ",e.jsx(s.code,{children:"0x"})," address. The address can sit inside a link, such as a DEX page link."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Ticker"}),": send ",e.jsx(s.code,{children:"$"})," and the ticker, such as ",e.jsx(s.code,{children:"$wif"}),". Add a chain to pick one: ",e.jsx(s.code,{children:"$wif sol"}),". Chain words the bot reads: ",e.jsx(s.code,{children:"sol"}),", ",e.jsx(s.code,{children:"solana"}),", ",e.jsx(s.code,{children:"eth"}),", ",e.jsx(s.code,{children:"ethereum"}),", ",e.jsx(s.code,{children:"base"}),", ",e.jsx(s.code,{children:"bsc"}),", ",e.jsx(s.code,{children:"bnb"}),", ",e.jsx(s.code,{children:"rh"}),", ",e.jsx(s.code,{children:"robinhood"}),"."]}),`
`]}),`
`,e.jsxs(s.p,{children:["A ticker goes to the closest match across Solana, Ethereum, Base, BNB Chain and Robinhood Chain. A group can pin what a ticker means with ",e.jsx(s.code,{children:"/fix"}),". See ",e.jsx(s.a,{href:"/telegram-bot/groups",children:"Groups and channels"}),"."]}),`
`,e.jsxs(s.h2,{id:"chains",children:["Chains",e.jsx(s.a,{"aria-hidden":"true",tabIndex:"-1",href:"#chains",children:e.jsx(s.div,{"data-autolink-icon":!0})})]}),`
`,e.jsx(s.p,{children:"The card works for Solana and for the EVM chains Interstate supports, such as Ethereum, Base, BNB Chain and Robinhood Chain. For an EVM address, the bot finds the chain for you."}),`
`,e.jsx(s.p,{children:"Some lines are Solana only: the chart image, the 1-hour buys and sells, ATH, the top holders, and the 💎 button."}),`
`,e.jsxs(s.h2,{id:"what-the-card-shows",children:["What the card shows",e.jsx(s.a,{"aria-hidden":"true",tabIndex:"-1",href:"#what-the-card-shows",children:e.jsx(s.div,{"data-autolink-icon":!0})})]}),`
`,e.jsx(s.p,{children:"The first lines show the token's name and ticker, its chain and launchpad or DEX, the bonding-curve progress while it's still on the curve, and its age. A 🔥 rank means the token is on the trending list. 👁 counts how many times the token has been looked up through the bot."}),`
`,e.jsx(s.strong,{children:"📊 Stats"}),`
`,e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"USD"}),": price, and the 24h change"]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"MC"}),": market cap"]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Vol"}),": 24h volume"]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"LP"}),": liquidity"]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Sup"}),": supply (EVM)"]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"1H"}),": 1-hour price change, buys (🅑) and sells (Ⓢ), and volume"]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"ATH"}),": all-time-high market cap, how far below it the token is, and how long ago it was"]}),`
`]}),`
`,e.jsx(s.strong,{children:"🔒 Security"}),`
`,e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Fresh"}),": share of holders that are fresh wallets"]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Top 10"}),": share held by the top 10 holders, and the holder count"]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Dev"}),", ",e.jsx(s.strong,{children:"Snipers"}),", ",e.jsx(s.strong,{children:"Insiders"}),", ",e.jsx(s.strong,{children:"Bundles"}),": share each group holds"]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"TH"}),": the largest holders' shares"]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"Dev Sold"}),": 🟢 if the dev has sold out, 🔴 if the dev still holds"]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"DEX Paid"}),": 🟢 if the token has a paid DEX listing profile, 🔴 if not"]}),`
`]}),`
`,e.jsx(s.p,{children:"Then the token's socials, links (DS, GT, EXP, X) and its contract address."}),`
`,e.jsxs(s.p,{children:["A line is left out when Interstate doesn't have that figure, so cards for some chains show fewer lines. A token flagged as likely spam shows ",e.jsx(s.code,{children:"⚠️ Flagged as likely spam: figures hidden."})]}),`
`,e.jsx(s.p,{children:"For Solana tokens, the card can come with a chart image above it."}),`
`,e.jsxs(s.h2,{id:"the-cards-buttons",children:["The card's buttons",e.jsx(s.a,{"aria-hidden":"true",tabIndex:"-1",href:"#the-cards-buttons",children:e.jsx(s.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(s.table,{children:[e.jsx(s.thead,{children:e.jsxs(s.tr,{children:[e.jsx(s.th,{children:"Button"}),e.jsx(s.th,{children:"What it does"})]})}),e.jsxs(s.tbody,{children:[e.jsxs(s.tr,{children:[e.jsx(s.td,{children:e.jsx(s.strong,{children:"Trade on Interstate"})}),e.jsxs(s.td,{children:["Opens the token on ",e.jsx(s.a,{href:"https://interstate.trade",children:"interstate.trade"}),"."]})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:e.jsx(s.strong,{children:"🔄"})}),e.jsx(s.td,{children:"Refreshes the figures."})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:e.jsx(s.strong,{children:"💎"})}),e.jsx(s.td,{children:"Lists the top holders, with their share and a Solscan link each (Solana)."})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:e.jsx(s.strong,{children:"🔍 Scanning"})}),e.jsxs(s.td,{children:["Takes back a group call. See ",e.jsx(s.a,{href:"/telegram-bot/groups",children:"Groups and channels"}),"."]})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:e.jsx(s.strong,{children:"🗑"})}),e.jsx(s.td,{children:"Deletes the card. In a group, only the person who posted the address or an admin can."})]})]})]}),`
`,e.jsxs(s.h2,{id:"price-check",children:["Price check",e.jsx(s.a,{"aria-hidden":"true",tabIndex:"-1",href:"#price-check",children:e.jsx(s.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(s.p,{children:["Send ",e.jsx(s.code,{children:"/price"})," and a Solana address for a short reply: name, price, market cap, 24h change, and an ",e.jsx(s.strong,{children:"Open on Interstate"})," link."]}),`
`,e.jsx(e.Fragment,{children:e.jsx(s.pre,{className:"shiki shiki-themes github-light github-dark-dimmed",style:{backgroundColor:"#fff","--shiki-dark-bg":"#22272e",color:"#24292e","--shiki-dark":"#adbac7"},tabIndex:"0",children:e.jsx(s.code,{children:e.jsxs(s.span,{className:"line",children:[e.jsx(s.span,{style:{color:"#24292E","--shiki-dark":"#ADBAC7"},children:"/price <"}),e.jsx(s.span,{style:{color:"#22863A","--shiki-dark":"#8DDB8C"},children:"solana"}),e.jsx(s.span,{style:{color:"#6F42C1","--shiki-dark":"#6CB6FF"},children:" token"}),e.jsx(s.span,{style:{color:"#6F42C1","--shiki-dark":"#6CB6FF"},children:" address"}),e.jsx(s.span,{style:{color:"#24292E","--shiki-dark":"#ADBAC7"},children:">"})]})})})}),`
`,e.jsxs(s.h2,{id:"what-to-read-next",children:["What to read next",e.jsx(s.a,{"aria-hidden":"true",tabIndex:"-1",href:"#what-to-read-next",children:e.jsx(s.div,{"data-autolink-icon":!0})})]}),`
`,e.jsxs(s.ul,{children:[`
`,e.jsx(s.li,{children:e.jsx(s.a,{href:"/telegram-bot/quick-buy-paste-ca",children:"Buy from a token card"})}),`
`,e.jsx(s.li,{children:e.jsx(s.a,{href:"/telegram-bot/groups",children:"Groups and channels"})}),`
`]})]})}function a(n={}){const{wrapper:s}={...t(),...n.components};return s?e.jsx(s,{...n,children:e.jsx(r,{...n})}):r(n)}export{a as default,h as frontmatter};
