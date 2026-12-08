import Link from 'next/link';
import { notFound } from 'next/navigation';
import Icon from '@/components/Icon';
import FaqAccordion from '@/components/FaqAccordion';
import WhatsAppButton from '@/components/WhatsAppButton';
import { CtaBand, JsonLd, PageHero, RichText } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { getGuide, guides } from '@/data/guides';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, faqLd, graph, howToLd, plainText, webPageLd } from '@/lib/jsonld';

/** Per-device meta descriptions (unique per guide). */
const guideMeta = {
  firestick: 'Nomad IPTV on Firestick or Fire TV: download a player from the Amazon Appstore, add your Xtream or M3U login and open 50,000+ channels in up to 4K.',
  'android-tv': 'Nomad IPTV on Android TV and Google TV: install a Google Play player, sign in once and watch live channels plus 200,000+ VOD titles on the big screen.',
  'samsung-tv': 'Nomad IPTV on a Samsung Smart TV, no extra box needed: choose a Tizen player in Samsung Apps, link your playlist and watch 4K with a TV guide.',
  'lg-tv': 'Nomad IPTV on an LG Smart TV: get a webOS player from the LG Content Store, connect your playlist and stream sport, news and movies, plus common fixes.',
  'apple-tv': 'Nomad IPTV on Apple TV: pick a tvOS player in the App Store, sign in with the Siri Remote and watch live channels and 4K movies in a few clear steps.',
  mag: 'Nomad IPTV on a MAG box: send your MAC address, type in the portal URL, restart and the channel list loads with its guide. Error fixes and 24/7 WhatsApp help.',
  iphone: 'Nomad IPTV on iPhone and iPad: install an App Store player, log in and carry live TV and series with you, then AirPlay it to the TV at home.',
  android: 'Nomad IPTV on Android phones and tablets: install a Google Play player, sign in and watch channels and movies anywhere, or cast to the TV in one tap.',
  windows: 'Nomad IPTV on a Windows PC: stream live channels and 4K movies with a Microsoft Store player or VLC and your M3U link, with step-by-step fixes.',
  mac: 'Nomad IPTV on a Mac: turn a MacBook or iMac into your TV with a native player or VLC, 50,000+ live channels and 200,000+ titles. Simple setup steps.',
};

const guideTitle = (name) => {
  const long = `Nomad IPTV – How to Install IPTV on ${name}`;
  return long.length <= 60 ? long : `Nomad IPTV – IPTV on ${name}`;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return guides.map((g) => ({ device: g.slug }));
}

export async function generateMetadata({ params }) {
  const { device } = await params;
  const g = getGuide(device);
  if (!g) return {};
  return buildMetadata({
    title: guideTitle(g.device.seoName || g.device.name),
    description: guideMeta[g.device.slug] || `Nomad IPTV setup guide for ${g.device.seoName || g.device.name}: install a player, enter your login and watch 50,000+ channels, with 24/7 WhatsApp help.`,
    path: `/installation/${g.slug}/`,
  });
}

export default async function GuidePage({ params }) {
  const { device } = await params;
  const g = getGuide(device);
  if (!g) notFound();
  const path = `/installation/${g.slug}/`;
  const crumbs = [
    { name: 'Setup guides', path: '/installation/' },
    { name: g.device.name, path },
  ];
  const related = g.related.map(getGuide).filter(Boolean);

  return (
    <>
      <JsonLd
        data={graph(
          webPageLd({ path, name: g.title, description: plainText(g.intro) }),
          breadcrumbLd(crumbs),
          howToLd(g),
          faqLd(g.faq),
        )}
      />
      <PageHero breadcrumbs={crumbs} eyebrow="Setup guide" title={g.title} lead={g.intro}>
        <div className="btn-row">
          <a href="#steps" className="btn btn--primary">Go to the steps</a>
          <WhatsAppButton message={whatsappMessages.installation(g.device.name)} variant="outline">
            Guide me on WhatsApp
          </WhatsAppButton>
        </div>
      </PageHero>

      <section className="section">
        <div className="container guide-layout">
          <div>
            <div className="guide-section">
              <h2>Before you start</h2>
              <ul className="req-list">
                {g.requirements.map((r) => (
                  <li key={r}><Icon name="check" /> {r}</li>
                ))}
              </ul>
            </div>

            <div className="guide-section" id="steps">
              <h2>Nomad IPTV on {g.device.short}, step by step</h2>
              <ol className="step-list">
                {g.steps.map((s) => (
                  <li key={s.title}>
                    <h3>{s.title}</h3>
                    <p><RichText text={s.body} /></p>
                  </li>
                ))}
              </ol>
            </div>

            <div className="guide-section">
              <h2>If something goes wrong on {g.device.short}</h2>
              <div className="grid" style={{ gap: 14 }}>
                {g.troubleshooting.map((t) => (
                  <div key={t.q} className="card" style={{ padding: 22 }}>
                    <h3 style={{ fontSize: '1.02rem' }}>{t.q}</h3>
                    <p><RichText text={t.a} /></p>
                  </div>
                ))}
              </div>
            </div>

            <div className="guide-section">
              <h2>{g.device.short} questions</h2>
              <FaqAccordion items={g.faq} defaultOpen={-1} />
            </div>
          </div>

          <aside className="guide-aside" aria-label="Guide navigation">
            <div className="card">
              <p className="heading-style guide-aside__title">Stuck somewhere?</p>
              <p style={{ marginBottom: 16 }}>Send the device model and a photo of your screen, or browse the <Link href="/support/">help centre</Link>.</p>
              <WhatsAppButton message={whatsappMessages.installation(g.device.name)} block size="sm">
                Chat on WhatsApp
              </WhatsAppButton>
            </div>
            {related.length > 0 && (
              <div className="card">
                <p className="heading-style guide-aside__title">Similar devices</p>
                <ul>
                  {related.map((r) => (
                    <li key={r.slug}><Link href={`/installation/${r.slug}/`}>{r.device.name}</Link></li>
                  ))}
                </ul>
              </div>
            )}
            <div className="card">
              <p className="heading-style guide-aside__title">Useful links</p>
              <ul>
                <li><Link href="/devices/">All devices</Link></li>
                <li><Link href="/pricing/">Plans and prices</Link></li>
                <li><Link href="/faq/">FAQ</Link></li>
                <li><Link href="/support/getting-started/#login-types">Xtream, M3U or MAG?</Link></li>
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <CtaBand
        title={`Ready for Nomad IPTV on ${g.device.short}?`}
        text="Pick a [Nomad IPTV plan](/pricing/) or [request a free trial](/free-trial/). Your login lands on WhatsApp as soon as the line is active."
        whatsappMessage={whatsappMessages.installation(g.device.name)}
        whatsappLabel="Ask the team"
      />
    </>
  );
}
