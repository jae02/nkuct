import { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Cpu, Monitor, Battery, Shield, Wind } from 'lucide-react';
import ScrollReveal from '@/components/shared/ScrollReveal';
import SectionHeading from '@/components/shared/SectionHeading';
import CTABanner from '@/components/shared/CTABanner';
import solutions from '@/data/solutions.json';

export const metadata: Metadata = {
  title: '솔루션',
  description: '반도체, 디스플레이, ESS, 클린룸, 배기덕트 — 각 산업별 맞춤 화재 방호 솔루션을 제공합니다.',
};

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Cpu, Monitor, Battery, Shield, Wind,
};

export default function SolutionsPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-20" />
        <div className="container-nk relative z-10">
          <ScrollReveal>
            <SectionHeading
              badge="Solutions"
              title="산업별 맞춤 방재 솔루션"
              subtitle="반도체, 디스플레이, ESS 등 각 산업의 특수한 환경에 최적화된 화재 방호 솔루션을 제공합니다."
            />
          </ScrollReveal>
        </div>
      </section>

      {/* Solutions grid */}
      <section className="pb-24">
        <div className="container-nk">
          <div className="space-y-10">
            {solutions.map((solution, idx) => {
              const Icon = iconMap[solution.icon] || Shield;
              const isEven = idx % 2 === 0;

              return (
                <ScrollReveal key={solution.slug}>
                  <Link href={`/solutions/${solution.slug}`} className="block group">
                    <div className={`glass-card p-8 md:p-10 grid md:grid-cols-2 gap-8 items-center ${!isEven ? 'md:direction-rtl' : ''}`}>
                      {/* Info side */}
                      <div className={!isEven ? 'md:order-2 md:text-left' : ''} style={{ direction: 'ltr' }}>
                        <div className="flex items-center gap-3 mb-4">
                          <div className="w-12 h-12 rounded-xl bg-nkt-red/10 border border-nkt-red/20 flex items-center justify-center group-hover:bg-nkt-red/20 transition-colors">
                            <Icon className="w-6 h-6 text-nkt-red" />
                          </div>
                          <div>
                            <h3 className="text-2xl font-bold text-nk-gray-900">{solution.title}</h3>
                            <span className="text-xs text-nk-gray-400 font-mono">{solution.titleEn}</span>
                          </div>
                        </div>
                        <p className="text-nk-gray-500 leading-relaxed mb-6 line-clamp-3">
                          {solution.description}
                        </p>
                        <ul className="space-y-2 mb-6">
                          {solution.keyPoints.slice(0, 3).map((point) => (
                            <li key={point} className="flex items-start gap-2 text-sm text-nk-gray-600">
                              <span className="w-1.5 h-1.5 rounded-full bg-nkt-red mt-1.5 shrink-0" />
                              {point}
                            </li>
                          ))}
                        </ul>
                        <span className="inline-flex items-center gap-1 text-sm text-nkt-red font-medium group-hover:gap-2 transition-all">
                          자세히 보기
                          <ArrowRight className="w-4 h-4" />
                        </span>
                      </div>

                      {/* Stats side */}
                      <div className={!isEven ? 'md:order-1' : ''} style={{ direction: 'ltr' }}>
                        <div className="grid grid-cols-3 gap-4">
                          {Object.entries(solution.stats).map(([key, value]) => (
                            <div key={key} className="text-center p-4 rounded-xl bg-nk-gray-100/50 border border-border-subtle">
                              <div className="text-2xl font-bold text-nkt-red font-mono">{value}</div>
                              <div className="text-xs text-nk-gray-400 mt-1 capitalize">{key}</div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </Link>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      <CTABanner
        title="귀사에 맞는 최적의 방재 솔루션을 찾아보세요."
        subtitle="전문가가 현장 환경을 분석하고 맞춤형 솔루션을 제안합니다."
      />
    </>
  );
}
