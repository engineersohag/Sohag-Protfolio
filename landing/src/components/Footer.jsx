import { BRAND, NAV } from '../content';
import Logo from './Logo';

const Footer = () => (
  <footer className="border-t border-line bg-paper">
    <div className="container-page grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
      <div>
        <Logo />
        <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">{BRAND.tagline}</p>
      </div>
      <div>
        <h2 className="text-sm font-semibold">Explore</h2>
        <ul className="mt-4 space-y-2 text-sm">
          {NAV.map((item) => (
            <li key={item.href}>
              <a className="text-muted hover:text-navy" href={item.href}>
                {item.label}
              </a>
            </li>
          ))}
          <li>
            <a className="text-muted hover:text-navy" href={BRAND.portfolioPath}>
              Founder portfolio
            </a>
          </li>
        </ul>
      </div>
      <div>
        <h2 className="text-sm font-semibold">Contact</h2>
        <ul className="mt-4 space-y-2 text-sm text-muted">
          <li>
            <a className="hover:text-navy" href={`mailto:${BRAND.email}`}>
              {BRAND.email}
            </a>
          </li>
          <li>sohagops.com</li>
          <li>Dhaka, working with UK &amp; USA agencies</li>
        </ul>
      </div>
    </div>
    <div className="border-t border-line">
      <div className="container-page flex flex-col gap-2 py-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {BRAND.name}. Founded by {BRAND.founder}.
        </p>
        <a href={BRAND.portfolioPath} className="hover:text-navy">
          Founder portfolio at /bd
        </a>
      </div>
    </div>
  </footer>
);

export default Footer;
