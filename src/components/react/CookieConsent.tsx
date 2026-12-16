import { useCallback, useEffect, useRef, useState } from 'react';

type Category = { id: string; title: string; text: string; required?: boolean };
type Config = {
  version: number;
  storageKey: string;
  title: string;
  text: string;
  policyHref: string;
  policyLabel: string;
  privacyHref: string;
  acceptLabel: string;
  rejectLabel: string;
  customizeLabel: string;
  saveLabel: string;
  categories: Category[];
};
type Choices = Record<string, boolean>;
type Saved = { version: number; choices: Choices; savedAt: string };

declare global {
  interface Window {
    mgcConsent?: { get: () => Choices | null; has: (id: string) => boolean };
  }
}

function read(key: string, version: number): Saved | null {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    const v = JSON.parse(raw) as Saved;
    return v && v.version === version ? v : null;
  } catch {
    return null;
  }
}

export default function CookieConsent({ config }: { config: Config }) {
  const { categories, storageKey, version } = config;
  const base = (value: boolean): Choices =>
    Object.fromEntries(categories.map((c) => [c.id, c.required ? true : value]));

  const [open, setOpen] = useState(false);
  const [view, setView] = useState<'banner' | 'custom'>('banner');
  const [choices, setChoices] = useState<Choices>(base(false));
  const dialogRef = useRef<HTMLDivElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  const publish = useCallback((c: Choices | null) => {
    window.mgcConsent = { get: () => c, has: (id: string) => !!c && !!c[id] };
    window.dispatchEvent(new CustomEvent('cookie-consent-change', { detail: c }));
  }, []);

  const save = useCallback(
    (c: Choices) => {
      const value: Saved = { version, choices: c, savedAt: new Date().toISOString() };
      try { localStorage.setItem(storageKey, JSON.stringify(value)); } catch { /* storage blocked */ }
      setChoices(c);
      publish(c);
      setOpen(false);
      setView('banner');
      lastFocus.current?.focus?.();
    },
    [publish, storageKey, version],
  );

  // First visit: look for a saved choice, show the banner if none.
  useEffect(() => {
    const saved = read(storageKey, version);
    if (saved) {
      setChoices({ ...base(false), ...saved.choices, ...Object.fromEntries(categories.filter((c) => c.required).map((c) => [c.id, true])) });
      publish(saved.choices);
    } else {
      publish(null);
      const t = window.setTimeout(() => setOpen(true), 700);
      return () => window.clearTimeout(t);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // "Cookie settings" links anywhere on the site.
  useEffect(() => {
    const show = () => {
      lastFocus.current = document.activeElement as HTMLElement | null;
      const saved = read(storageKey, version);
      if (saved) setChoices({ ...base(false), ...saved.choices });
      setView('custom');
      setOpen(true);
    };
    const onClick = (e: MouseEvent) => {
      if ((e.target as HTMLElement | null)?.closest('[data-cookie-settings]')) { e.preventDefault(); show(); }
    };
    window.addEventListener('open-cookie-settings', show);
    document.addEventListener('click', onClick);
    return () => {
      window.removeEventListener('open-cookie-settings', show);
      document.removeEventListener('click', onClick);
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Move focus into the panel when the customize view opens.
  useEffect(() => {
    if (open && view === 'custom') dialogRef.current?.focus();
  }, [open, view]);

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape' && view === 'custom') {
      if (read(storageKey, version)) { setOpen(false); lastFocus.current?.focus?.(); }
      else setView('banner');
    }
  };

  if (!open) return null;
  const custom = view === 'custom';

  const primary = 'inline-flex items-center justify-center rounded-md border border-gold bg-gold px-4 py-2.5 text-sm font-semibold text-ink transition hover:bg-gold-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white';
  const outline = 'inline-flex items-center justify-center rounded-md border border-white/40 bg-transparent px-4 py-2.5 text-sm font-semibold text-white transition hover:border-gold hover:text-gold-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white';

  return (
    <div
      ref={dialogRef}
      tabIndex={-1}
      role="dialog"
      aria-modal="false"
      aria-labelledby="cookie-title"
      aria-describedby="cookie-text"
      onKeyDown={onKey}
      className="surface-night-soft fixed inset-x-3 bottom-3 z-[100] max-h-[85vh] overflow-y-auto rounded-md border border-gold/40 p-5 text-white shadow-2xl outline-none sm:inset-x-auto sm:bottom-5 sm:left-5 sm:w-[26rem] sm:p-6"
      style={{ animation: 'cookie-in .45s cubic-bezier(.2,.7,.2,1) both' }}
    >
      <style>{`@keyframes cookie-in{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}@media (prefers-reduced-motion:reduce){[aria-labelledby="cookie-title"]{animation:none!important}}`}</style>
      <p className="eyebrow">Cookies</p>
      <h2 id="cookie-title" className="mt-2 text-xl font-semibold">{config.title}</h2>
      <p id="cookie-text" className="mt-2 text-sm leading-relaxed text-white/75">
        {config.text}{' '}
        <a href={config.policyHref} className="font-semibold text-gold-soft underline underline-offset-4 hover:text-white">{config.policyLabel}</a>
      </p>

      {custom && (
        <ul className="mt-5 space-y-3">
          {categories.map((c) => {
            const on = !!choices[c.id];
            return (
              <li key={c.id} className="rounded-md border border-white/15 bg-white/[0.05] p-3.5">
                <div className="flex items-center justify-between gap-4">
                  <label id={`ck-${c.id}`} className="text-sm font-semibold">{c.title}</label>
                  {c.required ? (
                    <span className="text-xs font-semibold uppercase tracking-wider text-gold-soft">Always on</span>
                  ) : (
                    <button
                      type="button"
                      role="switch"
                      aria-checked={on}
                      aria-labelledby={`ck-${c.id}`}
                      onClick={() => setChoices((p) => ({ ...p, [c.id]: !p[c.id] }))}
                      className={`relative h-6 w-11 shrink-0 rounded-full border transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${on ? 'border-gold bg-gold' : 'border-white/40 bg-white/10'}`}
                    >
                      <span className={`absolute top-0.5 h-4 w-4 rounded-full transition-all ${on ? 'left-[1.4rem] bg-ink' : 'left-1 bg-white'}`} />
                    </button>
                  )}
                </div>
                <p className="mt-1.5 text-[0.8rem] leading-relaxed text-white/65">{c.text}</p>
              </li>
            );
          })}
        </ul>
      )}

      <div className={`mt-5 flex flex-wrap gap-2.5 ${custom ? '' : 'sm:flex-nowrap'}`}>
        {custom ? (
          <>
            <button type="button" className={primary} onClick={() => save(choices)}>{config.saveLabel}</button>
            <button type="button" className={outline} onClick={() => save(base(true))}>{config.acceptLabel}</button>
            <button type="button" className={outline} onClick={() => save(base(false))}>{config.rejectLabel}</button>
          </>
        ) : (
          <>
            <button type="button" className={primary} onClick={() => save(base(true))}>{config.acceptLabel}</button>
            <button type="button" className={outline} onClick={() => save(base(false))}>{config.rejectLabel}</button>
            <button type="button" className={`${outline} w-full sm:w-auto`} onClick={() => { lastFocus.current = document.activeElement as HTMLElement; setView('custom'); }}>{config.customizeLabel}</button>
          </>
        )}
      </div>
    </div>
  );
}
