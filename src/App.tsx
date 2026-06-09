import { useEffect, useState } from "react";
import {
  ArrowRight,
  Check,
  Menu,
  X,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";
import performanceImg from "@/assets/ChatGPT Image 9 juin 2026, 23_08_29.png";
import dashboardImg from "@/assets/ChatGPT Image 9 juin 2026, 23_06_44.png";
import adminToolsImg from "@/assets/ChatGPT Image 9 juin 2026, 23_05_08.png";
import { useLanguage } from "@/i18n/LanguageProvider";
import type { Offer } from "@/i18n/translations";

function DirArrow({ className = "h-4 w-4" }: { className?: string }) {
  return <ArrowRight className={`${className} rtl:rotate-180`} />;
}

/* ------------- Reusable bits ------------- */

function Container({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1100px] px-6 ${className}`}>{children}</div>;
}

function Section({
  children,
  soft = false,
  dark = false,
  id,
  noTopPad = false,
}: {
  children: React.ReactNode;
  soft?: boolean;
  dark?: boolean;
  id?: string;
  noTopPad?: boolean;
}) {
  const bg = dark ? "bg-[#0a0a0a] text-white" : soft ? "bg-[#f5f5f7]" : "bg-white";
  const pad = noTopPad ? "pb-16 md:pb-[120px]" : "py-16 md:py-[120px]";
  return (
    <section id={id} className={`${bg} ${pad}`}>
      {children}
    </section>
  );
}

function BtnPrimary({
  children,
  href = "#contact",
}: {
  children: React.ReactNode;
  href?: string;
}) {
  return (
    <a
      href={href}
      className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-[#1a1aff] px-6 text-sm font-medium text-white transition-colors hover:bg-[#0000cc]"
    >
      {children}
    </a>
  );
}

function BtnSecondary({
  children,
  href = "#contact",
}: {
  children: React.ReactNode;
  href?: string;
}) {
  return (
    <a
      href={href}
      className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-[#e5e5e5] bg-white px-6 text-sm font-medium text-[#0a0a0a] transition-colors hover:border-[#1a1aff] hover:text-[#1a1aff]"
    >
      {children}
    </a>
  );
}

function Badge({
  children,
  accent = false,
  className = "",
}: {
  children: React.ReactNode;
  accent?: boolean;
  className?: string;
}) {
  const { isRtl } = useLanguage();
  return (
    <span
      className={`inline-flex items-center rounded-md px-2.5 py-1 font-mono text-[11px] tracking-wider ${
        isRtl ? "" : "uppercase"
      } ${accent ? "bg-[#1a1aff] text-white" : "bg-[#f0f0ff] text-[#1a1aff]"} ${className}`}
    >
      {children}
    </span>
  );
}

/* ------------- Navbar ------------- */

function Navbar({ overlay = false }: { overlay?: boolean }) {
  const { t, lang, setLang } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { label: t.nav.services, href: "#services" },
    { label: t.nav.offers, href: "#offres" },
    { label: t.nav.contact, href: "#contact" },
  ];

  const headerClass = overlay
    ? scrolled
      ? "border-b border-[#e5e5e5]/60 bg-white/75"
      : "border-b border-transparent bg-transparent"
    : scrolled
      ? "border-b border-[#e5e5e5] bg-white/90"
      : "border-b border-transparent bg-white/90";

  return (
    <header className={`sticky top-0 z-50 transition-all ${headerClass}`}>
      <Container className="flex h-16 items-center justify-between">
        <a href="#" className="text-base font-medium tracking-tight">
          pluss<span className="text-[#1a1aff]">.dev</span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm text-[#0a0a0a] transition-colors hover:text-[#1a1aff]"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <div className="flex h-8 items-center rounded-md border border-[#e5e5e5] p-0.5 text-xs">
            {(["FR", "AR"] as const).map((l) => (
              <button
                key={l}
                onClick={() => setLang(l)}
                className={`h-full rounded-[5px] px-2 transition-colors ${
                  lang === l ? "bg-[#0a0a0a] text-white" : "text-[#6b6b6b]"
                }`}
              >
                {l}
              </button>
            ))}
          </div>
          <a
            href="#contact"
            className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#1a1aff] px-4 text-xs font-medium text-white transition-colors hover:bg-[#0000cc]"
          >
            {t.nav.freeConsultation} <DirArrow className="h-3.5 w-3.5" />
          </a>
        </div>

        <button
          className="md:hidden"
          onClick={() => setOpen(!open)}
          aria-label={t.nav.toggleMenu}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </Container>

      {open && (
        <div className="border-t border-[#e5e5e5]/60 bg-white md:hidden">
          <Container className="flex flex-col gap-4 py-6">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-sm text-[#0a0a0a]"
              >
                {l.label}
              </a>
            ))}
            <div className="flex h-8 w-fit items-center rounded-md border border-[#e5e5e5] p-0.5 text-xs">
              {(["FR", "AR"] as const).map((l) => (
                <button
                  key={l}
                  onClick={() => setLang(l)}
                  className={`h-full rounded-[5px] px-2 transition-colors ${
                    lang === l ? "bg-[#0a0a0a] text-white" : "text-[#6b6b6b]"
                  }`}
                >
                  {l}
                </button>
              ))}
            </div>
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex h-10 items-center justify-center gap-1.5 rounded-lg bg-[#1a1aff] px-4 text-xs font-medium text-white"
            >
              {t.nav.freeConsultation} <DirArrow className="h-3.5 w-3.5" />
            </a>
          </Container>
        </div>
      )}
    </header>
  );
}

/* ------------- Hero ------------- */

function Hero() {
  const { t, isRtl } = useLanguage();

  return (
    <section className="relative min-h-screen overflow-hidden">
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          className="absolute inset-0 h-full w-full scale-105 object-cover opacity-70"
        >
          <source src="/videos/hero-showreel.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-white/45 via-white/30 to-white/55" />
      </div>

      <div className="relative z-10 flex min-h-screen flex-col">
        <Navbar overlay />

        <div className="flex flex-1 items-center justify-center px-6 pb-16 pt-8 md:pb-20">
          <Container className="text-center">
            <h1 className="mx-auto max-w-4xl text-4xl font-light leading-[1.05] tracking-tight md:text-7xl">
              {t.hero.line1}
              <br />
              {!isRtl && "pour les "}
              <span className="relative inline-block text-[#1a1aff]">
                {t.hero.highlight}
                <span className="absolute inset-x-0 -bottom-1 h-px bg-[#1a1aff]/40" />
              </span>
              <br />
              {t.hero.line2}
            </h1>

            <p className="mx-auto mt-8 max-w-xl text-base text-[#0a0a0a] md:text-lg">
              {t.hero.subtitle}
            </p>

            <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <BtnPrimary href="#offres">
                {t.hero.ctaOffers} <DirArrow />
              </BtnPrimary>
              <BtnSecondary href="#contact">{t.hero.ctaContact}</BtnSecondary>
            </div>
          </Container>
        </div>
      </div>
    </section>
  );
}

/* ------------- Offers ------------- */

const OFFER_FEATURE_ROWS = 7;
const OFFER_PRICING_ROWS = 3;

function OfferCard({ o }: { o: Offer }) {
  const { t } = useLanguage();

  return (
    <div
      className={`relative flex h-full flex-col rounded-xl border bg-white p-8 transition-all hover:-translate-y-0.5 hover:shadow-[0_10px_40px_-15px_rgba(0,0,0,0.1)] md:row-span-13 md:grid md:grid-rows-subgrid md:flex-none ${
        o.highlighted ? "border-[#1a1aff] shadow-[0_10px_40px_-20px_rgba(26,26,255,0.4)]" : "border-[#e5e5e5]"
      }`}
    >
      <div className="mb-6 flex min-h-7 flex-nowrap items-center gap-2 md:mb-0">
        <Badge>{o.tier}</Badge>
        {o.highlighted && <Badge accent>{t.offers.popular}</Badge>}
        {o.flagship && <Badge accent>{t.offers.flagship}</Badge>}
      </div>

      <h3 className="min-h-14 text-xl font-medium leading-tight tracking-tight md:min-h-0 md:text-2xl">
        {o.title}
      </h3>
      <p className="mt-3 min-h-10 text-sm leading-snug text-[#6b6b6b] md:mt-0 md:min-h-0">{o.desc}</p>

      {Array.from({ length: OFFER_FEATURE_ROWS }).map((_, i) => (
        <div
          key={i}
          className={`flex min-h-[2.75rem] items-start gap-2.5 text-sm text-[#0a0a0a] ${i === 0 ? "mt-8 md:mt-0" : ""}`}
        >
          {o.features[i] ? (
            <>
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#22c55e]" />
              <span>{o.features[i]}</span>
            </>
          ) : null}
        </div>
      ))}

      <div className="mt-8 border-t border-[#e5e5e5] pt-6 md:mt-0">
        {Array.from({ length: OFFER_PRICING_ROWS }).map((_, i) => {
          const p = o.pricing[i];
          return (
            <div key={i} className="flex min-h-5 items-baseline gap-2">
              {p ? (
                <>
                  <span className="text-sm font-medium text-[#0a0a0a]">{p.highlight}</span>
                  <span className="text-xs text-[#6b6b6b]">{p.line}</span>
                </>
              ) : null}
            </div>
          );
        })}
      </div>

      <div className="mt-4 min-h-[34px] md:mt-0">
        {o.upsell && (
          <div className="inline-flex w-fit items-center rounded-md bg-[#f0f0ff] px-3 py-1.5 text-xs text-[#1a1aff]">
            {o.upsell}
          </div>
        )}
      </div>

      <div className="mt-8 pt-2 md:mt-0">
        <a
          href="#contact"
          className={`inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg text-sm font-medium transition-colors ${
            o.highlighted
              ? "bg-[#1a1aff] text-white hover:bg-[#0000cc]"
              : "border border-[#e5e5e5] bg-white text-[#0a0a0a] hover:border-[#1a1aff] hover:text-[#1a1aff]"
          }`}
        >
          {o.cta} <DirArrow />
        </a>
      </div>
    </div>
  );
}

