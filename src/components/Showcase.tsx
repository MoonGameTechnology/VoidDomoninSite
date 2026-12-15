import { useEffect, useRef, useState } from 'react';
import {
  AndroidLogoIcon, CaretDownIcon, CaretLeftIcon, CaretRightIcon,
  CheckIcon, GlobeIcon, ListIcon, XIcon,
} from '@phosphor-icons/react';
import { GAME, type Locale, type SiteContent } from '../data';
import { LOCALES, LOCALE_LABEL, LOCALE_NAME } from '../i18n';

const brand = import.meta.env.BASE_URL + 'brand/';

interface ShowcaseProps {
  t: SiteContent;
  locale: Locale;
  onLocale: (locale: Locale) => void;
}

export function PlayLinks({ t }: { t: SiteContent }) {
  return (
    <div className="hero-actions">
      <a className="btn btn-primary" href={GAME.browserUrl} target="_blank" rel="noopener noreferrer">
        {t.hero.browser}<GlobeIcon aria-hidden />
      </a>
      <a className="btn btn-ghost" href={GAME.apkUrl}>
        {t.hero.download}<AndroidLogoIcon weight="fill" aria-hidden />
      </a>
    </div>
  );
}

interface Scenes {
  active: number;
  select: (scene: number) => void;
}

function Navigation({ t, locale, onLocale, active, select }: ShowcaseProps & Scenes) {
  const [open, setOpen] = useState<'language' | 'menu' | null>(null);
  const header = useRef<HTMLElement>(null);
  const langToggle = useRef<HTMLButtonElement>(null);
  const menuToggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const dismiss = (e: Event) => {
      if (!header.current?.contains(e.target as Node)) setOpen(null);
    };
    const closeOnEscape = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      (open === 'language' ? langToggle : menuToggle).current?.focus();
      setOpen(null);
    };
    document.addEventListener('pointerdown', dismiss);
    document.addEventListener('focusin', dismiss);
    document.addEventListener('keydown', closeOnEscape);
    return () => {
      document.removeEventListener('pointerdown', dismiss);
      document.removeEventListener('focusin', dismiss);
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, [open]);

  const links = (
    <>
      <a href="#features">{t.nav.features}</a>
      <a href="#screenshots">{t.nav.screenshots}</a>
      <a href="#factions">{t.nav.factions}</a>
    </>
  );

  return (
    <header className="nav" ref={header}>
      <a className="brand" href="#top" onClick={() => { setOpen(null); select(0); }}>
        <img src={brand + 'icon-small.png'} alt="" width="50" height="50" />
        {GAME.name.toUpperCase()}
      </a>
      <nav className="nav-links" onClick={() => setOpen(null)}>{links}</nav>
      <div className="language">
        <button type="button" className="language-toggle" ref={langToggle}
          aria-expanded={open === 'language'} aria-label={t.nav.language}
          onClick={() => setOpen(open === 'language' ? null : 'language')}>
          <GlobeIcon aria-hidden />{LOCALE_LABEL[locale]}<CaretDownIcon aria-hidden />
        </button>
        {open === 'language' && (
          <div className="dropdown">
            {LOCALES.map(l => (
              <button type="button" key={l} lang={l} aria-pressed={l === locale}
                onClick={() => { onLocale(l); setOpen(null); langToggle.current?.focus(); }}>
                {LOCALE_NAME[l]}{l === locale && <CheckIcon aria-hidden />}
              </button>
            ))}
          </div>
        )}
      </div>
      <button className="menu-toggle" type="button" ref={menuToggle}
        aria-expanded={open === 'menu'} aria-label={t.nav.menu}
        onClick={() => setOpen(open === 'menu' ? null : 'menu')}>
        {open === 'menu' ? <XIcon aria-hidden /> : <ListIcon aria-hidden />}
      </button>
      {open === 'menu' && (
        <nav className="mobile-links dropdown" onClick={() => setOpen(null)}>
          {links}
          <div className="mobile-scenes">
            {t.hero.scenes.map(({ name }, i) => (
              <button type="button" key={i} aria-pressed={active === i}
                onClick={() => { select(i); menuToggle.current?.focus(); }}>
                {name}{active === i && <CheckIcon aria-hidden />}
              </button>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}

const portrait = '(max-width: 700px) and (orientation: portrait)';

function MapScene() {
  return (
    <div className="map-scene" aria-hidden>
      <picture>
        <source media={portrait} srcSet={brand + 'map-phone.webp'} />
        <img fetchPriority="high" src={brand + 'map-wide.webp'} alt="" />
      </picture>
      <img className="flagship" src={brand + 'flagship.webp'} alt="" />
    </div>
  );
}

export function Showcase(props: ShowcaseProps) {
  const { hero } = props.t;
  const [active, select] = useState(0);
  const illustration = active === 1 ? 'fleet' : 'diplomacy';
  const touch = useRef<Pick<Touch, 'clientX' | 'clientY'> | null>(null);
  const move = (delta: number) => select(i => (i + delta + hero.scenes.length) % hero.scenes.length);

  return (
    <section className="hero" id="top" aria-labelledby="title">
      <Navigation {...props} active={active} select={select} />
      <div className="scene" key={active}
        onTouchStart={e => { touch.current = e.touches.length === 1 ? e.touches[0] : null; }}
        onTouchCancel={() => { touch.current = null; }}
        onTouchEnd={e => {
          if (!touch.current) return;
          const dx = e.changedTouches[0].clientX - touch.current.clientX;
          const dy = e.changedTouches[0].clientY - touch.current.clientY;
          touch.current = null;
          if (Math.abs(dx) > Math.max(50, Math.abs(dy) * 1.5)) move(dx > 0 ? -1 : 1);
        }}>
        {active === 0 ? <MapScene /> : (
          <picture>
            <source media={portrait} srcSet={brand + illustration + '-phone.webp'} />
            <img className="illustration" src={brand + illustration + '.webp'} alt="" />
          </picture>
        )}
      </div>
      <div className="hero-heading">
        <h1 id="title"><img src={brand + 'wordmark.webp'} width="2102" height="238" alt={GAME.name} /></h1>
        <p aria-live="polite" aria-atomic="true">{hero.scenes[active].title}</p>
      </div>
      <div className="hero-play">
        <PlayLinks t={props.t} />
        <p className="hero-note">{hero.modeNote}</p>
      </div>
      <div className="scene-bar" role="group" aria-label={hero.label}
        onKeyDown={e => {
          if (e.key === 'ArrowLeft') move(-1);
          if (e.key === 'ArrowRight') move(1);
        }}>
        {hero.scenes.map(({ name }, i) => (
          <button type="button" key={i} aria-pressed={active === i} onClick={() => select(i)}>
            <span aria-hidden>0{i + 1}</span>{name}
          </button>
        ))}
        <div className="scene-arrows">
          <button type="button" aria-label={hero.previous} onClick={() => move(-1)}><CaretLeftIcon aria-hidden /></button>
          <button type="button" aria-label={hero.next} onClick={() => move(1)}><CaretRightIcon aria-hidden /></button>
        </div>
      </div>
    </section>
  );
}
