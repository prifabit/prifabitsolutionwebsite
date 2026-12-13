import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, MonitorSmartphone } from 'lucide-react';
import ButtonLink from '../ui/ButtonLink';
import ProductScreenshot from '../products/ProductScreenshot';
import { demoLabel, type Product } from '../../data/products';

/**
 * Homepage product showcase: one tab per lead product (user-controlled, no
 * autoplay). Screens are genuine product screenshots with demo data. A
 * product without approved screenshots shows its capabilities instead; no
 * screen is ever drawn or mocked up.
 */
export default function ProductTabs({ products }: { products: Product[] }) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKey = (e: React.KeyboardEvent, i: number) => {
    let next = -1;
    if (e.key === 'ArrowRight') next = (i + 1) % products.length;
    else if (e.key === 'ArrowLeft') next = (i - 1 + products.length) % products.length;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = products.length - 1;
    if (next < 0) return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <div data-product-tabs="">
      <div role="tablist" aria-label="PriFab products" className="scroller -mx-5 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:px-0">
        {products.map((p, i) => (
          <button
            key={p.id}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            role="tab"
            id={`ptab-${p.id}`}
            aria-selected={i === active}
            aria-controls={`ppanel-${p.id}`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            onKeyDown={(e) => onKey(e, i)}
            className={`flex-none rounded-full border px-4 py-2.5 text-sm font-semibold transition-colors duration-200 ${
              i === active ? 'border-brand-500 bg-brand-500 text-ink-900' : 'border-white/20 text-white/80 hover:border-white/60 hover:text-white'
            }`}
          >
            {p.name}
          </button>
        ))}
      </div>
      {products.map((p, i) => (
        <div
          key={p.id}
          role="tabpanel"
          id={`ppanel-${p.id}`}
          aria-labelledby={`ptab-${p.id}`}
          hidden={i !== active}
          className={`mt-10 items-center gap-10 lg:grid-cols-12 lg:gap-14 ${i === active ? 'grid' : 'hidden'}`}
        >
          <div className="lg:col-span-4">
            <p className="inline-flex items-center gap-2 rounded-full border border-leaf-300/40 bg-leaf-500/10 px-3 py-1 text-xs font-semibold text-leaf-300">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-leaf-300" />
              Available · demo on request
            </p>
            <p className="mt-4 text-sm font-semibold text-brand-300">{p.tagline}</p>
            <h3 className="mt-2 text-3xl font-semibold tracking-tight text-white">{p.name}</h3>
            <p className="mt-4 leading-relaxed text-ink-300">{p.description}</p>
            <ul className="mt-6 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
              {p.features.slice(0, 5).map((f) => (
                <li key={f} className="flex gap-2.5 text-[0.95rem] text-white/90">
                  <Check aria-hidden="true" className="mt-0.5 h-4 w-4 flex-none text-leaf-300" strokeWidth={2.5} />
                  {f}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <ButtonLink to={`/contact?service=${p.enquiry}`} variant="brand" track={`home-product-${p.id}`} className="btn-lift whitespace-normal text-left">
                {demoLabel(p)}
              </ButtonLink>
              <Link to={`/products#${p.id}`} className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-300 hover:text-white">
                Product details <span className="sr-only">for {p.name}</span>
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </div>
          </div>
          <div className="lg:col-span-8">
            <ProductStage product={p} eager={false} />
          </div>
        </div>
      ))}
    </div>
  );
}

function ProductStage({ product: p, eager }: { product: Product; eager: boolean }) {
  const hero = p.showcase?.hero;
  const mobile = p.showcase?.screens?.find((s) => s.device === 'mobile');
  const second = p.showcase?.screens?.find((s) => s.device !== 'mobile');
  // Thumbnails under the main screen: mobile screens first, then other desktop screens.
  const mobiles = (p.showcase?.screens ?? []).filter((s) => s.device === 'mobile');
  const more = (mobiles.length > 0 ? mobiles : (p.showcase?.screens ?? []).filter((s) => s.device !== 'mobile' && s !== second)).slice(0, 3);
  if (!hero) {
    return (
      <div className="relative overflow-hidden rounded-card border border-white/10 bg-gradient-to-br from-ink-800 to-ink-900 p-8 sm:p-10">
        <div aria-hidden="true" className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-brand-500/15 blur-2xl" />
        <MonitorSmartphone aria-hidden="true" className="h-10 w-10 text-brand-300" strokeWidth={1.5} />
        <p className="mt-5 text-xl font-semibold text-white">What {p.name} covers</p>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {p.features.map((f) => (
            <li key={f} className="rounded border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white/85">
              {f}
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-ink-400">Screens are shown in a live demo.</p>
      </div>
    );
  }
  return (
    <figure className={`relative pb-6 pr-0 ${(mobile && mobiles.length === 0) || (!mobile && second) ? 'sm:pr-16' : ''}`}>
      <div className="overflow-hidden rounded-card border border-white/10 bg-ink-800 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.6)]">
        <div aria-hidden="true" className="flex items-center gap-1.5 border-b border-white/10 px-4 py-2.5">
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
        </div>
        <ProductScreenshot screen={hero} sizes="(min-width: 1024px) 52vw, 92vw" eager={eager} className="rounded-none border-0" />
      </div>
      {mobile && mobiles.length === 0 ? (
        <div className="absolute -bottom-2 right-0 hidden w-[24%] max-w-[180px] overflow-hidden rounded-[18px] border-4 border-ink-700 bg-ink-900 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.7)] sm:block">
          <ProductScreenshot screen={mobile} sizes="180px" className="rounded-none border-0" />
        </div>
      ) : second ? (
        <div className="absolute -bottom-2 right-0 hidden w-[42%] overflow-hidden rounded-card border border-white/15 bg-ink-900 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.7)] sm:block">
          <ProductScreenshot screen={second} sizes="320px" className="rounded-none border-0" />
        </div>
      ) : null}
      <figcaption className="mt-4 text-sm text-ink-400">{hero.caption}</figcaption>
      {more.length > 0 && (
        <ul className="mt-6 grid grid-cols-3 gap-3 sm:gap-4" aria-label={`More screens from ${p.name}`}>
          {more.map((s) => (
            <li key={s.src}>
              <div className={`overflow-hidden border border-white/10 bg-ink-900 ${s.device === 'mobile' ? 'mx-auto max-w-[9.5rem] rounded-[14px]' : 'rounded'}`}>
                <ProductScreenshot screen={s} sizes={s.device === 'mobile' ? '152px' : '(min-width: 1024px) 18vw, 30vw'} className={`rounded-none border-0 ${s.device === 'mobile' ? 'aspect-[9/16] object-cover object-top' : ''}`} />
              </div>
              <p className="mt-2 text-xs leading-snug text-ink-300">{s.caption}</p>
            </li>
          ))}
        </ul>
      )}
    </figure>
  );
}