function Offers() {
  const { t } = useLanguage();

  return (
    <Section id="offres" noTopPad>
      <Container>
        <div className="mb-16 max-w-2xl">
          <h2 className="text-3xl font-light tracking-tight md:text-5xl">{t.offers.title}</h2>
          <p className="mt-4 text-base text-[#6b6b6b]">{t.offers.subtitle}</p>
        </div>

        <div className="grid items-stretch gap-6 md:grid-cols-3 md:grid-rows-[auto_auto_auto_repeat(7,minmax(2.75rem,auto))_auto_auto_auto]">
          {t.offers.items.map((o) => (
            <OfferCard key={o.tier} o={o} />
          ))}
        </div>
      </Container>
    </Section>
  );
}

/* ------------- Platform highlights ------------- */

const platformImages = {
  dashboard: dashboardImg,
  performance: performanceImg,
  admin: adminToolsImg,
};

function PlatformHighlights() {
  const { t } = useLanguage();

  return (
    <section className="bg-[#FEFEFE] py-16 md:py-24 lg:py-32">
      <div className="mx-auto mb-14 max-w-[1100px] px-6 md:mb-20">
        <div className="grid gap-8 md:grid-cols-12 md:items-end md:gap-10">
          <div className="md:col-span-7">
            <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.2em] text-[#1a1aff] rtl:normal-case">
              {t.platform.label}
            </p>
            <h2 className="text-3xl font-light leading-[1.08] tracking-tight md:text-5xl lg:text-[3.25rem]">
              {t.platform.titleBefore}{" "}
              <span className="text-[#1a1aff]">{t.platform.titleHighlight}</span>
            </h2>
          </div>
          <p className="text-base leading-relaxed text-[#6b6b6b] md:col-span-5 md:border-s md:border-[#e5e5e5] md:ps-8 md:pb-1">
            {t.platform.description}
          </p>
        </div>
      </div>

      <div className="mx-auto flex w-full max-w-[1100px] flex-col gap-4 md:flex-row md:items-start md:gap-5 lg:gap-6">
        <img
          src={platformImages.dashboard}
          alt={t.platform.alts.dashboard}
          draggable={false}
          loading="lazy"
          className="h-auto w-full shrink-0 select-none overflow-hidden rounded-[2rem] md:w-[58%] md:rounded-[2.5rem]"
        />

        <div className="flex w-full flex-col gap-4 md:w-[42%] md:gap-5 lg:gap-6">
          <img
            src={platformImages.performance}
            alt={t.platform.alts.performance}
            draggable={false}
            loading="lazy"
            className="h-auto w-full select-none overflow-hidden rounded-[2rem] md:rounded-[2.5rem]"
          />

          <img
            src={platformImages.admin}
            alt={t.platform.alts.admin}
            draggable={false}
            loading="lazy"
            className="h-auto w-full select-none overflow-hidden rounded-[2rem] md:rounded-[2.5rem]"
          />
        </div>
      </div>
    </section>
  );
}

