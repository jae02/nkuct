'use client';

import Link from 'next/link';
import { ArrowLeft, ArrowRight, CheckCircle2, Cpu, Monitor, Battery, Shield, Wind } from 'lucide-react';
import ScrollReveal from '@/components/shared/ScrollReveal';
import GlassCard from '@/components/shared/GlassCard';
import CTABanner from '@/components/shared/CTABanner';
import productsRaw from '@/data/products.json';
import type { Product, Solution } from '@/lib/types';

const products = productsRaw as unknown as Product[];

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Cpu, Monitor, Battery, Shield, Wind,
};

interface SolutionDetailPageProps {
  solution: Solution;
}

export default function SolutionDetailPage({ solution }: SolutionDetailPageProps) {
  const Icon = iconMap[solution.icon] || Shield;
  const relatedProductsData = products.filter((p) =>
    solution.relatedProducts.includes(p.id)
  );

  return (
    <>
      {/* Breadcrumb */}
      <div className="container-nk py-4">
        <nav className="flex items-center gap-2 text-sm text-nk-gray-400">
          <Link href="/solutions" className="hover:text-nkt-red transition-colors flex items-center gap-1">
            <ArrowLeft className="w-4 h-4" />
            솔루션
          </Link>
          <span>/</span>
          <span className="text-nk-gray-600">{solution.title}</span>
        </nav>
      </div>

      {/* Hero */}
      <section className="py-16 md:py-20">
        <div className="container-nk">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <ScrollReveal direction="left">
              <div className="w-16 h-16 rounded-2xl bg-nkt-red/10 border border-nkt-red/20 flex items-center justify-center mb-6">
                <Icon className="w-8 h-8 text-nkt-red" />
              </div>
              <h1 className="text-4xl md:text-5xl font-extrabold text-nk-gray-900 leading-tight mb-2">
                {solution.title}
              </h1>
              <p className="text-sm text-nk-gray-400 font-mono mb-6">{solution.titleEn}</p>
              <p className="text-nk-gray-600 leading-relaxed text-lg mb-8">
                {solution.description}
              </p>
              <div className="flex gap-4">
                <Link href="/support/contact" className="btn-primary">
                  견적 요청
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link href="/products" className="btn-secondary">
                  관련 제품 보기
                </Link>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="right">
              <div className="grid grid-cols-3 gap-4">
                {Object.entries(solution.stats).map(([key, value]) => (
                  <GlassCard key={key} className="text-center" hover={false}>
                    <div className="text-3xl font-bold text-nkt-red font-mono mb-1">{value}</div>
                    <div className="text-xs text-nk-gray-400 capitalize">{key}</div>
                  </GlassCard>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Key Points */}
      <section className="section-spacing">
        <div className="container-nk">
          <ScrollReveal>
            <h2 className="text-2xl font-bold text-nk-gray-900 mb-8">핵심 특징</h2>
          </ScrollReveal>
          <div className="grid md:grid-cols-2 gap-4">
            {solution.keyPoints.map((point, idx) => (
              <ScrollReveal key={idx} delay={idx * 100}>
                <GlassCard className="flex items-start gap-4">
                  <CheckCircle2 className="w-6 h-6 text-success-green shrink-0 mt-0.5" />
                  <span className="text-nk-gray-600 leading-relaxed">{point}</span>
                </GlassCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Related Products */}
      {relatedProductsData.length > 0 && (
        <section className="section-spacing">
          <div className="container-nk">
            <ScrollReveal>
              <h2 className="text-2xl font-bold text-nk-gray-900 mb-8">관련 제품</h2>
            </ScrollReveal>
            <div className="grid md:grid-cols-3 gap-6">
              {relatedProductsData.map((product, idx) => (
                <ScrollReveal key={product.id} delay={idx * 100}>
                  <Link href={`/products/${product.id}`} className="glass-card p-6 block group">
                    <div className="w-12 h-12 rounded-xl bg-nkt-red/10 border border-nkt-red/20 flex items-center justify-center mb-3 group-hover:bg-nkt-red/20 transition-colors">
                      <span className="text-sm font-bold text-nkt-red font-mono">{product.series}</span>
                    </div>
                    <h3 className="text-lg font-bold text-nk-gray-900 group-hover:text-nkt-red transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-xs text-nk-gray-400 mb-2">{product.categoryKo}</p>
                    <p className="text-sm text-nk-gray-500 line-clamp-2">{product.description}</p>
                  </Link>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <CTABanner
        title={`${solution.title} 솔루션이 필요하신가요?`}
        subtitle="전문가가 현장 환경을 분석하고 맞춤형 방재 시스템을 설계합니다."
      />
    </>
  );
}
