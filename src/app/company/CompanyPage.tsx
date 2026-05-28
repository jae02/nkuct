'use client';

import { Quote, Handshake, CalendarDays, ShieldCheck } from 'lucide-react';
import ScrollReveal from '@/components/shared/ScrollReveal';
import SectionHeading from '@/components/shared/SectionHeading';
import GlassCard from '@/components/shared/GlassCard';
import CertificationBadge from '@/components/shared/CertificationBadge';
import CTABanner from '@/components/shared/CTABanner';
import companyData from '@/data/company.json';

export default function CompanyPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-20" />
        <div className="absolute top-0 left-1/3 w-96 h-96 rounded-full opacity-10"
          style={{ background: 'radial-gradient(circle, hsl(215, 80%, 55%), transparent 60%)' }}
        />
        <div className="container-nk relative z-10">
          <ScrollReveal>
            <span className="inline-block mb-4 px-4 py-1.5 text-xs font-semibold tracking-widest uppercase rounded-full bg-nkt-red/10 text-nkt-red border border-nkt-red/20">
              About Us
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-nk-gray-900 leading-tight mb-6">
              안전이 곧<br />
              <span className="text-gradient">생산성</span>입니다.
            </h1>
            <p className="text-lg text-nk-gray-500 max-w-2xl leading-relaxed">
              NK UCT는 세계적 수준의 소화 기술과 한국 반도체 산업의 현장 전문성을 결합하여,
              생산라인의 화재 안전을 책임지는 방재 전문기업입니다.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* CEO Message */}
      <section id="ceo" className="section-spacing">
        <div className="container-nk">
          <ScrollReveal>
            <SectionHeading badge="CEO Message" title="대표이사 인사말" />
          </ScrollReveal>
          <ScrollReveal>
            <GlassCard className="max-w-3xl mx-auto" padding="lg">
              <Quote className="w-10 h-10 text-nkt-red/30 mb-4" />
              <p className="text-nk-gray-600 leading-[1.8] text-base whitespace-pre-line">
                {companyData.ceoMessage.message}
              </p>
              <div className="mt-6 pt-6 border-t border-border-subtle flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-nk-gray-700 to-nkt-red flex items-center justify-center text-white font-bold">
                  NK
                </div>
                <div>
                  <p className="text-nk-gray-900 font-semibold">{companyData.ceoMessage.name}</p>
                  <p className="text-xs text-nk-gray-400">{companyData.fullNameKo}</p>
                </div>
              </div>
            </GlassCard>
          </ScrollReveal>
        </div>
      </section>

      {/* History Timeline */}
      <section id="history" className="section-spacing">
        <div className="container-nk">
          <ScrollReveal>
            <SectionHeading
              badge="History"
              title="회사 연혁"
              subtitle="25년간 반도체 방재 기술의 최전선에서 달려왔습니다."
            />
          </ScrollReveal>

          <div className="max-w-3xl mx-auto relative">
            {/* Timeline line */}
            <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-border-subtle md:-translate-x-px" />

            {companyData.history.map((item, idx) => (
              <ScrollReveal key={item.year} delay={idx * 80}>
                <div className={`relative flex items-start gap-6 mb-8 ${idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                  {/* Dot */}
                  <div className="absolute left-6 md:left-1/2 w-3 h-3 rounded-full bg-nkt-red border-2 border-nk-white -translate-x-1.5 mt-2 z-10" />

                  {/* Content */}
                  <div className={`ml-14 md:ml-0 md:w-[calc(50%-2rem)] ${idx % 2 === 0 ? 'md:pr-8 md:text-right' : 'md:pl-8'}`}>
                    <span className="text-sm font-bold text-nkt-red font-mono">{item.year}</span>
                    <p className="text-nk-gray-600 text-sm mt-1">{item.event}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Partnerships */}
      <section id="partners" className="section-spacing">
        <div className="container-nk">
          <ScrollReveal>
            <SectionHeading
              badge="Partnership"
              title="파트너십"
              subtitle="글로벌 기술력과 현장 전문성의 결합"
            />
          </ScrollReveal>

          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {companyData.partnerships.map((partner, idx) => (
              <ScrollReveal key={partner.name} delay={idx * 150}>
                <GlassCard padding="lg">
                  <div className="flex items-center gap-3 mb-4">
                    <Handshake className="w-8 h-8 text-nkt-red" />
                    <div>
                      <h3 className="text-xl font-bold text-nk-gray-900">{partner.name}</h3>
                      <span className="text-xs text-nk-gray-400 font-mono">
                        {partner.country === 'Japan' ? '🇯🇵' : '🇰🇷'} {partner.country}
                      </span>
                    </div>
                  </div>
                  <span className="badge-base badge-soft-red mb-3">
                    {partner.role}
                  </span>
                  <p className="text-sm text-nk-gray-500 leading-relaxed">
                    {partner.description}
                  </p>
                </GlassCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section id="certifications" className="section-spacing">
        <div className="container-nk">
          <ScrollReveal>
            <SectionHeading
              badge="Certifications"
              title="인증 현황"
              subtitle="글로벌 수준의 안전 인증으로 신뢰를 보장합니다."
            />
          </ScrollReveal>

          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {[
              { type: 'FM' as const, name: 'FM Approved', org: 'Factory Mutual', desc: '세계적으로 인정받는 산업 재산 보험 및 안전 인증. 반도체 FAB에서 요구하는 최고 수준의 국제 인증.' },
              { type: 'KFI' as const, name: 'KFI 인정', org: '한국소방산업기술원', desc: '대한민국 소방산업기술원의 공식 인정. 국내 법적 요건을 충족하는 필수 인증.' },
              { type: 'UL' as const, name: 'UL Listed', org: 'Underwriters Laboratories', desc: '미국 안전 인증 기관의 제품 안전성 검증. 글로벌 시장 진출의 핵심 인증.' },
            ].map((cert, idx) => (
              <ScrollReveal key={cert.type} delay={idx * 100}>
                <GlassCard className="text-center h-full">
                  <ShieldCheck className="w-10 h-10 text-nkt-red mx-auto mb-4" />
                  <CertificationBadge type={cert.type} size="lg" />
                  <h3 className="text-lg font-bold text-nk-gray-900 mt-3 mb-1">{cert.name}</h3>
                  <p className="text-xs text-nk-gray-400 mb-3 font-mono">{cert.org}</p>
                  <p className="text-sm text-nk-gray-500 leading-relaxed">{cert.desc}</p>
                </GlassCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <CTABanner
        title="NK UCT와 함께 안전한 생산라인을 구축하세요."
        subtitle="25년 경험의 전문가가 귀사의 환경에 최적화된 방재 솔루션을 제안합니다."
      />
    </>
  );
}
