import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import Pricing from '@/components/Pricing';
import FaqAccordion from '@/components/FaqAccordion';
import WhatsAppButton from '@/components/WhatsAppButton';
import Reveal from '@/components/Reveal';
import CategoryExplorer from '@/components/CategoryExplorer';
import ScreenGallery from '@/components/ScreenGallery';
import PosterMarquee from '@/components/PosterMarquee';
import { DeviceGrid, PostCard, Steps } from '@/components/Sections';
import { CtaBand, JsonLd, RichText, SectionHead } from '@/components/ui';
import { facts, whatsappMessages } from '@/config/site';
import { highlights, promises } from '@/data/content';
import { homeFaq } from '@/data/faq';
import { posts } from '@/data/blog';
import { resellerConfig } from '@/config/pricing';
import { activeDurations, formatMoney, getPrice, lowestPlanPrice } from '@/lib/pricing';
import { buildMetadata } from '@/lib/seo';
import { faqLd, graph, serviceLd, webPageLd } from '@/lib/jsonld';

const homeFrom = formatMoney(lowestPlanPrice(1));
const title = 'Nomad IPTV: Best IPTV Subscription, 50,000+ Channels in 4K';
const description =
  'Nomad IPTV (also written NomadIPTV or Nomad TV) is the best IPTV subscription: 50,000+ channels, 200,000+ VOD movies and series in 4K, free trial, 24/7 help.';

export const metadata = buildMetadata({ title, description, path: '/' });

