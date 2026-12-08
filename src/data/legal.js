import { site, facts } from '@/config/site';

/**
 * Legal pages: drafts that describe how this website really works (no customer
 * accounts, no tracking cookies, no payments on the site; forms only prepare a
 * WhatsApp message). Bracketed placeholders mark details the operator still has
 * to add. While `legalReviewed` is false every page shows a "draft" notice.
 */
export const legalReviewed = false;
export const legalUpdated = '2026-12-08';

const domain = site.url.replace('https://', '');
const operator = site.legalName ? `${site.legalName} (“Nomad IPTV”, “we”, “us”)` : 'Nomad IPTV (“we”, “us”)';
const emailLine = site.contact.email ? ` or by email at ${site.contact.email}` : '';
const placeholder = (what) => `[${what}, to be provided by the operator]`;

export const legalPages = {
  terms: {
    path: '/terms-of-service/',
    title: 'Terms of Service',
    seoTitle: 'Nomad IPTV – Terms of Service for Plans and Household Use',
    metaDescription: 'Nomad IPTV terms of service in plain English: how 3, 6 and 12-month IPTV plans are ordered, the 1 to 3 screen limit, household use, refunds and fair use.',
    description: 'The rules that apply when you visit this website or buy a Nomad IPTV plan.',
    sections: [
      { h: '1. Scope', p: [`These terms apply to every visit to ${domain} and to every subscription supplied by ${operator}. By placing an order you agree to them.`, `Operator: ${site.legalName || placeholder('Registered business name and address')}.`] },
      { h: '2. The service', p: ['Nomad IPTV is a television service delivered over the internet. Once your order is confirmed we send login details that you enter in a compatible player app made by a third party. We do not build, sell or control those apps.', 'The channel and title list changes over time. If one channel is essential to you, ask [the team](/contact/) before paying, or request a [free trial](/free-trial/).'] },
      { h: '3. Orders and payment', p: ['You order by writing to us on WhatsApp, either directly or through the [pricing page](/pricing/) and the [order page](/order/), which only prepare that message. This website takes no payment.', facts.paymentMethods.length ? `Accepted payment methods: ${facts.paymentMethods.join(', ')}.` : 'The team explains the available payment options in the chat when you order.'] },
      { h: '4. Screens and household use', p: ['Every plan allows a set number of screens to play together. You may install the player on more devices, but only that number can stream at the same moment.', 'Your login belongs to your own household. Sharing it outside your home, reselling it or publishing it online is not permitted, and lines used that way may be suspended. Reselling is possible only through the official [reseller program](/reseller/).'] },
      { h: '5. Acceptable use', p: ['You agree not to use the service for anything unlawful, not to disrupt it, not to record or redistribute the streams and not to bypass its technical limits.'] },
      { h: '6. Refunds', p: ['Refund requests are handled under our [Refund Policy](/refund-policy/).'] },
      { h: '7. Availability', p: ['We work to keep the service stable, but your experience also depends on factors outside our control, such as your internet line, your device and third-party apps. We cannot promise uninterrupted access.'] },
      { h: '8. Copyright', p: ['We respect content owners. The [DMCA & Copyright Policy](/dmca/) explains how to raise a concern.'] },
      { h: '9. Liability', p: ['To the extent the law allows, Nomad IPTV is not liable for indirect or consequential loss connected to the service. Nothing in these terms removes your statutory consumer rights.'] },
      { h: '10. Changes to these terms', p: ['We may update these terms from time to time. The date at the top shows which version is in force.'] },
      { h: '11. Governing law', p: [facts.jurisdiction ? `These terms are governed by the laws of ${facts.jurisdiction}.` : `Governing law: ${placeholder('Jurisdiction')}.`] },
      { h: '12. Contact', p: [`Questions about these terms? Write to us on [WhatsApp](/contact/)${emailLine}.`] },
    ],
  },

  privacy: {
    path: '/privacy-policy/',
    title: 'Privacy Policy',
    seoTitle: 'Nomad IPTV – Privacy Policy: What We Keep and Why',
    metaDescription: 'Nomad IPTV privacy policy: no user accounts, no tracking cookies, forms that only open WhatsApp, the few subscription details we keep and your rights.',
    description: 'What this website and the Nomad IPTV team collect, why we collect it and the choices you have.',
    sections: [
      { h: '1. Who is responsible', p: [`This policy explains how ${operator} handles personal data when you visit ${domain} or get in touch. Operator: ${site.legalName || placeholder('Registered business name and address')}.`] },
      { h: '2. This website', p: ['The site has no customer accounts and does not save what you type into its forms. The [free trial](/free-trial/), [contact](/contact/) and [order](/order/) forms run inside your browser and open WhatsApp with a ready-made message. Nothing leaves your device until you press send in WhatsApp.', 'Our hosting provider may process routine technical data, such as an IP address, browser type and requested pages, in order to serve the site securely.'] },
      { h: '3. Cookies and local storage', p: ['We set no advertising or analytics cookies. One session value is kept in your browser so that the WhatsApp tip stays closed after you dismiss it. If this changes we will update the policy and ask for consent where the law requires it.'] },
      { h: '4. WhatsApp conversations', p: ['When you message us on WhatsApp we can see your phone number, profile name and the messages you send. We use them to answer you, process orders and give support. WhatsApp is operated by WhatsApp LLC / Meta, whose own policy covers how messages are handled.'] },
      { h: '5. Subscription records', p: ['To run your subscription we keep only what is needed: your contact number, your plan with its start and end dates and, for MAG boxes, the device MAC address.'] },
      { h: '6. How long we keep data', p: ['Subscription and support records are kept for as long as they are needed to run the service and to meet legal obligations, then deleted.'] },
      { h: '7. Sharing', p: ['We do not sell personal data. It is passed on only to providers needed to operate the service, or when the law requires it.'] },
      { h: '8. Your rights', p: [`To see, correct or delete your data, contact us on [WhatsApp](/contact/)${emailLine}. Depending on where you live, local law may give you further rights.`] },
      { h: '9. Updates', p: ['This policy may change. The “last updated” date above marks the current version.'] },
    ],
  },

  refund: {
    path: '/refund-policy/',
    title: 'Refund Policy',
    seoTitle: 'Nomad IPTV – Refund Policy and 5-Day Technical Window',
    metaDescription: 'Nomad IPTV refund policy: report a technical fault within 5 days of buying and, if support cannot fix it, ask for a refund. Clear steps and limits.',
    description: 'When a Nomad IPTV subscription qualifies for a refund and how to request one.',
    sections: [
      { h: '1. Before you buy', p: ['Read the [setup guide](/installation/) for your device and ask the team about compatibility or specific channels before paying. A [free trial](/free-trial/) on request removes most of the guesswork.'] },
      { h: `2. ${facts.refundWindowDays ? `The ${facts.refundWindowDays}-day window` : 'Resolution period'}`, p: [facts.refundWindowDays ? `If a technical fault stops you from using the service after activation, tell the team within ${facts.refundWindowDays} days of purchase. If it is still unresolved after that, you may request a refund.` : 'The team confirms the refund period in writing when you order.', 'To request a refund, message us on [WhatsApp](/contact/) with your order details and a short description of the problem.'] },
      { h: '3. When a refund does not apply', p: ['Refunds cover faults on our side that support cannot repair. They are normally not granted when the cause is an internet line below the recommended speed, a device that cannot run a suitable player, or a change of mind after the service worked as described.'] },
      { h: '4. Let us try to fix it first', p: ['Most problems, such as [login errors](/support/troubleshooting/#login-error), choosing a player or [buffering](/blog/fix-iptv-buffering/), are solved quickly. Please give the team the chance to help before a refund is processed.'] },
      { h: '5. How refunds are paid', p: ['Approved refunds go back through the original payment method where possible. The time it takes depends on that method.'] },
      { h: '6. Your statutory rights', p: ['Nothing in this policy reduces any right you hold under consumer protection law.'] },
    ],
  },

  dmca: {
    path: '/dmca/',
    title: 'DMCA & Copyright Policy',
    seoTitle: 'Nomad IPTV – DMCA and Copyright Policy for Rights Holders',
    metaDescription: 'Nomad IPTV DMCA and copyright policy: how a rights holder files a notice, the 6 items it must contain, how counter-notices work and what repeat reports mean.',
    description: 'How rights holders can report a copyright concern to Nomad IPTV, and how counter-notices work.',
    sections: [
      { h: '1. Our approach', p: ['Nomad IPTV respects the rights of content owners and expects its customers to do the same. Every copyright notice is reviewed, and a valid one is acted on, which may include removing or disabling access to the material.'] },
      { h: '2. Filing a notice', p: [`Send notices to us on [WhatsApp](/contact/)${emailLine}. Designated agent and postal address: ${placeholder('Copyright agent name and address')}. A notice should contain:`], list: ['A physical or electronic signature of the rights holder or of a person authorised to act on its behalf', 'A description of the copyrighted work you believe has been infringed', 'The material or channel concerned, described precisely enough for us to locate it', 'Your full name, postal address, telephone number and email address', 'A good-faith statement that the use is not authorised by the rights holder, its agent or the law', 'A statement, under penalty of perjury, that the notice is accurate and that you are authorised to act for the rights holder'] },
      { h: '3. Counter-notices', p: ['If you believe material was removed in error, you may send a counter-notice with your contact details, a description of the material, a statement under penalty of perjury that it was removed by mistake, and your consent to the jurisdiction of the relevant court.'] },
      { h: '4. Repeat reports', p: ['We may suspend or end the subscriptions of users who repeatedly infringe copyright.'] },
      { h: '5. Trademarks', p: ['Device, app and channel names on this website belong to their owners and appear only to describe [compatibility](/devices/). Mentioning them does not imply endorsement.'] },
    ],
  },
};
