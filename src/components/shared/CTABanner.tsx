'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { ReactNode } from 'react';

interface CTABannerProps {
  title: string;
  subtitle?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  children?: ReactNode;
}

export default function CTABanner({
  title,
  subtitle,
  primaryLabel = '견적 요청',
  primaryHref = '/support/contact',
  secondaryLabel = '솔루션 알아보기',
  secondaryHref = '/solutions',
}: CTABannerProps) {
  return (
    <section className="section-spacing">
      <div className="container-nk">
        <div className="relative overflow-hidden rounded-2xl p-12 md:p-16 text-center bg-surface-dark">
          {/* Grid overlay */}
          <div className="absolute inset-0 bg-grid-pattern opacity-10" />

          <div className="relative z-10">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 leading-tight">
              {title}
            </h2>
            {subtitle && (
              <p className="text-lg text-white/70 mb-8 max-w-xl mx-auto">
                {subtitle}
              </p>
            )}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href={primaryHref} className="btn-primary btn-lg">
                {primaryLabel}
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href={secondaryHref} className="inline-flex items-center gap-2 btn-lg rounded-lg bg-white/10 text-white border border-white/20 font-semibold hover:bg-white/20 transition-all">
                {secondaryLabel}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