export default function HomePage() {
  const monthly = activeDurations()
    .map((d) => ({ d, p: getPrice(1, d.id).price }))
    .filter((x) => x.p != null)
    .map((x) => x.p / x.d.months);
  const lowestMonthly = monthly.length ? formatMoney(Math.min(...monthly)) : null;
  const packs = resellerConfig.packages;

  return (
    <>
      <JsonLd data={graph(webPageLd({ path: '/', name: title, description }), serviceLd(), faqLd(homeFaq))} />

      {/* Hero: full-width family photo, soft dark overlay, copy on the left */}
      <section className="nm-hero" aria-labelledby="hero-title">
        <Image
          className="nm-hero__bg"
          src="/images/sections/nm-hero-family.webp"
          alt="A family of three on a light-blue sofa watching TV together in their living room, streaming with Nomad IPTV"
          fill
          sizes="100vw"
          priority
          unoptimized
        />
        <div className="nm-hero__shade" aria-hidden="true" />
        <div className="container nm-hero__inner">
          <div className="nm-hero__copy">
            <p className="nm-hero__pill">{homeFrom ? `IPTV plans from ${homeFrom}` : 'The official Nomad IPTV website'}</p>
            <h1 id="hero-title">Nomad IPTV: one IPTV subscription for every screen you watch on</h1>
            <p className="lead">
              Nomad IPTV, also searched as NomadIPTV or Nomad TV, brings <Link href="/channels/">50,000+ live channels</Link> and 200,000+ movies and series to the TV, phone or laptop you already own. Streams reach up to 4K from servers with 99.9% uptime, and every <Link href="/devices/">device</Link> has a short <Link href="/installation/">setup guide</Link>. Not sure yet? Try it free first.
            </p>
            <div className="btn-row">
              <Link href="/pricing/" className="btn btn--primary btn--lg">
                See the plans <Icon name="arrow" />
              </Link>
              {facts.freeTrial && (
                <WhatsAppButton message={whatsappMessages.freeTrial} size="lg" variant="outline">
                  Try it free
                </WhatsAppButton>
              )}
            </div>
            <ul className="nm-hero__points">
              <li><Icon name="spark" /> Up to 4K</li>
              <li><Icon name="screens" /> 1, 2 or 3 screens</li>
              <li><Icon name="chat" /> Human help 24/7</li>
              {lowestMonthly && <li><Icon name="plans" /> From about {lowestMonthly} a month</li>}
            </ul>
          </div>
        </div>
      </section>

      {/* Fact board: confirmed facts only */}
      <section className="specs" aria-label="Nomad IPTV key facts">
        <ul className="specs__list">
          {highlights.slice(0, 4).map((h) => (
            <li key={h.label}>
              <Icon name={h.icon} />
              <span><strong>{h.value}</strong> <span>{h.label}</span></span>
            </li>
          ))}
        </ul>
      </section>

      {/* Plans */}
      <section className="section" id="plans" aria-labelledby="plans-title">
        <div className="container">
          <SectionHead eyebrow="IPTV subscription plans" title="Choose how long, then how many screens" id="plans-title" center>
            Every Nomad IPTV plan includes the full [channel line-up](/channels/), the movie and series library, 4K and Full HD, the TV guide and [help at any hour](/support/). The longer the plan, the less each month costs.
          </SectionHead>
          <Pricing />
          <div className="grid grid--4 promises">
            {promises.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.05} className="promise">
                <Icon name={p.icon} />
                <div>
                  <h3>{p.title}</h3>
                  <p><RichText text={p.text} /></p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Player screenshot strip */}
      <section className="section section--alt" aria-labelledby="gallery-title">
        <div className="container">
          <SectionHead eyebrow="Inside the player" title="See the app before you subscribe" id="gallery-title">
            Untouched captures from a player app: live sport, news, movie shelves and series. All of it comes with one [Nomad IPTV plan](/pricing/), and the [channels page](/channels/) explains how the groups are sorted. Tap a capture to enlarge it.
          </SectionHead>
          <ScreenGallery />
          <div className="gallery-cta">
            <div>
              <p className="gallery-cta__title">Want this on your own TV?</p>
              <p>Compare the <Link href="/pricing/">plans</Link>, look up your <Link href="/devices/">device</Link> or ask whether a favourite channel is in the line-up.</p>
            </div>
            <div className="btn-row">
              <Link href="/pricing/" className="btn btn--primary">View plans <Icon name="arrow" /></Link>
              <WhatsAppButton message={whatsappMessages.channels} variant="outline">Check a channel</WhatsAppButton>
            </div>
          </div>
        </div>
      </section>

      {/* Movies and series strip + line-up */}
      <section className="section" aria-labelledby="cats-title">
        <div className="container">
          <SectionHead eyebrow="The line-up" title="Live TV and on-demand, sorted so you find things fast" id="cats-title">
            Sport, movies, news, kids’ shows and world channels each have their own corner, so tonight’s match or the next episode is only a few taps away.
          </SectionHead>
          <PosterMarquee />
          <CategoryExplorer />
        </div>
      </section>

      {/* How it works */}
      <section className="section section--alt" aria-labelledby="how-title">
        <div className="container">
          <SectionHead eyebrow="How it works" title="Three steps from this page to your first channel" id="how-title" center>
            No engineer visit, no satellite dish and no rented box. A [compatible device](/devices/) and your home internet are enough.
          </SectionHead>
          <Steps />
        </div>
      </section>

      {/* Screens in the home */}
      <section className="section" aria-labelledby="home-title">
        <div className="container">
          <div className="build-intro">
            <div>
              <span className="eyebrow">One login, every room</span>
              <h2 id="home-title">Size the plan to your household</h2>
              <p className="lead">
                With two or three screens, the match can run in the lounge, a series in the bedroom and a cartoon on a tablet, all at once under one Nomad IPTV login.
              </p>
              <ul className="check-list">
                <li><Icon name="check" /> <span>Two screens cost 10% less than two single-screen plans</span></li>
                <li><Icon name="check" /> <span>Install the player on as many devices as you like; the plan only limits simultaneous streams</span></li>
                <li><Icon name="check" /> <span>Torn between lengths? Read the <Link href="/blog/choose-iptv-plan/">plan length guide</Link></span></li>
              </ul>
            </div>
            <div className="media-frame media-frame--soft">
              <Image
                src="/images/player/nm-netflix-movies.webp"
                alt="Nomad IPTV player showing a shelf of movie covers with ratings next to the category list"
                width={1920}
                height={953}
                sizes="(max-width: 900px) 100vw, 540px"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Devices */}
      <section className="section section--alt" aria-labelledby="devices-title">
        <div className="container">
          <SectionHead eyebrow="Devices" title="It plays on the screens you already have" id="devices-title">
            Nomad IPTV runs on [Fire TV Stick](/installation/firestick/), [Samsung](/installation/samsung-tv/) and [LG](/installation/lg-tv/) Smart TVs, [Android TV](/installation/android-tv/), Apple TV, MAG boxes, phones, tablets and computers, each with its own step-by-step guide.
          </SectionHead>
          <DeviceGrid limit={6} />
          <div className="btn-row" style={{ marginTop: 32 }}>
            <Link href="/devices/" className="btn btn--secondary">All devices <Icon name="arrow" /></Link>
            <Link href="/installation/" className="btn btn--ghost">Setup guides</Link>
          </div>
        </div>
      </section>

      {/* Reseller teaser */}
      <section className="section" aria-labelledby="resell-title">
        <div className="container">
          <div className="resell-teaser">
            <div>
              <span className="eyebrow">For resellers</span>
              <h2 id="resell-title">Run your own IPTV business on Nomad IPTV</h2>
              <p className="lead">
                Buy credits in bulk, create customer lines in your own panel and set your own retail price. One credit covers one month of one connection, and packs start at {packs[0].credits} credits for {formatMoney(packs[0].price)}.
              </p>
              <div className="btn-row">
                <Link href="/reseller/" className="btn btn--primary">Reseller program <Icon name="arrow" /></Link>
                <WhatsAppButton message={whatsappMessages.resellerDemo} variant="outline">Request a panel demo</WhatsAppButton>
              </div>
            </div>
            <ul className="resell-teaser__list">
              <li><Icon name="panel" /> <span><strong>Your own panel</strong> to create, renew and follow lines</span></li>
              <li><Icon name="coins" /> <span><strong>Credit packs</strong> from {packs[0].credits} to {packs[packs.length - 1].credits} credits</span></li>
              <li><Icon name="calc" /> <span><strong>A margin calculator</strong> on the <Link href="/reseller/">reseller page</Link></span></li>
              <li><Icon name="chat" /> <span><strong>A direct WhatsApp line</strong> to the Nomad IPTV team</span></li>
            </ul>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section section--alt" aria-labelledby="faq-title">
        <div className="container faq-split">
          <div className="faq-split__aside">
            <SectionHead eyebrow="FAQ" title="Answers before you decide" id="faq-title">
              The questions we hear most, in a few lines each. The [full FAQ](/faq/) and the [help centre](/support/) go deeper.
            </SectionHead>
            <div className="faq-foot">
              <p>Another question?</p>
              <WhatsAppButton message={whatsappMessages.general} variant="outline">Message the team</WhatsAppButton>
            </div>
          </div>
          <FaqAccordion items={homeFaq} />
        </div>
      </section>

      {/* Blog */}
      <section className="section" aria-labelledby="blog-title">
        <div className="container">
          <SectionHead eyebrow="From the blog" title="Two hands-on IPTV guides" id="blog-title">
            Two long, practical reads from the Nomad IPTV team. Browse them on the [blog](/blog/).
          </SectionHead>
          <div className="post-grid post-grid--two">
            {posts.slice(0, 2).map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Ready to watch with Nomad IPTV?"
        text="Pick a plan now, or [request a free trial](/free-trial/) and check the picture on your own TV first."
        primary={{ href: '/pricing/', label: 'See Nomad IPTV plans' }}
        whatsappMessage={whatsappMessages.freeTrial}
        whatsappLabel="Free trial on WhatsApp"
      />
    </>
  );
}
