import { useRef, useState, type KeyboardEvent } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ATS_SCREENS, screenSrc, screenSrcSet } from '../../../data/prifabAts';

/**
 * Screenshot gallery: real PriFab ATS screens from the product pack, with
 * fictional demo data. A tab list chooses the screen (arrow keys, Home and
 * End move between tabs); only the selected image is rendered, so the others
 * are not downloaded until they are asked for.
 */
export default function AtsScreens() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const screen = ATS_SCREENS[active];

  const focusTab = (i: number) => {
    const next = (i + ATS_SCREENS.length) % ATS_SCREENS.length;
    setActive(next);
    tabs.current[next]?.focus();
  };

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const keys: Record<string, number> = { ArrowRight: i + 1, ArrowDown: i + 1, ArrowLeft: i - 1, ArrowUp: i - 1, Home: 0, End: ATS_SCREENS.length - 1 };
    if (e.key in keys) {
      e.preventDefault();
      focusTab(keys[e.key]);
    }
  };

  return (
    <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:gap-10">
      <div role="tablist" aria-label="PriFab ATS screens" aria-orientation="vertical" className="flex flex-wrap gap-2 lg:col-span-3 lg:flex-col lg:gap-1">
        {ATS_SCREENS.map((s, i) => {
          const selected = i === active;
          return (
            <button
              key={s.id}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              id={`ats-tab-${s.id}`}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls="ats-screen-panel"
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(i)}
              onKeyDown={(e) => onKeyDown(e, i)}
              className={`min-h-[44px] rounded border px-4 py-2 text-left text-[0.95rem] font-medium transition-colors lg:w-full ${
                selected ? 'border-ink-900 bg-ink-900 text-white' : 'border-line bg-white text-ink-700 hover:border-ink-400 hover:text-ink-900'
              }`}
            >
              {s.label}
            </button>
          );
        })}
      </div>

      <div id="ats-screen-panel" role="tabpanel" aria-labelledby={`ats-tab-${screen.id}`} className="min-w-0 lg:col-span-9">
        <figure>
          <div className="overflow-hidden rounded border border-line bg-white shadow-panel">
            <img
              key={screen.id}
              src={screenSrc(screen.id, 1600)}
              srcSet={screenSrcSet(screen.id)}
              sizes="(min-width: 1280px) 900px, (min-width: 1024px) 70vw, 100vw"
              width={screen.width}
              height={screen.height}
              alt={screen.alt}
              loading="lazy"
              decoding="async"
              className="block h-auto w-full"
            />
          </div>
          <figcaption className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
            <span>
              <span className="block font-semibold text-ink-900">{screen.title}</span>
              <span className="mt-1 block text-[0.95rem] leading-relaxed text-ink-600">{screen.caption}</span>
              <span className="mt-1 block text-xs text-ink-500">Screenshot of PriFab ATS with fictional demo data.</span>
            </span>
            <a href={screenSrc(screen.id, 1600)} target="_blank" rel="noopener noreferrer" className="link-arrow shrink-0 text-sm">
              Open full size
              <span className="sr-only">: {screen.title} (opens in a new tab)</span>
              <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </a>
          </figcaption>
        </figure>
      </div>
    </div>
  );
}
