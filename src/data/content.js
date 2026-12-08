/** Marketing blocks. Every claim in this file must stay true for Nomad IPTV. */
import SIZE from './screen-sizes.json'; // pixel size of each processed screenshot (scripts/prepare-images.mjs)

const LOGIN = '/support/getting-started/#login-types';

/** Line-up sections (homepage + /channels/). Only the confirmed totals are published, never per-section counts. */
export const categoryTabs = [
  { id: 'all', label: 'Everything' },
  { id: 'sport', label: 'Sport' },
  { id: 'screen', label: 'Movies & series' },
  { id: 'live', label: 'News & TV' },
  { id: 'family', label: 'Family' },
  { id: 'world', label: 'World' },
];

export const categories = [
  { id: 'soccer', tab: 'sport', icon: 'trophy', tone: 'orange', title: 'Football, week after week', text: 'League nights, cup ties and international tournaments sit in clear groups, with the kick-off time shown in the guide.' },
  { id: 'us-leagues', tab: 'sport', icon: 'trophy', tone: 'pink', title: 'NFL, NBA, MLB and NHL', text: 'American leagues on the national sports networks, plus extra numbered channels that appear when a busy slate is on.' },
  { id: 'fight-race', tab: 'sport', icon: 'bolt', tone: 'butter', title: 'Racing and fight nights', text: 'Formula 1 weekends, boxing and MMA cards live in their own folders, so you are not scrolling past 200 channels at 2 a.m.' },
  { id: 'films', tab: 'screen', icon: 'film', tone: 'orange', title: 'A movie library of 200,000+ titles', text: 'Recent releases and old favourites, each with a cover image, a rating and a short synopsis before you hit play.' },
  { id: 'boxsets', tab: 'screen', icon: 'play', tone: 'pink', title: 'Box sets by season', text: 'Series are split into seasons and episodes, so you can begin at the pilot or pick up right after your last episode.' },
  { id: 'uhd', tab: 'screen', icon: 'spark', tone: 'butter', title: 'A shelf for 4K', text: 'Ultra HD channels and titles are collected together, with Full HD versions close by for slower lines and older sets.' },
  { id: 'news', tab: 'live', icon: 'news', tone: 'orange', title: 'News from dawn to midnight', text: 'National and international bulletins all day, plus rolling coverage whenever a big story breaks.' },
  { id: 'local', tab: 'live', icon: 'tv', tone: 'pink', title: 'Networks and local stations', text: 'The big networks and their city affiliates, grouped by place, with what is on now and what follows.' },
  { id: 'lifestyle', tab: 'live', icon: 'music', tone: 'butter', title: 'Documentary, music and cooking', text: 'Nature, travel, food, reality and music channels for the evenings when there is no match to watch.' },
  { id: 'cartoons', tab: 'family', icon: 'kids', tone: 'orange', title: 'Kids’ channels', text: 'Cartoons and children’s TV sit in one folder, and most players let you keep it apart from everything else.' },
  { id: 'family-films', tab: 'family', icon: 'users', tone: 'pink', title: 'Movie night for all ages', text: 'Animated features and family films in the on-demand library, ready for a rainy Sunday.' },
  { id: 'world', tab: 'world', icon: 'globe', tone: 'butter', title: 'Channels from other countries', text: 'Packages from Europe, Latin America, Africa, the Middle East and Asia, handy when two languages are spoken at home.' },
];

export const steps = [
  { n: 1, title: 'Choose your plan', text: 'Pick 1, 2 or 3 screens and a 3, 6 or 12-month card on the [pricing page](/pricing/), or start with a [free trial](/free-trial/).', href: '/pricing/', cta: 'See the plans' },
  { n: 2, title: 'Message us on WhatsApp', text: `The order form drafts the message for you. Once payment is agreed, your [Xtream, M3U or MAG login](${LOGIN}) arrives in the same chat.`, href: '/order/', cta: 'Open the order page' },
  { n: 3, title: 'Log in and press play', text: 'Open the [guide for your device](/installation/), type the login and the channel list loads. Stuck anywhere? A person replies on WhatsApp.', href: '/installation/', cta: 'Find your guide' },
];

/** Genuine customer reviews only. Leave empty until real, consented reviews exist. */
export const reviews = [];

export const screenFilters = [
  { id: 'all', label: 'All captures' },
  { id: 'sport', label: 'Live sport' },
  { id: 'live', label: 'News & TV' },
  { id: 'vod', label: 'Movies & series' },
];

const S = (name) => `/images/player/${name}.webp`;

export const screenSize = (src) => SIZE[src.split('/').pop().replace('.webp', '')] || [1920, 950];

