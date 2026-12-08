/**
 * Nomad IPTV: central business configuration.
 *
 * Every statement the website makes about the business is read from this file
 * (or ./pricing.js). `null` means "not confirmed yet": the UI hides the value
 * rather than guessing. Only enter facts that are true for Nomad IPTV.
 */

export const site = {
  name: 'Nomad IPTV',
  shortName: 'Nomad IPTV',
  /** Other spellings people type into search (structured data, Google site name). */
  alternateNames: ['NomadIPTV', 'Nomad TV', 'Nomad-IPTV', 'Nomad IPTV Store', 'Nomad IPTV subscription', 'nomad-iptv.store'],
  /** Date of the last meaningful content update, used as the sitemap lastmod. */
  contentUpdated: '2026-12-08',
  /**
   * Search-engine ownership codes. Paste ONLY the content="…" value:
   *  - google: Search Console → HTML tag
   *  - bing:   Bing Webmaster Tools → msvalidate.01
   *  - yandex: Yandex Webmaster → meta tag
   */
  verification: { google: null, bing: null, yandex: null },
  legalName: null, // registered company name, once confirmed
  /** www is the canonical host. Never mix it with the bare domain. */
  url: 'https://www.nomad-iptv.store',
  locale: 'en',
  ogLocale: 'en_US',
  tagline: 'Live sport, news, films and series in up to 4K, on the TV, phone or laptop you already have.',
  description:
    'Nomad IPTV (also written NomadIPTV or Nomad TV): the best IPTV subscription for the USA, Canada and Europe. 50,000+ live channels, 200,000+ VOD titles in 4K, free trial, 24/7 support.',
  ogImage: '/og/nomad-share.png',
  themeColor: '#1c0b14',

  contact: {
    whatsappE164: '+447882781998',
    whatsappDigits: '447882781998',
    email: null, // add a real support mailbox when one exists
  },

  social: [], // real profiles only, e.g. { name: 'Instagram', url: 'https://…' }
};

/**
 * Confirmed business facts. `null` = unconfirmed → hidden on the site.
 * Never fill these with estimates.
 */
export const facts = {
  channelCount: 50000,
  vodCount: 200000,
  serverUptime: '99.9%',
  maxQuality: '4K Ultra HD & Full HD',
  epgAvailable: true,
  catchUpAvailable: null,
  activationTime: null,
  supportHours: '24/7',
  paymentMethods: [],
  refundWindowDays: 5,
  freeTrial: true, // requested over WhatsApp
  jurisdiction: null,
  servingRegions: ['USA', 'Canada', 'Europe'],
};

/** Prefilled WhatsApp messages, by context. */
export const whatsappMessages = {
  general: 'Hi Nomad IPTV, can you help me choose the right plan?',
  header: 'Hi Nomad IPTV, I have one question before ordering.',
  support: 'Hi Nomad IPTV, my setup is not working yet and I would like some help.',
  help: (topic) => `Hi Nomad IPTV, I followed "${topic}" in the help centre but I am still stuck.`,
  installation: (device) => `Hi Nomad IPTV, could you guide me through installing on my ${device}?`,
  plan: (planLabel, devices) =>
    `Hi Nomad IPTV, I want the ${planLabel} plan for ${devices} screen${devices > 1 ? 's' : ''}. What is the next step?`,
  planPrice: (planLabel, devices, price) =>
    `Hi Nomad IPTV, I want the ${planLabel} plan for ${devices} screen${devices > 1 ? 's' : ''} at ${price}. What is the next step?`,
  channels: 'Hi Nomad IPTV, could you confirm that the channels I usually watch are included?',
  category: (name) => `Hi Nomad IPTV, tell me more about the ${name} part of the line-up.`,
  freeTrial: 'Hi Nomad IPTV, I would like to start a free trial.',
  reseller: (credits, price) =>
    credits
      ? `Hi Nomad IPTV, I am looking at the ${credits}-credit reseller pack (${price}).`
      : 'Hi Nomad IPTV, please send me the details of your reseller program.',
  resellerDemo: 'Hi Nomad IPTV, can I see the reseller panel in a demo before buying credits?',
  footer: 'Hi Nomad IPTV, I would like to talk to someone on the team.',
};
