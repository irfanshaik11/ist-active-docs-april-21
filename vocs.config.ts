import { defineConfig } from 'vocs'

export default defineConfig({
  // Served at blinktrade.ai/docs: the app proxies /docs/* to this build.
  basePath: '/docs',
  title: 'Blink',
  titleTemplate: '%s | Blink',
  iconUrl: '/favicon.png',
  topNav: [
    { text: 'Docs', link: '/getting-started/what-is-blink' },
    { text: 'Launch App', link: 'https://blinktrade.ai' },
  ],
  sidebar: [
    {
      text: 'Getting Started',
      items: [
        { text: 'What is Blink', link: '/getting-started/what-is-blink' },
        { text: 'Sign up and sign in', link: '/getting-started/signup' },
        { text: 'Your first trade', link: '/getting-started/first-trade' },
      ],
    },
    {
      text: 'Wallets & Portfolio',
      items: [
        { text: 'Portfolio', link: '/account/portfolio' },
        { text: 'Managing wallets', link: '/funding/multi-wallet-management' },
        { text: 'Wallet export', link: '/funding/wallet-import-export' },
        { text: 'Wallet security', link: '/account/turnkey-wallet-security' },
        { text: 'Deposits', link: '/funding/deposits' },
        { text: 'Withdrawals', link: '/funding/withdrawals' },
        { text: 'Buy with card (onramp)', link: '/funding/onramp' },
        { text: 'Convert', link: '/funding/convert' },
        { text: 'Multi-wallet trading', link: '/funding/multi-wallet-trading' },
      ],
    },
    {
      text: 'Finding Tokens',
      items: [
        { text: 'Token search', link: '/discovery/token-search' },
        { text: 'Markers (what the badges mean)', link: '/discovery/markers' },
        { text: 'Trenches (Pulse)', link: '/discovery/pulse' },
        { text: 'Trenches lifecycle', link: '/discovery/pulse-lifecycle' },
        { text: 'Trending (Discover)', link: '/discovery/discover-tabs' },
        { text: 'Trending score', link: '/discovery/trending' },
        { text: 'Token analytics', link: '/discovery/token-analytics' },
        { text: 'Bundle checker', link: '/discovery/bundle-checker' },
        { text: 'Duplicate image detection', link: '/discovery/duplicate-image-detection' },
        { text: 'Top traders & holders', link: '/discovery/top-traders-holders' },
        { text: 'Charts', link: '/discovery/ohlc-charts' },
        { text: 'Watchlist', link: '/discovery/watchlist' },
      ],
    },
    {
      text: 'Trading',
      items: [
        { text: 'Overview', link: '/trading/solana-spot/overview' },
        { text: 'Market orders', link: '/trading/solana-spot/market-orders' },
        { text: 'Limit orders', link: '/trading/solana-spot/limit-orders' },
        { text: 'Quick-buy presets', link: '/trading/solana-spot/quick-buy-presets' },
        { text: 'Slippage & priority fees', link: '/trading/solana-spot/slippage-priority-fees' },
        { text: 'Migration buy / sell', link: '/trading/solana-spot/migration-buy-sell' },
        { text: 'Pool discovery', link: '/trading/solana-spot/pool-discovery' },
        { text: 'Order execution', link: '/trading/order-execution' },
        { text: 'MEV protection', link: '/trading/mev-protection' },
      ],
    },
    {
      text: 'Trackers',
      items: [
        { text: 'Wallet tracker overview', link: '/monitors/wallet-tracker-overview' },
        { text: 'Adding wallets', link: '/monitors/adding-wallets' },
        { text: 'Live feed mechanics', link: '/monitors/live-feed-mechanics' },
        { text: 'Historical trades', link: '/monitors/historical-trades' },
        { text: 'Twitter / X tracker', link: '/monitors/twitter-monitor' },
        { text: 'Telegram tracker', link: '/monitors/telegram-monitor' },
      ],
    },
    {
      text: 'Telegram Bot',
      items: [
        { text: 'Overview', link: '/telegram-bot/overview' },
        { text: 'Setup', link: '/telegram-bot/setup' },
        { text: 'Buy (paste a CA)', link: '/telegram-bot/quick-buy-paste-ca' },
        { text: 'Sell', link: '/telegram-bot/sell-by-percentage' },
        { text: 'Orders (limit, TP/SL)', link: '/telegram-bot/limit-orders-bot' },
        { text: 'Your Bags & Trenches', link: '/telegram-bot/portfolio-assets' },
        { text: 'Wallet', link: '/telegram-bot/wallet-bot' },
        { text: 'Settings', link: '/telegram-bot/settings' },
        { text: 'Token cards', link: '/telegram-bot/token-cards' },
        { text: 'Groups & channels', link: '/telegram-bot/groups' },
        { text: 'Commands', link: '/telegram-bot/commands' },
        { text: 'Error messages', link: '/telegram-bot/error-messages' },
      ],
    },
    {
      text: 'Airdrop Genesis & Rewards',
      items: [
        { text: 'Airdrop Genesis overview', link: '/arena/overview' },
        { text: 'Credits, Ranks & Rewards', link: '/credits' },
        { text: 'Referrals', link: '/arena/referrals' },
        { text: 'Ranks & Cashback reference', link: '/arena/airdrop-genesis' },
      ],
    },
    {
      text: 'Help & Legal',
      items: [
        { text: 'FAQs', link: '/faqs' },
        { text: 'Fees', link: '/fees' },
        { text: 'Support', link: '/support' },
        { text: 'Terms of Service', link: '/terms-of-service' },
        { text: 'Privacy Policy', link: '/privacy-policy' },
      ],
    },
  ],
})
