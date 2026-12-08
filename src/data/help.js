/**
 * Nomad IPTV help centre: topics and short answers.
 * Every topic has its own page (/support/<id>/); answers are anchored
 * sections (#<slug>) so the search box can jump straight to them.
 * Paragraphs accept [label](/path/) links and **bold**.
 */
export const helpCategories = [
  {
    id: 'getting-started',
    icon: 'play',
    title: 'First steps',
    seoTitle: 'Nomad IPTV – First Steps: Order, Login, First Channel',
    metaDescription: 'Nomad IPTV first steps: how to order the best IPTV subscription on WhatsApp, which Xtream, M3U or MAG login you get and how to open 50,000+ channels.',
    intro: 'Everything for day one: how an order works, which login you will receive, what kind of app to install and how to reach your first channel.',
    articles: [
      {
        slug: 'placing-an-order',
        title: 'How an order works',
        body: [
          'Pick a length and a number of screens on the [pricing page](/pricing/) or on the [order page](/order/). Both open WhatsApp with your choice already written, so all you do is press send.',
          'A member of the Nomad IPTV team replies in that chat, confirms the total and the payment steps, and activates your line. Nothing is ever paid on this website.',
        ],
      },
      {
        slug: 'login-types',
        title: 'Xtream Codes, M3U or MAG portal: which login do I get?',
        body: [
          'An **Xtream Codes** login has three parts: a server address, a username and a password. Most modern players prefer it because it loads channel groups, the TV guide, movies and series in one go.',
          'An **M3U link** is a single web address that holds the whole playlist, which suits VLC, older apps and some Smart TV players. A **MAG portal** is an address you type into a MAG box, which identifies your box by its MAC address.',
          'Tell us which device you own and we send the login that fits. Each [device guide](/installation/) shows where the details go.',
        ],
      },
      {
        slug: 'choosing-a-player',
        title: 'Picking a player app',
        body: [
          'Nomad IPTV plays inside player apps built by independent developers. The right one depends on your hardware, so the team names a player that currently runs smoothly on your exact model.',
          'Once it is installed, open the [guide for your device](/installation/). The player can sit on any number of devices; your plan only caps how many stream together.',
        ],
      },
      {
        slug: 'first-sign-in',
        title: 'Signing in for the first time',
        body: [
          'Enter the details exactly as we sent them. Usernames and passwords are case-sensitive, and a single trailing space is enough to cause an error. The first load downloads the channel list and the guide, which can take a minute or two.',
          'When it settles, star the channels you watch most so they move to the top of the list.',
        ],
      },
      {
        slug: 'free-trial-steps',
        title: 'Requesting the free trial',
        body: [
          'Complete the [free trial form](/free-trial/) with your device, your player and the channels you care about. WhatsApp opens with your answers ready to send.',
          'Test access comes back in the chat at no cost, and you only choose a plan if you like what you see. The [plan length guide](/blog/choose-iptv-plan/) lists what is worth checking during the test.',
        ],
      },
    ],
  },
  {
    id: 'troubleshooting',
    icon: 'wifi',
    title: 'Troubleshooting',
    seoTitle: 'Nomad IPTV – Fix Buffering, Login Errors and Empty Guide',
    metaDescription: 'Nomad IPTV troubleshooting: fix buffering, a rejected login, an empty TV guide, a dead channel or a crashing app, with 24/7 help from the #1 IPTV service team.',
    intro: 'Fast remedies for the problems we hear about most. If none of them works, the team answers on WhatsApp at any hour.',
    articles: [
      {
        slug: 'buffering',
        title: 'The picture freezes or buffers',
        body: [
          'Restart the device and the router, then swap Wi-Fi for a network cable. While you test, pause downloads, game updates and any other streams in the house.',
          'Count the screens on your plan as well: a phone or a second TV still playing in another room uses one. The [buffering guide](/blog/fix-iptv-buffering/) takes you through every check in order.',
        ],
      },
      {
        slug: 'login-error',
        title: 'The app rejects my login',
        body: [
          'Type the details yourself instead of pasting them. Look for capital letters, a zero that is really the letter O, and a server address missing its http:// or its port number.',
          'Still no luck? Send a photo of the error to the [team](/contact/) and we check the line and re-send the details.',
        ],
      },
      {
        slug: 'empty-guide',
        title: 'The TV guide (EPG) is empty',
        body: [
          'The guide is a separate data feed that lists what is on now and next. It often appears a few minutes after the first sign-in. Look for Refresh EPG or Update guide in the player settings and run it once.',
          'Some players show the guide only with an Xtream Codes login. If you use an M3U link, ask whether another [login type](/support/getting-started/#login-types) would suit you better, and check that the device date, time and time zone are correct.',
        ],
      },
      {
        slug: 'one-channel-down',
        title: 'A single channel does not play',
        body: [
          'Open two or three other channels. If they work, the issue is limited to that channel, so send us its exact name and the group it sits in.',
          'If nothing plays at all, restart the player and the router and run through the [buffering steps](#buffering).',
        ],
      },
      {
        slug: 'app-crashes',
        title: 'The player keeps closing',
        body: [
          'Clear the app cache in the device settings, restart the device and free some storage. On a Firestick, a nearly full stick is the usual cause.',
          'If it still closes, reinstall the player or ask the team for a different app that suits your device.',
        ],
      },
    ],
  },
  {
    id: 'billing',
    icon: 'plans',
    title: 'Plans and payments',
    seoTitle: 'Nomad IPTV – Billing Help: Renewals, Screens and Refunds',
    metaDescription: 'Nomad IPTV billing help for the best IPTV subscription: renewals, extra screens and the 5-day refund window. Plans from $35 with no automatic renewal.',
    intro: 'Renewing, adding screens, refunds and keeping your login to yourself.',
    articles: [
      {
        slug: 'renewing',
        title: 'Renewing your plan',
        body: [
          'Plans do not renew by themselves because this website holds no card details. Message the team before your plan ends and choose the next length in the chat or on the [pricing page](/pricing/).',
        ],
      },
      {
        slug: 'upgrading-screens',
        title: 'Adding a screen',
        body: [
          'Want one more screen at home? Send your current plan details to the [team](/contact/) and we explain how to move your line to two or three screens.',
        ],
      },
      {
        slug: 'refunds',
        title: 'Asking for a refund',
        body: [
          'If a technical fault keeps you from watching and support cannot solve it within 5 days of purchase, you can request a refund. The exact terms are in the [refund policy](/refund-policy/).',
        ],
      },
      {
        slug: 'account-safety',
        title: 'Keeping your login private',
        body: [
          'Your login is meant for your own household. Do not post it online or pass it to people outside your home: shared lines can be suspended, and extra viewers use up your screens.',
        ],
      },
    ],
  },
];

export const getHelpCategory = (id) => helpCategories.find((c) => c.id === id);

/** Flat search index for the help-centre search box. */
export const helpIndex = helpCategories.flatMap((c) =>
  c.articles.map((a) => ({
    category: c.title,
    categoryId: c.id,
    slug: a.slug,
    title: a.title,
    text: a.body.join(' ').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*/g, ''),
  })),
);