/* ------------- Comparison ------------- */

function Comparison() {
  const { t } = useLanguage();

  const cellRender = (v: string) => {
    if (v === "✓") return <Check className="mx-auto h-4 w-4 text-[#22c55e]" />;
    if (v === "—") return <span className="text-[#bcbcbc]">—</span>;
    if (v === t.comparison.included) return <span className="text-[#22c55e]">{v}</span>;
    return <span className="text-[#0a0a0a]">{v}</span>;
  };

  return (
    <Section soft>
      <Container>
        <h2 className="mb-12 text-3xl font-light tracking-tight md:text-5xl">{t.comparison.title}</h2>

        <div className="overflow-x-auto rounded-xl border border-[#e5e5e5] bg-white">
          <table className="w-full min-w-[640px] text-sm">
            <thead>
              <tr className="border-b border-[#e5e5e5] text-start">
                <th className="px-6 py-4 font-medium text-[#6b6b6b]">{t.comparison.feature}</th>
                <th className="px-4 py-4 text-center font-medium">{t.comparison.offer1}</th>
                <th className="px-4 py-4 text-center font-medium">{t.comparison.offer2}</th>
                <th className="px-4 py-4 text-center font-medium">{t.comparison.offer3}</th>
              </tr>
            </thead>
            <tbody>
              {t.comparison.rows.map(([f, a, b, c], i) => (
                <tr
                  key={f}
                  className={`border-b border-[#f0f0f0] last:border-0 ${
                    i % 2 === 1 ? "bg-[#fafafa]" : ""
                  }`}
                >
                  <td className="px-6 py-4 text-[#0a0a0a]">{f}</td>
                  <td className="px-4 py-4 text-center">{cellRender(a)}</td>
                  <td className="px-4 py-4 text-center">{cellRender(b)}</td>
                  <td className="px-4 py-4 text-center">{cellRender(c)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Container>
    </Section>
  );
}

/* ------------- AI demo ------------- */

function AIDemo() {
  const { t } = useLanguage();

  return (
    <Section>
      <Container>
        <div className="mx-auto max-w-[700px] rounded-2xl bg-[#0a0a0a] p-8 text-white md:p-12">
          <Badge className="!bg-white/10 !text-white">{t.ai.badge}</Badge>
          <h2 className="mt-6 text-2xl font-light leading-tight tracking-tight md:text-4xl">
            {t.ai.title}
          </h2>

          <div className="mt-10 space-y-4">
            {t.ai.exchanges.map((e) => (
              <div key={e.q} className="space-y-2">
                <div className="rounded-lg bg-white/5 p-4 text-sm text-white/90">
                  <span className="me-2 font-mono text-[10px] uppercase text-white/40">
                    {t.ai.you}
                  </span>
                  {e.q}
                </div>
                <div className="rounded-lg border border-[#1a1aff]/40 bg-[#1a1aff]/10 p-4 text-sm">
                  <span className="me-2 font-mono text-[10px] uppercase text-[#8a8aff]">
                    {t.ai.ai}
                  </span>
                  {e.a}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}

/* ------------- Process ------------- */

function Process() {
  const { t } = useLanguage();

  return (
    <Section id="services">
      <Container>
        <h2 className="mb-16 text-3xl font-light tracking-tight md:text-5xl">{t.process.title}</h2>
        <div className="grid gap-10 md:grid-cols-4">
          {t.process.steps.map((s) => (
            <div key={s.n} className="border-t border-[#e5e5e5] pt-6">
              <div className="font-mono text-xs text-[#1a1aff]">{s.n}</div>
              <h3 className="mt-3 text-lg font-medium">{s.title}</h3>
              <p className="mt-2 text-sm text-[#6b6b6b]">{s.desc}</p>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}

/* ------------- Projects ------------- */

function Projects() {
  const { t } = useLanguage();

  return (
    <Section>
      <Container>
        <h2 className="mb-12 text-3xl font-light tracking-tight md:text-5xl">{t.projects.title}</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {t.projects.items.map((p) => (
            <a
              key={p.name}
              href="#"
              className="group rounded-xl border border-[#e5e5e5] bg-white p-6 transition-all hover:-translate-y-0.5 hover:border-[#1a1aff] hover:shadow-[0_10px_40px_-15px_rgba(0,0,0,0.1)]"
            >
              <div className="mb-6 aspect-[4/3] rounded-lg bg-gradient-to-br from-[#f5f5f7] to-[#f0f0ff]" />
              <div className="flex items-center justify-between">
                <h3 className="text-base font-medium">{p.name}</h3>
                <span className="font-mono text-[10px] uppercase text-[#6b6b6b]">{p.tag}</span>
              </div>
              <p className="mt-2 text-sm text-[#6b6b6b]">{p.desc}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-xs text-[#1a1aff] transition-transform group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5">
                {t.projects.viewProject} <DirArrow className="h-3 w-3" />
              </span>
            </a>
          ))}
        </div>
      </Container>
    </Section>
  );
}

/* ------------- CTA ------------- */

function CTA() {
  const { t } = useLanguage();

  return (
    <section id="contact" className="bg-[#0a0a0a] py-20 text-white md:py-[120px]">
      <Container className="text-center">
        <Badge className="!bg-white/10 !text-white">{t.cta.badge}</Badge>
        <h2 className="mx-auto mt-6 max-w-3xl text-3xl font-light leading-tight tracking-tight md:text-5xl">
          {t.cta.title}
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-base text-white/60">{t.cta.subtitle}</p>

        <div className="mt-10">
          <a
            href="mailto:pluss.development@gmail.com"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-white px-7 text-sm font-medium text-[#0a0a0a] transition-colors hover:bg-white/90"
          >
            {t.cta.button} <DirArrow className="h-4 w-4" />
          </a>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-white/60">
          <a href="mailto:pluss.development@gmail.com" className="inline-flex items-center gap-2 hover:text-white">
            <Mail className="h-4 w-4" /> pluss.development@gmail.com
          </a>
          <a href="tel:+213542452129" className="inline-flex items-center gap-2 hover:text-white">
            <Phone className="h-4 w-4" /> +213 542 452 129
          </a>
          <span className="inline-flex items-center gap-2">
            <MapPin className="h-4 w-4" /> {t.cta.location}
          </span>
        </div>
      </Container>
    </section>
  );
}

/* ------------- Footer ------------- */

function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-[#e5e5e5] bg-white py-10">
      <Container className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
        <p className="text-xs text-[#6b6b6b]">{t.footer.copyright}</p>
        <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-[#6b6b6b]">
          <a href="#services" className="hover:text-[#0a0a0a]">{t.footer.services}</a>
          <a href="#offres" className="hover:text-[#0a0a0a]">{t.footer.offers}</a>
          <a href="#contact" className="hover:text-[#0a0a0a]">{t.footer.contact}</a>
          <a href="#" className="hover:text-[#0a0a0a]">{t.footer.legal}</a>
        </div>
      </Container>
    </footer>
  );
}

/* ------------- Page ------------- */

export default function App() {
  return (
    <main className="min-h-screen bg-white">
      <Hero />
      <PlatformHighlights />
      <Offers />
      <Comparison />
      <AIDemo />
      <Process />
      <Projects />
      <CTA />
      <Footer />
    </main>
  );
}
