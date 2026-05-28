'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, ChevronDown, Phone } from 'lucide-react';
import { NAV_ITEMS, SITE_CONFIG } from '@/lib/constants';
import MobileMenu from './MobileMenu';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<number | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setActiveDropdown(null);
  }, [pathname]);

  return (
    <>
      <nav
        className={`
          fixed top-0 left-0 right-0 z-50
          transition-all duration-300
          ${scrolled
            ? 'bg-white/95 backdrop-blur-md border-b border-border-subtle shadow-sm'
            : 'bg-white border-b border-border-subtle'
          }
        `}
        style={{ height: 'var(--nav-height)' }}
      >
        <div className="container-nk h-full flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative">
              <div className="w-10 h-10 rounded-lg bg-nkt-red flex items-center justify-center font-bold text-white text-sm tracking-tight group-hover:bg-nkt-red-dark transition-colors duration-300">
                NK
              </div>
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-bold text-nk-gray-900 tracking-tight leading-none">
                {SITE_CONFIG.name}
              </span>
              <span className="text-[10px] text-nk-gray-500 tracking-widest uppercase leading-none mt-0.5">
                Fire Safety Specialist
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {NAV_ITEMS.map((item, idx) => (
              <div
                key={item.href}
                className="relative"
                onMouseEnter={() => setActiveDropdown(idx)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <Link
                  href={item.href}
                  className={`
                    flex items-center gap-1 px-5 py-2.5 text-sm font-medium rounded-lg
                    transition-colors duration-200
                    ${pathname.startsWith(item.href)
                      ? 'text-nkt-red'
                      : 'text-nk-gray-700 hover:text-nk-gray-900 hover:bg-nk-gray-50'
                    }
                  `}
                >
                  {item.label}
                  {'children' in item && item.children && (
                    <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${activeDropdown === idx ? 'rotate-180' : ''}`} />
                  )}
                </Link>

                {/* Dropdown */}
                {'children' in item && item.children && activeDropdown === idx && (
                  <div className="absolute top-full left-0 mt-1 w-56 p-2 rounded-xl bg-white border border-border-default shadow-lg">
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="block px-4 py-2.5 rounded-lg text-sm text-nk-gray-600 hover:text-nkt-red hover:bg-nk-gray-50 transition-colors"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Right actions */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href={`tel:${SITE_CONFIG.contact.phone}`}
              className="flex items-center gap-2 px-3 py-1.5 text-sm text-nk-gray-600 hover:text-nkt-red transition-colors"
            >
              <Phone className="w-4 h-4" />
              {SITE_CONFIG.contact.phone}
            </a>
            <Link href="/support/contact" className="btn-primary text-sm px-5 py-2">
              견적 요청
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 text-nk-gray-600 hover:text-nk-gray-900 transition-colors"
            aria-label="메뉴 열기"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <MobileMenu isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />

      {/* Spacer */}
      <div style={{ height: 'var(--nav-height)' }} />
    </>
  );
}
