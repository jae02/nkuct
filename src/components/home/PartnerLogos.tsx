'use client';

import ScrollReveal from '@/components/shared/ScrollReveal';
import SectionHeading from '@/components/shared/SectionHeading';

export default function PartnerLogos() {
  const partners = [
    {
      name: 'Hatsuta',
      role: '글로벌 소화 기술 파트너',
      description: '80년 전통 — FM Approved 자동소화 시스템 원천 기술',
      country: '🇯🇵 Japan',
    },
    {
      name: 'NKT',
      role: '반도체 방재 시공 전문',
      description: '25년 국내 반도체·디스플레이 FAB 방재 설계·시공·유지보수',
      country: '🇰🇷 Korea',
    },
  ];

  const clients = [
    'Samsung Electronics',
    'SK Hynix',
    'LG Display',
    'BOE',
    'DB HiTek',
  ];

  return (
    <section className="section-spacing relative bg-nk-gray-50">
      <div className="container-nk">
        <ScrollReveal>
          <SectionHeading
            badge="Partnership"
            title="글로벌 기술 파트너십"
            subtitle="세계적인 소화 기술과 한국의 현장 전문성이 만났습니다."
          />
        </ScrollReveal>

        {/* Partner cards */}
        <div className="grid md:grid-cols-2 gap-6 mb-16">
          {partners.map((partner, idx) => (
            <ScrollReveal key={partner.name} delay={idx * 150}>
              <div className="glass-card">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-nk-gray-900">{partner.name}</h3>
                    <span className="text-xs text-nk-gray-400 font-mono">{partner.country}</span>
                  </div>
                  <span className="badge-base badge-soft-red">
                    {partner.role}
                  </span>
                </div>
                <p className="text-sm text-nk-gray-500 leading-relaxed">
                  {partner.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Client logos */}
        <ScrollReveal>
          <div className="text-center mb-8">
            <p className="text-sm text-nk-gray-400 uppercase tracking-widest font-medium">
              Trusted by Industry Leaders
            </p>
          </div>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
            {clients.map((client) => (
              <div
                key={client}
                className="px-6 py-3 rounded-lg bg-white border border-border-subtle text-nk-gray-500 text-sm font-medium hover:text-nkt-red hover:border-border-default transition-all shadow-sm"
              >
                {client}
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
