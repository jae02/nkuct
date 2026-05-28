'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronRight, Phone, ArrowRight } from 'lucide-react';
import { NAV_ITEMS, SITE_CONFIG } from '@/lib/constants';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const pathname = usePathname();

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  return (
    <>
      {/* Backdrop */}
      <div
        className={`
          fixed inset-0 z-40 bg-black/30 backdrop-blur-sm
          transition-opacity duration-300
          ${isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}
        `}
        onClick={onClose}
      />

      {/* Slide panel */}
      <div
        className={`
          fixed top-0 right-0 bottom-0 z-50 w-80 max-w-[85vw]
          bg-white border-l border-border-default shadow-lg
          transform transition-transform duration-300 ease-out
          ${isOpen ? 'translate-x-0' : 'translate-x-full'}
          overflow-y-auto
        `}
      >
        <div className="p-6 pt-20">
          {/* Nav items */}
          <div className="space-y-1">
            {NAV_ITEMS.map((item) => (
              <div key={item.href}>
                <Link
                  href={item.href}
                  onClick={onClose}
                  className={`
                    flex items-center justify-between px-5 py-4 rounded-lg text-base font-medium
                    transition-colors
                    ${pathname.startsWith(item.href)
                      ? 'text-nkt-red bg-nkt-red/5'
                      : 'text-nk-gray-700 hover:text-nk-gray-900 hover:bg-nk-gray-50'
                    }
                  `}
                >
                  {item.label}
                  <ChevronRight className="w-4 h-4 opacity-40" />
                </Link>

                {'children' in item && item.children && (
                  <div className="ml-4 mt-1 space-y-0.5 border-l border-border-subtle pl-4 mb-2">
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        onClick={onClose}
                        className="block px-3 py-2.5 rounded-lg text-sm text-nk-gray-500 hover:text-nkt-red hover:bg-nk-gray-50 transition-colors"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Bottom actions */}
          <div className="mt-8 pt-6 border-t border-border-subtle space-y-3">
            <a
              href={`tel:${SITE_CONFIG.contact.phone}`}
              className="flex items-center gap-3 px-4 py-3 text-nk-gray-600 hover:text-nkt-red transition-colors"
            >
              <Phone className="w-5 h-5" />
              {SITE_CONFIG.contact.phone}
            </a>
            <Link
              href="/support/contact"
              onClick={onClose}
              className="btn-primary w-full justify-center text-base py-3"
            >
              견적 요청
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
