'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Shield, Award, Factory, Clock } from 'lucide-react';
import AnimatedCounter from '@/components/shared/AnimatedCounter';

export default function HeroSection() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const stats = [
    { icon: Clock, value: 25, suffix: '+', label: 'Years', sublabel: '업력' },
    { icon: Factory, value: 300, suffix: '+', label: 'FABs', sublabel: '납품 실적' },
    { icon: Award, value: 3, suffix: '', label: 'Certs', sublabel: 'FM · KFI · UL' },
    { icon: Shield, value: 99, suffix: '.99%', label: 'Uptime', sublabel: '가동률' },
  ];

  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-surface-dark">
      {/* Background layers */}
      <div className="absolute inset-0 bg-grid-pattern opacity-10" />

      {/* Gradient accent */}
      <div
        className="absolute top-0 right-0 w-[600px] h-[600px] opacity-15"
        style={{
          background: 'radial-gradient(circle, hsla(0, 90%, 45%, 0.5), transparent 70%)',
        }}
      />
      <div
        className="absolute bottom-0 left-0 right-0 h-32"
        style={{
          background: 'linear-gradient(to top, var(--dark-bar), transparent)',
        }}
      />

      {/* Content */}
      <div className="container-nk relative z-10 py-20">
        <div className="max-w-3xl">
          {/* Badge */}
          <div
            className={`
              inline-flex items-center gap-2 px-4 py-2 rounded-full
              bg-white/10 border border-white/20
              mb-6
              transition-all duration-700
              ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}
            `}
          >
            <span className="w-2 h-2 rounded-full bg-success-green animate-pulse" />
            <span className="text-sm text-white/90 font-medium">
              FM Approved · Hatsuta Authorized Partner
            </span>
          </div>

          {/* Headline */}
          <h1
            className={`
              text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold leading-[1.1] tracking-tight
              text-white mb-8
              transition-all duration-700 delay-100
              ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}
            `}
          >
            반도체 생산라인의{' '}
            <br className="hidden sm:block" />
            화재를{' '}
            <span className="text-nkt-red-light">0.3초</span>
            {' '}만에
            <br />
            감지합니다.
          </h1>

          {/* Sub-headline */}
          <p
            className={`
              text-lg md:text-xl text-white/70 leading-relaxed mb-10 max-w-xl
              transition-all duration-700 delay-200
              ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}
            `}
          >
            FM 인증 자동소화 시스템 | 삼성·LG·BOE{' '}
            <span className="text-white font-semibold">300+ FAB</span> 납품
          </p>

          {/* CTAs */}
          <div
            className={`
              flex flex-col sm:flex-row gap-4 mb-16
              transition-all duration-700 delay-300
              ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}
            `}
          >
            <Link href="/solutions" className="btn-primary btn-lg justify-center">
              솔루션 알아보기
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link href="/support/contact" className="inline-flex items-center justify-center gap-2 btn-lg rounded-lg bg-white/10 text-white border border-white/20 font-semibold hover:bg-white/20 transition-all text-center">
              견적 요청
            </Link>
          </div>

          {/* Stats bar */}
          <div
            className={`
              grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6
              transition-all duration-700 delay-[400ms]
              ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}
            `}
          >
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="p-4 text-center rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all duration-300"
              >
                <stat.icon className="w-5 h-5 text-nkt-red-light mx-auto mb-2" />
                <div className="text-2xl md:text-3xl font-bold text-white">
                  <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                </div>
                <div className="text-xs text-white/50 mt-1">{stat.sublabel}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
