import { Link } from 'react-router-dom';
import { FaGithub, FaLinkedinIn, FaFacebookF } from 'react-icons/fa';
import { CONTACT, NAV_LINKS, PROFILE, SOCIALS } from '../../data/site';
import BrandLogo from '../Brand/BrandLogo';
import { whatsappUrl } from '../../lib/whatsapp';
import { publicUrl } from '../../lib/publicUrl';

const SOCIAL_ICONS = { linkedin: FaLinkedinIn, github: FaGithub, facebook: FaFacebookF };

const Footer = () => (
  <footer className="border-t border-base-content/10 bg-base-200/60">
    <div className="container-x grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
      <div>
        <Link to="/" className="inline-flex" aria-label={`${PROFILE.name}, home`}>
          <BrandLogo />
        </Link>
        <p className="mt-4 max-w-sm text-sm leading-relaxed text-base-content/65">
          {PROFILE.title}। {PROFILE.positioning} ঢাকা, বাংলাদেশ থেকে রিমোট আন্তর্জাতিক প্রজেক্টে কাজ করেন।
        </p>
        <div className="mt-5 flex gap-2">
          {SOCIALS.map((s) => {
            const Icon = SOCIAL_ICONS[s.id];
            return (
              <a
                key={s.id}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${PROFILE.name} on ${s.label}`}
                className="grid h-10 w-10 place-items-center rounded-full border border-base-content/10 bg-base-100 text-base-content/70 transition hover:text-base-content"
              >
                <Icon className="h-4 w-4" />
              </a>
            );
          })}
        </div>
      </div>

      <div>
        <h2 className="text-sm font-semibold text-base-content">ঘুরে দেখুন</h2>
        <ul className="mt-4 space-y-2.5 text-sm">
          {NAV_LINKS.map((l) => (
            <li key={l.id}>
              <Link to={{ pathname: '/', hash: `#${l.id}` }} className="text-base-content/65 hover:text-base-content">
                {l.label}
              </Link>
            </li>
          ))}
          <li>
            <Link to="/projects" className="text-base-content/65 hover:text-base-content">
              সব প্রজেক্ট
            </Link>
          </li>
        </ul>
      </div>

      <div>
        <h2 className="text-sm font-semibold text-base-content">যোগাযোগ</h2>
        <ul className="mt-4 space-y-2.5 text-sm">
          <li>
            <a href={`mailto:${CONTACT.email}`} className="break-all text-base-content/65 hover:text-base-content">
              {CONTACT.email}
            </a>
          </li>
          <li>
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="text-base-content/65 hover:text-base-content"
            >
              WhatsApp: {CONTACT.whatsappDisplay}
            </a>
          </li>
          <li>
            <a href={publicUrl(PROFILE.resume)} download="Resume_of_Sohag_Hosen.pdf" className="text-base-content/65 hover:text-base-content">
              রেজ্যুমে ডাউনলোড (PDF)
            </a>
          </li>
        </ul>
      </div>
    </div>
    <div className="border-t border-base-content/10">
      <div className="container-x flex flex-col items-center justify-between gap-2 py-6 text-xs text-base-content/55 sm:flex-row">
        <p>© {new Date().getFullYear()} {PROFILE.name}। সর্বস্বত্ব সংরক্ষিত।</p>
        <p>কনসেপ্ট প্রজেক্ট স্পষ্টভাবে চিহ্নিত এবং এগুলো ক্লায়েন্ট কাজ নয়।</p>
      </div>
    </div>
  </footer>
);

export default Footer;
