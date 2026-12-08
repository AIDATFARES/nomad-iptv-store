export const faqCategories = [
  {
    id: 'basics',
    title: 'About Nomad IPTV',
    items: [
      { q: 'What is Nomad IPTV?', a: 'Nomad IPTV is an IPTV subscription service: live TV, movies and series streamed over your internet line, with no aerial, dish or cable box. You install a player app on a TV, stick, phone or computer and sign in with the login we send you. Each popular device has its own [setup guide](/installation/).' },
      { q: 'Is it written Nomad IPTV, NomadIPTV or Nomad TV?', a: 'All of them. People type Nomad IPTV, NomadIPTV, Nomad TV, Nomad-IPTV or even Nomad IPTV Store, and they all point to the same service. This website, nomad-iptv.store, is the official one.' },
      { q: 'What does a subscription include?', a: 'Every plan unlocks 50,000+ live channels, 200,000+ movies and series, 4K and Full HD streams and a TV guide. Plans differ only by length and by how many screens can play at once. The [channels page](/channels/) shows how the line-up is sorted.' },
      { q: 'Can I test Nomad IPTV before buying?', a: 'Yes. Send a [free trial request](/free-trial/) and the team replies on WhatsApp with test access, so you can judge the picture on your own TV and internet line.' },
      { q: 'Which regions is it made for?', a: 'The service targets homes in the USA, Canada and Europe, and the line-up also holds channels from many other countries. Live somewhere else? [Ask first](/contact/) and you will get a straight answer.' },
    ],
  },
  {
    id: 'plans',
    title: 'Plans and screens',
    items: [
      { q: 'How long can a plan last?', a: 'You can take 3, 6 or 12 months, each for 1, 2 or 3 screens. The [pricing page](/pricing/) shows the full price and the price per month on every card.' },
      { q: 'What is a screen?', a: 'One device that is playing right now. You can put the player on as many devices as you want; the plan only limits how many stream at the same moment.' },
      { q: 'Is a two-screen plan cheaper than two single plans?', a: 'Yes. Two screens on the same length cost 10% less than buying two one-screen plans, which suits a shared home.' },
      { q: 'Can I add a screen or extend later?', a: 'In most cases, yes. [Write to the team](/contact/) with your current plan and they explain how to add a screen or lengthen the subscription.' },
      { q: 'Does my plan renew on its own?', a: 'No. This website stores no card details, so nothing is ever charged automatically. You choose when to renew, in the WhatsApp chat.' },
    ],
  },
  {
    id: 'devices',
    title: 'Devices and player apps',
    items: [
      { q: 'Which devices can I use?', a: 'Fire TV and Firestick, Android TV and Google TV, Samsung and LG Smart TVs, Apple TV, MAG boxes, iPhone and iPad, Android phones and tablets, Windows PCs and Macs. The [devices page](/devices/) covers each one.' },
      { q: 'Which player app should I install?', a: 'That depends on the device. When you order, we suggest a player that behaves well on your model, and the [login types answer](/support/getting-started/#login-types) explains what each kind of app asks for.' },
      { q: 'Can I watch while travelling?', a: 'Yes. Your login works on any internet connection, provided you stay within the number of screens in your plan.' },
    ],
  },
  {
    id: 'setup',
    title: 'Setup and login',
    items: [
      { q: 'How do I receive my login?', a: 'After the order is confirmed we send an Xtream Codes login, an M3U link or a MAG portal address on WhatsApp. The [login types answer](/support/getting-started/#login-types) explains how they differ.' },
      { q: 'Is the setup complicated?', a: 'It takes a few minutes: install a player, type the login and wait for the list to load. Follow the [guide for your device](/installation/) or ask us to talk you through it.' },
      { q: 'Is the TV guide included?', a: 'Yes. The EPG comes with every plan and shows now and next in players that support it. If it stays empty, the [empty guide fix](/support/troubleshooting/#empty-guide) normally solves it.' },
    ],
  },
  {
    id: 'payment',
    title: 'Payment and refunds',
    items: [
      { q: 'How do I pay?', a: 'Choose a plan on the pricing page or in the [order page](/order/). The team confirms the payment steps and activates your line in the chat. Nothing is paid on this website.' },
      { q: 'What if it does not work for me?', a: 'If a technical fault stops you watching and we cannot fix it within 5 days of purchase, you can ask for a refund. The [refund policy](/refund-policy/) sets out the conditions.' },
    ],
  },
  {
    id: 'help',
    title: 'Playback problems',
    items: [
      { q: 'How much internet speed do I need?', a: 'Plan for roughly 10 Mbps per screen in Full HD and 25 Mbps or more per screen in 4K. A network cable is steadier than Wi-Fi. The [buffering guide](/blog/fix-iptv-buffering/) goes through the checks one by one.' },
      { q: 'One channel will not open. What should I do?', a: 'Try two other channels to rule out your connection, restart the app, then [send us the channel name](/contact/). More ideas are on the [troubleshooting page](/support/troubleshooting/).' },
      { q: 'When can I reach support?', a: 'Any time of day or night. A person answers WhatsApp messages about setup, playback and your account around the clock.' },
    ],
  },
];

export const allFaq = faqCategories.flatMap((c) => c.items);

export const homeFaq = [
  faqCategories[0].items[0],
  faqCategories[0].items[1],
  faqCategories[0].items[3],
  faqCategories[1].items[1],
  faqCategories[2].items[0],
  faqCategories[3].items[0],
  faqCategories[4].items[1],
];

export const pricingFaq = [
  faqCategories[1].items[0],
  faqCategories[1].items[1],
  faqCategories[1].items[2],
  faqCategories[1].items[4],
  faqCategories[4].items[0],
  faqCategories[4].items[1],
];

export const trialFaq = [
  { q: 'Is the trial really free?', a: 'Yes. There is no charge and no card request. You pay only if you choose a [plan](/pricing/) afterwards.' },
  { q: 'What can I use during the trial?', a: 'Test access to the same line-up paying customers get, so you can check live channels, the TV guide and 4K playback on your own TV and connection.' },
  { q: 'How long does it run?', a: 'The team states the exact length in the WhatsApp chat when it sends the access. It is long enough to try your favourite channels and your internet line.' },
  { q: 'What should I test?', a: 'Open the channels you watch most, play a 4K title, look at the TV guide and use the app on the device you will actually watch on. If anything stutters, the [buffering guide](/blog/fix-iptv-buffering/) helps.' },
  { q: 'How do I request it?', a: 'Complete the short form on this page. It opens WhatsApp with your details already written, and you only press send.' },
];

export const resellerFaq = [
  { q: 'How much is one credit?', a: 'One credit pays for one month of one client connection. A 12-month, one-screen line uses 12 credits; a 3-month, two-screen line uses 6.' },
  { q: 'Who decides the retail price?', a: 'You do, to fit your own market. The [profit calculator](/reseller/#calculator) gives a quick view of your margin.' },
  { q: 'How do I get panel access?', a: 'Choose a credit pack and send the request on WhatsApp. Once payment is confirmed, the team opens your reseller panel.' },
  { q: 'Can I see the panel before buying?', a: 'Yes. Ask for a demo on WhatsApp and the team shows how lines are created and renewed.' },
  { q: 'Who supports my customers?', a: 'You are their first contact. Nomad IPTV supports you, the reseller, on WhatsApp around the clock, and your customers can read the public [setup guides](/installation/).' },
];
