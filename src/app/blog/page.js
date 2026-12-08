import BlogList from '@/components/BlogList';
import { CtaBand, JsonLd, PageHero } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { posts } from '@/data/blog';
import { buildMetadata, absoluteUrl } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'Nomad IPTV Blog – IPTV Plan Guide and Buffering Fixes';
const description =
  'Nomad IPTV blog with two long guides: how to choose the length and screens of the best IPTV subscription for 50,000+ channels, and how to fix IPTV buffering.';
const path = '/blog/';

export const metadata = buildMetadata({ title, description, path });

export default function BlogIndex() {
  const crumbs = [{ name: 'Blog', path }];
  const sorted = [...posts].sort((a, b) => b.date.localeCompare(a.date));
  const slim = sorted.map(({ slug, title: t, description: d, category, date, readMinutes, image }) => ({ slug, title: t, description: d, category, date, readMinutes, image }));
  return (
    <>
      <JsonLd
        data={graph(
          { ...webPageLd({ path, name: title, description, type: 'CollectionPage' }), hasPart: sorted.map((p) => ({ '@id': `${absoluteUrl(`/blog/${p.slug}/`)}#article` })) },
          breadcrumbLd(crumbs),
        )}
      />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Blog"
        title="Nomad IPTV blog: two practical guides"
        lead="Two in-depth articles from the Nomad IPTV team: matching plan length and screens to your household, and tracking down what makes a stream stall. For quick answers use the [help centre](/support/)."
      />
      <section className="section">
        <div className="container">
          <BlogList posts={slim} />
        </div>
      </section>
      <CtaBand title="Want another topic covered?" text="Suggest the next article on the [contact page](/contact/)." whatsappMessage={whatsappMessages.general} />
    </>
  );
}