/** Real player captures (app title bar cropped, upscaled to 1920px). Captions describe only what is visible. */
export const screens = [
  { id: 'netflix-movies', cat: 'vod', tag: 'Movies', image: S('nm-netflix-movies'), title: 'A movie shelf with covers and ratings', text: 'Rows of film covers with title, year and score, filed under a streaming-service folder in the left-hand list.' },
  { id: 'uk-sports', cat: 'sport', tag: 'Football', image: S('nm-uk-sports'), title: 'A live football match from a UK sports group', text: 'A match playing in the preview while the sports channels of the group are listed beside it with their programmes.' },
  { id: 'nfl-replay', cat: 'sport', tag: 'American football', image: S('nm-nfl-replay'), title: 'NFL replay channels', text: 'An NFL game on the preview screen and a column of numbered replay channels, one per game.' },
  { id: 'cbs-network', cat: 'live', tag: 'US network', image: S('nm-cbs-network'), title: 'Local CBS stations in a US network group', text: 'A list of local network stations by city, with a live news picture playing on the right.' },
  { id: 'mlb-night', cat: 'sport', tag: 'Baseball', image: S('nm-mlb-night'), title: 'An MLB package with a channel per game', text: 'A pitcher in mid-delivery in the preview and every fixture as its own entry in the list.' },
  { id: 'film-mercy', cat: 'vod', tag: 'Film', image: S('nm-film-mercy'), title: 'A feature film in the built-in player', text: 'A film running full width with the playback bar, volume and full-screen controls along the bottom.' },
  { id: 'nba-summer', cat: 'sport', tag: 'Basketball', image: S('nm-nba-summer'), title: 'NBA summer league games', text: 'A basketball game with its scoreboard in the preview, next to a group of NBA channels.' },
  { id: 'snoopy-special', cat: 'vod', tag: 'Family', image: S('nm-snoopy-special'), title: 'A family special from the kids shelf', text: 'An animated family special playing from a children’s folder in the on-demand section.' },
  { id: 'news-network', cat: 'live', tag: 'TV drama', image: S('nm-news-network'), title: 'A US network channel mid-programme', text: 'A drama scene on a network channel with the rest of the network group stacked on the left.' },
  { id: 'film-spiderman', cat: 'vod', tag: 'Film', image: S('nm-film-spiderman'), title: 'A superhero film streaming on demand', text: 'A superhero movie playing in the on-demand player with the seek bar under the picture.' },
];

/** Headline figures (confirmed facts only; see config/site.js). */
export const highlights = [
  { icon: 'tv', value: '50,000+', label: 'live channels' },
  { icon: 'film', value: '200,000+', label: 'movies & series' },
  { icon: 'spark', value: '4K & FHD', label: 'picture quality' },
  { icon: 'shield', value: '99.9%', label: 'server uptime' },
  { icon: 'epg', value: 'EPG', label: 'TV guide included' },
  { icon: 'screens', value: '1–3', label: 'screens per plan' },
  { icon: 'chat', value: '24/7', label: 'WhatsApp help' },
  { icon: 'globe', value: 'USA · CA · EU', label: 'regions served' },
];

export const features = [
  { icon: 'spark', title: '4K where the stream has it', text: 'Many channels and titles come in 4K Ultra HD and the rest in Full HD. The picture you see also depends on the source, your TV and [your internet line](/blog/fix-iptv-buffering/).' },
  { icon: 'epg', title: 'A TV guide inside the app', text: 'In supported players the [EPG](/support/troubleshooting/#empty-guide) lists now and next, so you stop flicking through channels to find the game.' },
  { icon: 'devices', title: 'Works on what you own', text: 'Install a player on a [device you already have](/devices/): Fire TV, Smart TV, Apple TV, MAG box, phone, tablet or computer.' },
  { icon: 'doc', title: 'Xtream, M3U or MAG portal', text: `Pick the login your app likes best. The [login types answer](${LOGIN}) explains the three in plain language.` },
  { icon: 'grid', title: 'A line-up that is easy to scan', text: 'Sport, news, movies, kids and world TV are sorted by type and country, so the [channel list](/channels/) reads quickly.' },
  { icon: 'screens', title: 'One, two or three screens', text: 'You decide how many screens stream together. The app can live on more devices; your [plan](/pricing/) only limits simultaneous streams.' },
  { icon: 'chat', title: 'Real people on WhatsApp', text: 'Write to the [support team](/support/) at any hour. Someone looks at your setup and answers with a fix, not a canned reply.' },
  { icon: 'gift', title: 'Try before you pay', text: 'Request a [free trial](/free-trial/) and judge the picture on your own TV and internet before spending anything.' },
];

/** Short reassurances shown next to the plans. */
export const promises = [
  { icon: 'gift', title: 'Free trial on request', text: 'Test Nomad IPTV on your own screen first with a [free trial](/free-trial/).' },
  { icon: 'plans', title: 'One price, stated up front', text: 'Every [plan card](/pricing/) shows length, screens and the full price. No contract, no add-ons later.' },
  { icon: 'shield', title: '5 days to claim a refund', text: 'If a technical fault stops playback and support cannot fix it, the [refund policy](/refund-policy/) covers your first 5 days.' },
  { icon: 'globe', title: 'Built for three regions', text: 'Made for viewers in the USA, Canada and Europe, with channels gathered from around the world.' },
];
