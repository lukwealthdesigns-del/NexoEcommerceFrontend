import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import { BUSINESS } from '../../lib/business';
import { openCookieSettings } from '../../lib/consent';

const COLUMNS = [
  ['Shop', [['/shop', 'All products'], ['/about', 'About us'], ['/contact', 'Contact'], ['/faq', 'Help and FAQ']]],
  ['Policies', [['/terms', 'Terms of Service'], ['/privacy', 'Privacy Policy'], ['/refunds', 'Refund Policy'], ['/cookies', 'Cookie Policy']]],
  ['Your data', [['/privacy-settings', 'Privacy and security'], ['/subprocessors', 'Subprocessors'], ['/copyright', 'Copyright complaints'], ['/sitemap', 'Sitemap']]],
];

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 py-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {COLUMNS.map(([title, links]) => (
          <nav key={title} aria-label={title}>
            <h2 className="font-semibold text-white mb-3">{title}</h2>
            <ul className="space-y-2 text-sm">
              {links.map(([to, label]) => <li key={to}><Link className="hover:text-white hover:underline" to={to}>{label}</Link></li>)}
            </ul>
          </nav>
        ))}
        <address className="not-italic text-sm space-y-2">
          <h2 className="font-semibold text-white mb-3">Contact</h2>
          <p className="flex gap-2"><MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />{BUSINESS.address}</p>
          <p className="flex gap-2"><Phone className="h-4 w-4 shrink-0" aria-hidden="true" />{BUSINESS.phone}</p>
          <p className="flex gap-2"><Mail className="h-4 w-4 shrink-0" aria-hidden="true" />{BUSINESS.email}</p>
        </address>
      </div>
      <div className="border-t border-gray-800 px-4 py-4 text-center text-xs space-y-1">
        <p>© {new Date().getFullYear()} {BUSINESS.name} · {BUSINESS.legalName} · RC {BUSINESS.regNumber}</p>
        <p>Payments are processed by Paystack. <button type="button" className="underline" onClick={openCookieSettings}>Cookie choices</button></p>
      </div>
    </footer>
  );
}
