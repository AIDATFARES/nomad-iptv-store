import OrderForm from '@/components/OrderForm';
import { JsonLd, PageHero } from '@/components/ui';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'Nomad IPTV Order – Choose a Plan, Confirm on WhatsApp';
const description =
  'Nomad IPTV order page for the best IPTV subscription: choose 3, 6 or 12 months and 1 to 3 screens, name your device and confirm on WhatsApp. 50,000+ channels.';
const path = '/order/';

export const metadata = buildMetadata({ title, description, path });

export default function OrderPage() {
  const crumbs = [
    { name: 'Pricing', path: '/pricing/' },
    { name: 'Order', path },
  ];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Order"
        title="Order your Nomad IPTV plan"
        lead="Choose a plan, the number of screens and your device, and this page drafts the WhatsApp message for you. A team member then confirms the total, the payment and the activation in the chat. Want to compare first? Check the [prices](/pricing/) or read the [refund policy](/refund-policy/)."
      />
      <section className="section">
        <div className="container">
          <OrderForm />
        </div>
      </section>
    </>
  );
}
