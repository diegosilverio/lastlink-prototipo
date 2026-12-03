// S00 · Landing — réplica da landing atual (www.lastlink.com), step 0 da referência.
// Mantida como referência, sem alterações de estrutura; a logo é a oficial em branco. Só os CTAs levam ao fluxo do protótipo.
// Todo o texto vem de ./landing/content.ts (pessoas, fotos e marcas de terceiros são placeholders).
import { useEffect, useState, type ReactNode } from 'react';
import { Link } from 'react-router';
import { ArrowRight, Check, Minus, Plus, MessageCircle } from 'lucide-react';
import { useApp } from '../state/store';
import { fee, formatBRL } from '../state/money';
import * as C from './landing/content';
import { Logo } from '../ui/Logo';
import '../landing.css';

function Wordmark() {
  return (
    <Link to="/" className="ll-wordmark" aria-label="Lastlink, início">
      <Logo tone="white" height={24} />
    </Link>
  );
}

function Cta({ children, outline, size }: { children: ReactNode; outline?: boolean; size?: 'sm' }) {
  return (
    <Link to="/criar-conta" className={`ll-btn ${outline ? 'll-btn--outline' : 'll-btn--green'} ${size === 'sm' ? 'll-btn--sm' : ''}`}>
      {children}
    </Link>
  );
}

function Photo({ seed, label, className = '' }: { seed: number; label: string; className?: string }) {
  return <div className={`ll-photo ${className}`} style={{ ['--h' as string]: `${(seed * 47) % 360}` }} role="img" aria-label={`${label} (foto ilustrativa)`} />;
}

function Hero() {
  return (
    <section className="ll-hero">
      <div className="ll-wrap ll-hero__grid">
        <div>
          <h1 className="ll-h1">{C.hero.title}</h1>
          <p className="ll-hero__sub">{C.hero.sub}</p>
          <div style={{ marginTop: 36 }}>
            <Cta>
              {C.hero.cta} <ArrowRight size={18} aria-hidden />
            </Cta>
          </div>
        </div>
        <div className="ll-mosaic" aria-hidden>
          <Photo seed={1} label="Celular com notificações de venda" className="ll-mosaic__a" />
          <div className="ll-card ll-mosaic__b">
            <p className="ll-card__meta">
              <span className="ll-avatar-sm" /> Checkout de <strong>{C.hero.checkout.seller}</strong>
            </p>
            <p className="ll-eyebrow-sm">{C.hero.checkout.tag}</p>
            <p className="ll-card__line">{C.hero.checkout.product}</p>
            <p className="ll-card__price">{C.hero.checkout.price}</p>
            <div className="ll-seg">
              <span className="on">Pix</span>
              <span>Cartão</span>
            </div>
            <span className="ll-pay">Efetuar pagamento</span>
          </div>
          <div className="ll-card ll-mosaic__c">
            <p className="ll-eyebrow-sm">VOCÊ · DINHEIRO NA CONTA</p>
            <p className="ll-small-muted">Saldo disponível</p>
            <p className="ll-card__big">{C.hero.saldo}</p>
          </div>
          <Photo seed={5} label="Produtor sorrindo" className="ll-mosaic__d" />
          <div className="ll-card ll-mosaic__e">
            <p className="ll-eyebrow-sm">SEU CLIENTE · ACESSO LIBERADO</p>
            {C.hero.access.map((a) => (
              <p key={a} className="ll-access">
                <Check size={14} /> {a}
              </p>
            ))}
          </div>
        </div>
      </div>
      <div className="ll-wrap ll-investors">
        <span className="ll-small-muted">{C.investors.label}</span>
        {C.investors.names.map((n) => (
          <span key={n} className="ll-investor">
            {n}
          </span>
        ))}
      </div>
    </section>
  );
}

function Promo() {
  return (
    <section className="ll-section ll-section--tight">
      <div className="ll-wrap">
        <div className="ll-promo">
          <p className="ll-promo__eyebrow">{C.promo.eyebrow}</p>
          <h2 className="ll-promo__title">{C.promo.title}</h2>
          <a href="#precos" className="ll-btn ll-btn--outline">
            {C.promo.cta}
          </a>
        </div>
      </div>
    </section>
  );
}

