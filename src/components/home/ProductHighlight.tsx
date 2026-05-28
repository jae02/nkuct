'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import ScrollReveal from '@/components/shared/ScrollReveal';
import SectionHeading from '@/components/shared/SectionHeading';
import CertificationBadge from '@/components/shared/CertificationBadge';

export default function ProductHighlight() {
  const features = [
    '0.3초 이내 화재 감지 및 자동 진압',
    'FM Approved 국제 인증 제품',
    '고순도 CO₂ — 장비 손상 ZERO, 잔여물 ZERO',
    'SCADA 연동 통합 관제 지원',
    '삼성·SK·LG·BOE 300+ FAB 납품 실적',
    '24/7 원격 모니터링 및 유지보수',
  ];

  return (
    <section className="section-spacing relative overflow-hidden">
      <div className="container-nk relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left — Info */}
          <div>
            <ScrollReveal direction="left">
              <SectionHeading
                badge="Featured Product"
                title="CABINEX Series"
                subtitle="Hatsuta 원천기술 기반 반도체 전용 자동소화 시스템"
                align="left"
              />

              <div className="space-y-3 mb-8">
                {features.map((feature, idx) => (
                  <ScrollReveal key={idx} delay={idx * 60}>
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-success-green shrink-0 mt-0.5" />
                      <span className="text-nk-gray-600 text-sm leading-relaxed">{feature}</span>
                    </div>
                  </ScrollReveal>
                ))}
              </div>

              <div className="flex flex-wrap gap-2 mb-8">
                <CertificationBadge type="FM" size="lg" />
                <CertificationBadge type="KFI" size="lg" />
                <CertificationBadge type="UL" size="lg" />
              </div>

              <Link href="/products" className="btn-primary">
                전체 제품 보기
                <ArrowRight className="w-4 h-4" />
              </Link>
            </ScrollReveal>
          </div>

          {/* Right — Product visual */}
          <ScrollReveal direction="right">
            <div className="relative">
              <div className="glass-panel p-8 md:p-12">
                <div className="aspect-square rounded-xl bg-gradient-to-br from-nk-gray-50 to-nk-gray-100 border border-border-subtle relative overflow-hidden">
                  <Image
                    src="/images/products/cabinex-500.png"
                    alt="CABINEX-500 자동소화 시스템"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-contain p-6"
                    priority
                  />
                </div>

                <div className="grid grid-cols-3 gap-3 mt-6">
                  {[
                    { label: '감지 시간', value: '< 0.3s' },
                    { label: '용량', value: '500L' },
                    { label: '작동 범위', value: '-20~60°C' },
                  ].map((spec) => (
                    <div key={spec.label} className="text-center p-4 rounded-lg bg-nk-gray-50 border border-border-subtle">
                      <div className="text-lg font-bold text-nkt-red font-mono">{spec.value}</div>
                      <div className="text-xs text-nk-gray-500 mt-1">{spec.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
