import Image from 'next/image';
import Link from 'next/link';

const count = 22;
const order = [5, 12, 0, 17, 8, 20, 2, 14, 9, 21, 4, 16, 1, 19, 7, 13, 10, 3, 18, 6, 11, 15];
const posters = order.slice(0, count).map((i) => ({ src: `/images/posters/nm-poster-${String(i + 1).padStart(2, '0')}.webp`, n: i + 1 }));
const rows = [posters.slice(0, 11), posters.slice(11)];

/**
 * Two rows of small movie and series posters that slide sideways in opposite directions. Each row is rendered twice
 * for an endless loop (the copy is hidden from assistive tech). Hover pauses it; reduced motion stops it (nm.css).
 */
export default function PosterMarquee() {
  return (
    <div className="marquee" role="region" aria-label="A sample of the movies and series in the on-demand library">
      <div className="marquee__head">
        <p className="marquee__title"><span className="marquee__badge">VOD</span> 200,000+ movies and series, whenever you want them</p>
        <Link href="/features/" className="marquee__link">What is included</Link>
      </div>
      {rows.map((row, r) => (
        <div key={r} className={`marquee__row${r ? ' marquee__row--reverse' : ''}`}>
          <ul className="marquee__track">
            {[0, 1].map((copy) =>
              row.map((p) => (
                <li key={`${copy}-${p.src}`} aria-hidden={copy ? 'true' : undefined}>
                  <Image src={p.src} alt={copy ? '' : `Movie or series cover ${p.n} from the on-demand library`} width={120} height={180} sizes="120px" loading="lazy" unoptimized />
                </li>
              )),
            )}
          </ul>
        </div>
      ))}
    </div>
  );
}
