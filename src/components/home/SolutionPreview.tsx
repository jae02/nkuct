'use client';

import Link from 'next/link';
import { ArrowRight, Cpu, Monitor, Battery, Shield, Wind } from 'lucide-react';
import ScrollReveal from '@/components/shared/ScrollReveal';
import SectionHeading from '@/components/shared/SectionHeading';
import solutions from '@/data/solutions.json';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Cpu, Monitor, Battery, Shield, Wind,
};

export default function SolutionPreview() {
  return (
    <section className="section-spacing relative bg-nk-gray-50">
      <div className="container-nk relative z-10">
        <ScrollReveal>
          <SectionHeading
            badge="Solutions"
            title="산업별 맞춤 방재 솔루션"
            subtitle="반도체, 디스플레이, ESS 등 각 산업의 특수한 환경에 최적화된 화재 방호 솔루션을 제공합니다."
          />
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {solutions.map((solution, idx) => {
            const Icon = iconMap[solution.icon] || Shield;
            return (
              <ScrollReveal key={solution.slug} delay={idx * 100}>
                <Link
                  href={`/solutions/${solution.slug}`}
                  className="glass-card block group h-full"
                >
                  <div className="w-12 h-12 rounded-xl bg-nkt-red/8 border border-nkt-red/15 flex items-center justify-center mb-3 group-hover:bg-nkt-red/15 transition-colors">
                    <Icon className="w-6 h-6 text-nkt-red" />
                  </div>
                  <h3 className="text-lg font-bold text-nk-gray-900 mb-1">
                    {solution.title}
                  </h3>
                  <p className="text-xs text-nk-gray-400 mb-4 font-mono uppercase tracking-wider">
                    {solution.titleEn}
                  </p>
                  <p className="text-sm text-nk-gray-500 leading-relaxed mb-4">
                    {solution.shortDescription}
                  </p>
                  <span className="inline-flex items-center gap-1 text-sm text-nkt-red font-medium group-hover:gap-2 transition-all">
                    자세히 보기
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </Link>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
