import Link from 'next/link';
import { Mail, Phone, MapPin } from 'lucide-react';
import { NAV_ITEMS, SITE_CONFIG } from '@/lib/constants';

export default function Footer() {
  return (
    <footer className="bg-surface-dark text-white">
      {/* Main footer */}
      <div className="container-nk py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-14">
          {/* Company info */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-nkt-red flex items-center justify-center font-bold text-white text-sm">
                NK
              </div>
              <div>
                <span className="text-lg font-bold text-white block leading-none">
                  {SITE_CONFIG.name}
                </span>
                <span className="text-[10px] text-white/50 tracking-widest uppercase">
                  Fire Safety Specialist
                </span>
              </div>
            </Link>
            <p className="text-sm text-white/60 leading-relaxed mb-6">
              반도체·디스플레이 생산라인 전문<br />
              자동소화 시스템 설계·시공·유지보수
            </p>
            <div className="space-y-2.5 text-sm">
              <a href={`tel:${SITE_CONFIG.contact.phone}`} className="flex items-center gap-2 text-white/60 hover:text-nkt-red-light transition-colors">
                <Phone className="w-4 h-4" />
                {SITE_CONFIG.contact.phone}
              </a>
              <a href={`mailto:${SITE_CONFIG.contact.email}`} className="flex items-center gap-2 text-white/60 hover:text-nkt-red-light transition-colors">
                <Mail className="w-4 h-4" />
                {SITE_CONFIG.contact.email}
              </a>
              <p className="flex items-start gap-2 text-white/60">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0" />
                {SITE_CONFIG.contact.address}
              </p>
            </div>
          </div>

          {/* Nav sections */}
          {NAV_ITEMS.slice(0, 3).map((section) => (
            <div key={section.href}>
              <h3 className="text-sm font-semibold text-white mb-4 tracking-wide">
                {section.label}
              </h3>
              <ul className="space-y-2.5">
                {'children' in section && section.children ? (
                  section.children.map((child) => (
                    <li key={child.href}>
                      <Link
                        href={child.href}
                        className="text-sm text-white/50 hover:text-nkt-red-light transition-colors"
                      >
                        {child.label}
                      </Link>
                    </li>
                  ))
                ) : (
                  <li>
                    <Link
                      href={section.href}
                      className="text-sm text-white/50 hover:text-nkt-red-light transition-colors"
                    >
                      자세히 보기
                    </Link>
                  </li>
                )}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="container-nk py-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-white/40">
            © {new Date().getFullYear()} {SITE_CONFIG.fullName}. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <span className="badge-fm px-2 py-0.5 text-[10px] font-semibold rounded-full">FM Approved</span>
            <span className="badge-kfi px-2 py-0.5 text-[10px] font-semibold rounded-full">KFI 인정</span>
            <span className="badge-ul px-2 py-0.5 text-[10px] font-semibold rounded-full">UL Listed</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
