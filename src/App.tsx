import { useEffect, useState } from 'react';
import { Rocket, Coins, Atom, Handshake, Globe, Shield, ArrowUpRightIcon } from '@phosphor-icons/react';
import { Reveal } from './components/Reveal';
import { PlayLinks, Showcase } from './components/Showcase';
import { GAME, CONTENT, type Locale, type SiteContent } from './data';
import { detectLocale, persistLocale, applyLocaleToDocument } from './i18n';

const asset = (path: string) => import.meta.env.BASE_URL + path;

const screenshots = [
  { file: 'galaxy-map-en-2026-10-31.jpg', width: 2160, height: 1620 },
  { file: 'fleet-orders-en-2026-10-31.jpg', width: 2160, height: 1620 },
  { file: 'mobile-map-en-2026-10-31.jpg', width: 828, height: 1792 },
];

function Screenshots({ t }: { t: SiteContent }) {
  return (
    <section className="section screenshots" id="screenshots">
      <SectionHeader head={t.gallery} />
      <div className="screenshot-grid">
        {screenshots.map((shot, index) => (
          <a className="screenshot" key={shot.file} href={asset('screenshots/' + shot.file)}
            target="_blank" rel="noopener noreferrer">
            <img src={asset('screenshots/' + shot.file)} alt=""
              width={shot.width} height={shot.height} loading="lazy" decoding="async" />
            <span>{t.gallery.captions[index]}<ArrowUpRightIcon aria-hidden /></span>
          </a>
        ))}
      </div>
    </section>
  );
}

function Stats({ t }: { t: SiteContent }) {
  return (
    <section className="stats">
      {t.stats.map((s, i) => (
        <Reveal key={s.label} delay={i * 0.08} className="stat">
          <div className="stat-value">{s.value}</div>
          <div className="stat-label">{s.label}</div>
        </Reveal>
      ))}
    </section>
  );
}

function SectionHeader({ head }: { head: SiteContent['features']['head'] }) {
  return (
    <Reveal className="section-head">
      <p className="kicker">{head.kicker}</p>
      <h2>{head.h2}</h2>
      {head.sub && <p className="section-sub">{head.sub}</p>}
    </Reveal>
  );
}

const featureIcons = [Rocket, Coins, Atom, Handshake, Globe, Shield];
function Features({ t }: { t: SiteContent }) {
  return (
    <section className="section" id="features">
      <SectionHeader head={t.features.head} />
      <div className="feature-grid">
        {t.features.items.map((f, i) => (
          <Reveal key={f.title} delay={(i % 3) * 0.08} className="card">
            <div className="card-icon" aria-hidden>{(() => { const Icon = featureIcons[i]; return <Icon size={26} weight="light" />; })()}</div>
            <h3>{f.title}</h3>
            <p>{f.text}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Factions({ t }: { t: SiteContent }) {
  return (
    <section className="section" id="factions">
      <SectionHeader head={t.factions.head} />
      <div className="faction-grid">
        {t.factions.items.map((f, i) => (
          <Reveal key={f.name} delay={i * 0.07} className="faction">
            <span className="faction-index" style={{ color: f.color }}>{String(i + 1).padStart(2, '0')}</span>
            <div>
              <h3>{f.name}</h3>
              <p style={{ color: f.color }}>{f.passive}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function CTA({ t }: { t: SiteContent }) {
  return (
    <section className="section cta" id="play">
      <h2>{t.cta.h2}</h2>
      <p className="section-sub">{t.cta.text}</p>
      <PlayLinks t={t} />
      <p className="install-note">{t.hero.apkNote}</p>
    </section>
  );
}

function Footer({ t }: { t: SiteContent }) {
  return (
    <footer className="footer">
      <div className="footer-brand">
        <img src={asset('brand/icon-small.png')} alt="" width={26} height={26} />
        <span>{GAME.name.toUpperCase()}</span>
      </div>
      <p>{t.footer.copyright}</p>
      <span className="footer-soon">{t.footer.soon}</span>
    </footer>
  );
}

export default function App() {
  const [locale, setLocale] = useState<Locale>(detectLocale);
  const t = CONTENT[locale];

  useEffect(() => {
    applyLocaleToDocument(locale);
  }, [locale]);

  const selectLocale = (next: Locale) => {
    persistLocale(next);
    setLocale(next);
  };

  return (
    <>
      <main>
        <Showcase t={t} locale={locale} onLocale={selectLocale} />
        <Stats t={t} />
        <Features t={t} />
        <Screenshots t={t} />
        <Factions t={t} />
        <CTA t={t} />
      </main>
      <Footer t={t} />
    </>
  );
}
