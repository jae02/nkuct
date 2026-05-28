import { Metadata } from 'next';
import ScrollReveal from '@/components/shared/ScrollReveal';
import SectionHeading from '@/components/shared/SectionHeading';
import GlassCard from '@/components/shared/GlassCard';
import AnimatedCounter from '@/components/shared/AnimatedCounter';
import CTABanner from '@/components/shared/CTABanner';
import references from '@/data/references.json';

export const metadata: Metadata = {
  title: '납품실적',
  description: '삼성전자, SK하이닉스, LG디스플레이, BOE 등 300+ FAB에 자동소화 시스템을 납품한 NK UCT의 실적을 확인하세요.',
};

export default function ReferencesPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-20" />
        <div className="container-nk relative z-10">
          <ScrollReveal>
            <SectionHeading
              badge="Track Record"
              title="300+ FAB 납품 실적"
              subtitle="국내외 주요 반도체·디스플레이 기업에 자동소화 시스템을 성공적으로 납품해 왔습니다."
            />
          </ScrollReveal>

          {/* Stats */}
          <ScrollReveal>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto mt-12">
              {[
                { label: '누적 납품 FAB', value: 300, suffix: '+' },
                { label: '주요 고객사', value: 5, suffix: '개사' },
                { label: '납품 국가', value: 3, suffix: '개국' },
                { label: '프로젝트 경험', value: 25, suffix: '년+' },
              ].map((stat) => (
                <div key={stat.label} className="glass-panel p-5 text-center">
                  <div className="text-3xl font-bold text-nkt-red">
                    <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                  </div>
                  <div className="text-xs text-nk-gray-400 mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Reference list */}
      <section className="pb-24">
        <div className="container-nk">
          <div className="space-y-8">
            {references.map((ref, idx) => (
              <ScrollReveal key={ref.id} delay={idx * 100}>
                <GlassCard padding="lg">
                  <div className="flex flex-col md:flex-row md:items-start gap-6">
                    {/* Logo placeholder */}
                    <div className="w-20 h-20 rounded-xl bg-nk-gray-100 border border-border-subtle flex items-center justify-center shrink-0">
                      <span className="text-lg font-bold text-nk-gray-500 font-mono">
                        {ref.client.split(' ').map(w => w[0]).join('')}
                      </span>
                    </div>

                    <div className="flex-1">
                      <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 mb-2">
                        <h3 className="text-xl font-bold text-nk-gray-900">{ref.clientKo}</h3>
                        <span className="text-xs text-nk-gray-400 font-mono">{ref.client}</span>
                        {ref.ongoing && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 text-[10px] font-semibold rounded-full bg-success-green/15 text-success-green border border-success-green/30">
                            <span className="w-1.5 h-1.5 rounded-full bg-success-green animate-pulse" />
                            진행중
                          </span>
                        )}
                      </div>

                      <h4 className="text-sm font-medium text-nkt-red mb-2">{ref.project}</h4>
                      <p className="text-sm text-nk-gray-500 leading-relaxed mb-4">
                        {ref.description}
                      </p>

                      <div className="flex flex-wrap gap-4 text-xs text-nk-gray-400">
                        <span>📍 {ref.location}</span>
                        <span>📅 {ref.year}년~</span>
                        <span>📊 {ref.scale}</span>
                      </div>
                    </div>
                  </div>
                </GlassCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <CTABanner
        title="다음 프로젝트의 주인공이 되어 보세요."
        subtitle="300+ FAB 납품 경험의 전문가가 귀사의 생산라인을 안전하게 지켜드립니다."
      />
    </>
  );
}
