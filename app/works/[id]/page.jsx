import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getAllPaintings, getPainting } from '@/lib/paintings';

export async function generateStaticParams() {
  const paintings = await getAllPaintings();
  return paintings.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const p = await getPainting(id);
  if (!p) return { title: 'Not found' };
  return {
    title: `${p.name ?? p.id} — Le Viet Trung`,
    description: p.description ?? undefined,
  };
}

export default async function WorkPage({ params }) {
  const { id } = await params;
  const painting = await getPainting(id);
  if (!painting) notFound();

  return (
    <>
      <nav>
        <Link href="/" className="logo">
          <svg viewBox="0 0 32 32" fill="none">
            <circle cx="16" cy="16" r="14" stroke="currentColor" strokeWidth="1.5" />
            <path d="M8 20 Q 12 8 16 16 T 24 14" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" />
            <circle cx="22" cy="11" r="2" fill="currentColor" />
          </svg>
          Le Viet Trung
        </Link>
        <div className="nav-links">
          <Link href="/#works">Works</Link>
          <Link href="/#about">About</Link>
          <Link href="/#contact">Contact</Link>
        </div>
      </nav>

      <main className="detail">
        <Link href="/#works" className="detail-back">← Back to works</Link>

        <div className="detail-grid">
          <div className="detail-image">
            <img src={painting.image} alt={painting.name ?? painting.id} />
          </div>

          <div className="detail-info">
            <div className="detail-id">№ {painting.id}</div>
            <h1>{painting.name ?? 'Untitled'}</h1>
            {painting.description && <p>{painting.description}</p>}

            <dl className="detail-meta">
              {painting.year && (<><dt>Year</dt><dd>{painting.year}</dd></>)}
              {painting.medium && (<><dt>Medium</dt><dd>{painting.medium}</dd></>)}
              {painting.size && (<><dt>Size</dt><dd>{painting.size}</dd></>)}
              {painting.status && (<><dt>Status</dt><dd>{painting.status}</dd></>)}
              <dt>ID</dt><dd>{painting.id}</dd>
            </dl>
          </div>
        </div>
      </main>

      <footer>
        <div>© Le Viet Trung Studio · 2026</div>
        <div>34HAIDUONG · Vietnam</div>
      </footer>
    </>
  );
}