function Creators() {
  const list = [...C.creators.people, ...C.creators.people];
  return (
    <section className="ll-section" id="para-quem">
      <div className="ll-wrap ll-center">
        <p className="ll-kicker">
          <span className="ll-faces" aria-hidden>
            {[1, 2, 3, 4].map((i) => (
              <Photo key={i} seed={i * 3} label="" className="ll-face" />
            ))}
          </span>
          {C.creators.kicker}
        </p>
        <h2 className="ll-h2 ll-h2--center">
          {C.creators.titleA}
          <span className="ll-green">{C.creators.titleB}</span>.
        </h2>
      </div>
      <div className="ll-marquee" aria-label="Produtores que usam a Lastlink (placeholders)">
        <div className="ll-marquee__track">
          {list.map(([name, niche], i) => (
            <figure key={i} className="ll-creator">
              <Photo seed={i + 2} label={name} className="ll-creator__img" />
              <figcaption>
                <strong>{name}</strong>
                <span>{niche}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function Platform() {
  const [tab, setTab] = useState(0);
  const t = C.platform.tabs[tab];
  return (
    <section className="ll-section" id="produto">
      <div className="ll-wrap ll-center">
        <p className="ll-eyebrow">{C.platform.eyebrow}</p>
        <h2 className="ll-h2 ll-h2--center">
          {C.platform.titleA}
          <span className="ll-green">{C.platform.titleB}</span>.
        </h2>
        <div className="ll-tabs" role="tablist" aria-label="Recursos da plataforma">
          {C.platform.tabs.map((x, i) => (
            <button key={x.id} type="button" role="tab" aria-selected={i === tab} className="ll-tab" onClick={() => setTab(i)}>
              {x.id}
            </button>
          ))}
        </div>
        <div className="ll-panel" role="tabpanel">
          <p className="ll-eyebrow-sm">{t.id.toUpperCase()}</p>
          <h3 className="ll-h3">{t.title}</h3>
          <p className="ll-muted ll-panel__text">{t.text}</p>
          <div className="ll-panel__shot" aria-hidden>
            <div className="ll-shot ll-shot--desk">
              <div className="ll-shot__hero" />
              <div className="ll-shot__row">
                <span />
                <span />
              </div>
              <div className="ll-shot__row">
                <span />
                <span />
              </div>
            </div>
            <div className="ll-shot ll-shot--mobile">
              <div className="ll-shot__hero" />
              <div className="ll-shot__row">
                <span />
              </div>
              <div className="ll-shot__row">
                <span />
              </div>
              <div className="ll-shot__btn" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Support() {
  return (
    <section className="ll-section ll-light">
      <div className="ll-wrap">
        <p className="ll-eyebrow">{C.support.eyebrow}</p>
        <h2 className="ll-h2" style={{ maxWidth: 660 }}>
          {C.support.title}
        </h2>
        <div className="ll-support">
          <div className="ll-support__list">
            {C.support.items.map(([t, d]) => (
              <div key={t} className="ll-support__item">
                <p className="ll-strong">{t}</p>
                <p className="ll-muted-dark">{d}</p>
              </div>
            ))}
            <a href="#faq" className="ll-strong ll-link-dark">
              {C.support.faqLink}
            </a>
          </div>
          <div className="ll-support__media">
            <Photo seed={9} label="Evento Lastlink" className="ll-support__photo" />
            <blockquote className="ll-quote">
              <p>“{C.support.quote}”</p>
              <footer>
                <strong>{C.support.quoteBy[0]}</strong>
                <span>{C.support.quoteBy[1]}</span>
              </footer>
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  );
}

function Journey() {
  const [lvl, setLvl] = useState(0);
  return (
    <section className="ll-section">
      <div className="ll-wrap">
        <p className="ll-eyebrow">{C.journey.eyebrow}</p>
        <h2 className="ll-h2">{C.journey.title}</h2>
        <p className="ll-muted ll-lead">{C.journey.text}</p>
        <div className="ll-level">
          <div className="ll-level__mark" aria-hidden>
            <span />
          </div>
          <div>
            <p className="ll-level__name">{C.journey.levelNames[lvl]}</p>
            <p className="ll-level__range">{lvl === 0 ? 'Até R$ 10 mil em vendas' : `A partir de ${C.journey.levels[lvl]} em vendas`}</p>
          </div>
        </div>
        <div className="ll-steps" role="tablist" aria-label="Marcos da jornada">
          {C.journey.levels.map((l, i) => (
            <button key={l} type="button" role="tab" aria-selected={i === lvl} className={`ll-step ${i <= lvl ? 'on' : ''}`} onClick={() => setLvl(i)}>
              <span className="ll-step__dot" aria-hidden />
              {l.toUpperCase()}
            </button>
          ))}
        </div>
        <p className="ll-club-bracket">{C.journey.clubTitle}</p>
        <div className="ll-center ll-club">
          <h3 className="ll-h2">{C.journey.clubTitle}</h3>
          <p className="ll-muted">{C.journey.clubText}</p>
        </div>
      </div>
      <div className="ll-gallery" aria-hidden>
        {[0, 1].map((row) => (
          <div key={row} className="ll-gallery__row">
            {Array.from({ length: 7 }, (_, i) => (
              <Photo key={i} seed={row * 7 + i + 11} label="" className="ll-gallery__img" />
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

function Pricing() {
  const [v, setV] = useState(997);
  const f = fee(v);
  return (
    <section className="ll-section ll-light" id="precos">
      <div className="ll-wrap">
        <p className="ll-eyebrow">{C.pricing.eyebrow}</p>
        <h2 className="ll-h2">{C.pricing.title}</h2>
        <p className="ll-muted-dark ll-lead">{C.pricing.sub}</p>
        <div className="ll-price-grid">
          <div className="ll-price">
            <p>
              <span className="ll-price__rate">{C.pricing.rate}</span> <span className="ll-price__fixed">{C.pricing.fixed}</span>
            </p>
            <p className="ll-price__per">{C.pricing.per}</p>
            <ul className="ll-price__list">
              {C.pricing.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
            <div className="ll-center" style={{ marginTop: 'auto' }}>
              <Cta>{C.pricing.cta}</Cta>
            </div>
          </div>
          <div className="ll-calc">
            <p className="ll-strong" style={{ fontSize: 17 }}>
              {C.pricing.calcTitle}
            </p>
            <p className="ll-muted-dark">{C.pricing.calcSub}</p>
            <label htmlFor="ll-valor" className="ll-calc__label">
              Valor da venda
            </label>
            <div className="ll-calc__input">
              <span>R$</span>
              <input id="ll-valor" inputMode="numeric" value={v} onChange={(e) => setV(Math.min(50000, Number(e.target.value.replace(/\D/g, '')) || 0))} />
            </div>
            <input type="range" min={10} max={5000} step={1} value={Math.min(v, 5000)} onChange={(e) => setV(Number(e.target.value))} aria-label="Ajustar valor da venda" className="ll-range" />
            <dl className="ll-calc__rows">
              <div>
                <dt>Sua venda</dt>
                <dd>{formatBRL(v)}</dd>
              </div>
              <div>
                <dt>Taxa de 6,99%</dt>
                <dd>− {formatBRL(f.pct)}</dd>
              </div>
              <div>
                <dt>Fixo por venda</dt>
                <dd>− {formatBRL(f.fixed)}</dd>
              </div>
            </dl>
            <div className="ll-calc__total">
              <span className="ll-muted-dark">Você recebe</span>
              <strong>{formatBRL(f.net)}</strong>
            </div>
          </div>
        </div>
        <div className="ll-enterprise">
          <div className="ll-enterprise__head">
            <div>
              <p className="ll-strong" style={{ fontSize: 20 }}>
                {C.enterprise.title}
              </p>
              <p className="ll-muted-dark">{C.enterprise.sub}</p>
            </div>
            <a href="#precos" className="ll-btn ll-btn--outline-dark">
              {C.enterprise.cta}
            </a>
          </div>
          <div className="ll-enterprise__cols">
            {C.enterprise.cols.map(([b, t]) => (
              <p key={b} className="ll-muted-dark">
                <strong className="ll-strong">{b}</strong> {t}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Solutions() {
  const [tab, setTab] = useState(0);
  const t = C.solutions.tabs[tab];
  return (
    <section className="ll-section">
      <div className="ll-wrap">
        <p className="ll-eyebrow">{C.solutions.eyebrow}</p>
        <h2 className="ll-h2" style={{ maxWidth: 640 }}>
          {C.solutions.title}
        </h2>
        <p className="ll-muted ll-lead">{C.solutions.text}</p>
        <div className="ll-tabs ll-tabs--left" role="tablist" aria-label="Soluções">
          {C.solutions.tabs.map((x, i) => (
            <button key={x.id} type="button" role="tab" aria-selected={i === tab} className="ll-tab" onClick={() => setTab(i)}>
              {x.id}
            </button>
          ))}
        </div>
        <div className="ll-solution" role="tabpanel">
          <div className="ll-solution__text">
            <h3 className="ll-h3">{t.title}</h3>
            <ul className="ll-price__list">
              {t.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </div>
          <div className="ll-solution__art" aria-hidden>
            <div className="ll-phone">
              <span className="ll-phone__check">
                <Check size={28} />
              </span>
            </div>
            <span className="ll-bubble ll-bubble--1" />
            <span className="ll-bubble ll-bubble--2" />
            <span className="ll-bubble ll-bubble--3" />
          </div>
        </div>
      </div>
    </section>
  );
}

function Faq() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section className="ll-section ll-light" id="faq">
      <div className="ll-wrap">
        <p className="ll-eyebrow">{C.faq.eyebrow}</p>
        <h2 className="ll-h2" style={{ maxWidth: 680 }}>
          {C.faq.title}
        </h2>
        <div className="ll-faq">
          {C.faq.items.map(([q, a], i) => (
            <div key={q} className="ll-faq__item">
              <button type="button" className="ll-faq__q" aria-expanded={open === i} aria-controls={`ll-faq-${i}`} onClick={() => setOpen(open === i ? null : i)}>
                {q}
                {open === i ? <Minus size={20} aria-hidden /> : <Plus size={20} aria-hidden />}
              </button>
              {open === i && (
                <p id={`ll-faq-${i}`} className="ll-faq__a">
                  {a}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Press() {
  return (
    <section className="ll-section">
      <div className="ll-wrap">
        <h2 className="ll-h2">{C.press.title}</h2>
        <div className="ll-press">
          {C.press.items.map((p) => (
            <article key={p.outlet} className="ll-press__card">
              <p className="ll-press__outlet">{p.outlet}</p>
              <p className="ll-muted">{p.headline}</p>
              <a href="#produto" className="ll-green ll-press__link">
                Ler artigo →
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="ll-final">
      <div className="ll-wrap ll-center">
        <h2 className="ll-h2 ll-h2--center" style={{ maxWidth: 760 }}>
          {C.finalCta.title}
        </h2>
        <div style={{ marginTop: 28 }}>
          <Cta>{C.finalCta.cta}</Cta>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="ll-footer">
      <div className="ll-wrap">
        <div className="ll-footer__grid">
          <div>
            <Wordmark />
            {C.footer.company.map((l) => (
              <p key={l} className="ll-small-muted" style={{ marginTop: 8 }}>
                {l}
              </p>
            ))}
            <p className="ll-footer__h" style={{ marginTop: 40 }}>
              {C.footer.app.toUpperCase()}
            </p>
            <div className="ll-store">App Store</div>
            <div className="ll-store">Google Play</div>
          </div>
          {C.footer.cols.map(([h, links]) => (
            <nav key={h} aria-label={h}>
              <p className="ll-footer__h">{h.toUpperCase()}</p>
              {links.map((l) => (
                <a key={l} href="#produto" className="ll-footer__link">
                  {l}
                </a>
              ))}
            </nav>
          ))}
        </div>
        <p className="ll-small-muted ll-footer__social">{C.footer.social}</p>
      </div>
    </footer>
  );
}

export function S00Landing() {
  const account = useApp((s) => s.account);
  const lastRoute = useApp((s) => s.lastRoute);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  // "Entrar" retoma a sessão do protótipo, se houver.
  const entrar = account ? (lastRoute ?? '/painel') : '/criar-conta';

  return (
    <div className="ll">
      <header className={`ll-nav ${scrolled ? 'll-nav--solid' : ''}`}>
        <div className="ll-wrap ll-nav__inner">
          <nav className="ll-nav__links" aria-label="Principal">
            {C.nav.map((n, i) => (
              <a key={n} href={['#produto', '#para-quem', '#precos'][i]}>
                {n}
              </a>
            ))}
          </nav>
          <Wordmark />
          <div className="ll-nav__actions">
            <Link to={entrar} className="ll-btn ll-btn--outline ll-btn--sm">
              Entrar
            </Link>
            <Link to="/criar-conta" className={`ll-btn ll-btn--sm ${scrolled ? 'll-btn--green' : 'll-btn--outline'}`}>
              Criar conta grátis
            </Link>
          </div>
        </div>
      </header>
      <main>
        <Hero />
        <Promo />
        <Creators />
        <Platform />
        <Support />
        <Journey />
        <Pricing />
        <Solutions />
        <Faq />
        <Press />
        <FinalCta />
      </main>
      <Footer />
      <a href="#faq" className="ll-chat" aria-label="Falar com o suporte">
        <MessageCircle size={22} aria-hidden />
      </a>
    </div>
  );
}
