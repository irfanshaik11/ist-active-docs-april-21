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
  // Telegram bot, Perpetuals and Prediction markets pages stay in the source but are hidden from the nav for now.
  sidebar: [
    {
      text: 'Getting started',
      items: [
        { text: 'What is Blink', link: '/getting-started/what-is-blink' },
        { text: 'Supported chains', link: '/getting-started/supported-chains' },
        { text: 'Sign up and sign in', link: '/getting-started/sign-up' },
        { text: 'Your first trade', link: '/getting-started/first-trade' },
      ],
    },
    {
      text: 'Account & wallets',
      items: [
        { text: 'Your Blink wallet', link: '/account/wallet' },
        { text: 'Deposit', link: '/account/deposit' },
        { text: 'Buy crypto with a card', link: '/account/buy-with-card' },
        { text: 'Convert', link: '/account/convert' },
        { text: 'Withdraw', link: '/account/withdraw' },
        { text: 'Manage multiple wallets', link: '/account/multiple-wallets' },
        { text: 'Export your private key', link: '/account/export-key' },
        { text: 'Portfolio', link: '/account/portfolio' },
      ],
    },
    {
      text: 'Finding tokens',
      items: [
        { text: 'Trenches', link: '/finding-tokens/trenches' },
        { text: 'Trending', link: '/finding-tokens/trending' },
        { text: 'Search', link: '/finding-tokens/search' },
        { text: 'Watchlist', link: '/finding-tokens/watchlist' },
        { text: 'Charts', link: '/finding-tokens/charts' },
      ],
    },
    {
      text: 'Checking a token before you buy',
      items: [
        { text: 'Token Info', link: '/token-risk/token-info' },
        { text: 'Markers and badges', link: '/token-risk/markers' },
        { text: 'Bundles', link: '/token-risk/bundles' },
        { text: 'Copycats and reused logos', link: '/token-risk/copycats' },
        { text: 'Top traders and holders', link: '/token-risk/top-traders-holders' },
      ],
    },
    {
      text: 'Trading memecoins',
      items: [
        { text: 'How spot trading works', link: '/spot/how-it-works' },
        { text: 'Market orders', link: '/spot/market-orders' },
        { text: 'Limit orders', link: '/spot/limit-orders' },
        { text: 'Quick-buy presets', link: '/spot/presets' },
        { text: 'Slippage and priority fees', link: '/spot/slippage-priority-fees' },
        { text: 'Migrations', link: '/spot/migrations' },
        { text: 'Trade from several wallets', link: '/spot/multi-wallet' },
        { text: 'MEV protection', link: '/spot/mev-protection' },
        { text: 'Trading on Monad (beta)', link: '/spot/monad' },
      ],
    },
    {
      text: 'Trackers',
      items: [
        { text: 'Wallet tracker', link: '/trackers/wallet-tracker' },
        { text: 'Copy trade', link: '/trackers/copy-trade' },
        { text: 'X and Telegram feeds', link: '/trackers/social-feeds' },
      ],
    },
    {
      text: 'Fees & rewards',
      items: [
        { text: 'Fees', link: '/fees/fees' },
        { text: 'Cashback', link: '/fees/cashback' },
        { text: 'Referrals and link discounts', link: '/fees/referrals' },
      ],
    },
    {
      text: 'Security',
      items: [
        { text: 'Stay safe', link: '/security/stay-safe' },
      ],
    },
    {
      text: 'Help',
      items: [
        { text: 'FAQ', link: '/help/faq' },
        { text: 'Support', link: '/help/support' },
      ],
    },
    {
      text: 'Legal',
      items: [
        { text: 'Terms of Service', link: '/legal/terms' },
        { text: 'Privacy Policy', link: '/legal/privacy' },
      ],
    },
  ],
})
