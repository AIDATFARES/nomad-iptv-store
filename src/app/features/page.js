import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import Reveal from '@/components/Reveal';
import { CardGrid } from '@/components/Sections';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { features } from '@/data/content';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'Nomad IPTV Features – 4K, TV Guide, VOD, Multi-Screen';
const description =
  'Nomad IPTV features in the best IPTV subscription: 50,000+ channels, 200,000+ VOD in 4K, a TV guide, Xtream, M3U and MAG logins, up to 3 screens and 24/7 help.';
const path = '/features/';

export const metadata = buildMetadata({ title, description, path });

const deep = [
  {
    eyebrow: 'Live TV',
    title: 'Live TV that is quick to browse',
    text: 'Each channel belongs to a genre or country group and shows what is airing right now. Jump between sport, news and entertainment with the remote, and pin your favourites to the top.',
    points: ['50,000+ live channels', 'Now and next for every channel in the guide', 'Favourites and recent channels in most players'],
    image: '/images/player/nm-uk-sports.webp',
    alt: 'Nomad IPTV player with a live football match in the preview and the sports channels of a UK group listed beside it',
    w: 1920,
    h: 952,
    raw: true,
  },
  {
    eyebrow: 'On demand',
    title: '200,000+ VOD titles for evenings without a match',
    text: 'Movies and series get their own sections with covers and ratings. Episodes are sorted by season, and most players resume at the minute you stopped.',
    points: ['Movies and full series', 'Covers, ratings and short summaries', 'Resume playback in most apps'],
    image: '/images/player/nm-film-spiderman.webp',
    alt: 'Nomad IPTV player streaming a superhero film from the on-demand library with the seek bar under the picture',
    w: 1920,
    h: 947,
    raw: true,
  },
  {
    eyebrow: 'Every screen',
    title: 'One login for the TV, laptop and phone',
    text: 'Install the player on every device at home. The plan decides how many stream together, so a match, a drama and a cartoon can run side by side.',
    points: ['1, 2 or 3 screens at once', 'Smart TVs, sticks, MAG, phones and computers', 'A setup guide per device'],
    image: '/images/player/nm-nba-summer.webp',
    alt: 'Nomad IPTV player with an NBA summer league game and a group of basketball channels',
    w: 1920,
    h: 952,
    raw: true,
  },
];

export default function FeaturesPage() {
  const crumbs = [{ name: 'Features', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Features"
        title="What is inside a Nomad IPTV subscription"
        lead="One Nomad IPTV subscription combines live channels, a 200,000+ title VOD library, a TV guide and three login options. This page shows what each part means in daily use, so you know what you are buying before you open the [plans](/pricing/)."
      />
      <section className="section" aria-labelledby="all-features-title">
        <div className="container">
          <SectionHead eyebrow="At a glance" title="Eight features on every Nomad IPTV plan" id="all-features-title">
            All of them come with every [plan](/pricing/), whatever the length or number of screens.
          </SectionHead>
          <CardGrid items={features} cols={4} />
        </div>
      </section>

      {deep.map((d, i) => (
        <section key={d.title} className={`section${i % 2 === 0 ? ' section--alt' : ''}`} aria-labelledby={`deep-${i}`}>
          <div className={`container split${i % 2 ? '' : ' split--reverse'}`}>
            <Reveal className="split__media">
              <div className="media-frame media-frame--soft">
                <Image src={d.image} alt={d.alt} width={d.w} height={d.h} sizes="(max-width: 900px) 100vw, 560px" unoptimized={d.raw} />
              </div>
            </Reveal>
            <Reveal>
              <span className="eyebrow">{d.eyebrow}</span>
              <h2 id={`deep-${i}`}>{d.title}</h2>
              <p className="lead">{d.text}</p>
              <ul className="check-list">
                {d.points.map((p) => <li key={p}><Icon name="check" /> <span>{p}</span></li>)}
              </ul>
            </Reveal>
          </div>
        </section>
      ))}

      <section className="section section--alt" aria-labelledby="login-title">
        <div className="container">
          <SectionHead eyebrow="Login options" title="Three ways to log in" id="login-title">
            We send the login that fits your device. The [login types answer](/support/getting-started/#login-types) describes each one.
          </SectionHead>
          <div className="grid grid--3">
            <div className="card card--hover"><div className="icon-badge"><Icon name="lock" /></div><h3>Xtream Codes</h3><p>A server address, a username and a password. It loads channel groups, the TV guide and the on-demand library together, which is why most current players prefer it.</p></div>
            <div className="card card--hover"><div className="icon-badge"><Icon name="doc" /></div><h3>M3U playlist</h3><p>One web link that nearly every player can open, including <Link href="/installation/windows/">VLC on a computer</Link>.</p></div>
            <div className="card card--hover"><div className="icon-badge"><Icon name="box" /></div><h3>MAG portal</h3><p>Built for MAG set-top boxes and linked to the box’s MAC address. The <Link href="/installation/mag/">MAG guide</Link> shows where to type it.</p></div>
          </div>
        </div>
      </section>

      <CtaBand
        title="Test every feature on your own TV"
        text="Request a [free trial](/free-trial/), or jump straight to the plans."
        primary={{ href: '/pricing/', label: 'Choose my plan' }}
        whatsappMessage={whatsappMessages.freeTrial}
        whatsappLabel="Start a free trial"
      />
    </>
  );
}
