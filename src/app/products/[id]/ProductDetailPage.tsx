'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, FileText, Download } from 'lucide-react';
import ScrollReveal from '@/components/shared/ScrollReveal';
import GlassCard from '@/components/shared/GlassCard';
import CertificationBadge from '@/components/shared/CertificationBadge';
import ProductCard from '@/components/products/ProductCard';
import CTABanner from '@/components/shared/CTABanner';
import { APPLICATION_LABELS } from '@/lib/constants';
import type { Product } from '@/lib/types';

interface ProductDetailPageProps {
  product: Product;
  relatedProducts: Product[];
}

export default function ProductDetailPage({ product, relatedProducts }: ProductDetailPageProps) {
  const [activeTab, setActiveTab] = useState<'specs' | 'certs' | 'docs'>('specs');

  const tabs = [
    { key: 'specs' as const, label: '기술 사양' },
    { key: 'certs' as const, label: '인증 정보' },
    { key: 'docs' as const, label: '자료 다운로드' },
  ];

  return (
    <>
      {/* Breadcrumb */}
      <div className="container-nk py-6 md:py-8">
        <nav className="flex items-center gap-2 text-sm text-nk-gray-400">
          <Link href="/products" className="hover:text-nkt-red transition-colors flex items-center gap-1">
            <ArrowLeft className="w-4 h-4" />
            제품
          </Link>
          <span>/</span>
          <span className="text-nk-gray-600">{product.name}</span>
        </nav>
      </div>

      {/* Product Hero */}
      <section className="pb-20 md:pb-24">
        <div className="container-nk">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Left — Product visual */}
            <ScrollReveal direction="left">
              <div className="glass-panel p-8 md:p-12">
                <div className="aspect-square rounded-xl bg-gradient-to-br from-nk-gray-50 to-nk-gray-100 border border-border-subtle relative overflow-hidden">
                  <Image
                    src={product.image}
                    alt={product.nameKo}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-contain p-6"
                    priority
                  />
                </div>
              </div>
            </ScrollReveal>

            {/* Right — Info */}
            <ScrollReveal direction="right">
              <div>
                <span className="badge-base badge-soft-red mb-2">
                  {product.categoryKo}
                </span>
                <h1 className="text-3xl md:text-4xl font-extrabold text-nk-gray-900 mb-2">
                  {product.name}
                </h1>
                <p className="text-sm text-nk-gray-400 mb-6">{product.nameKo}</p>

                {/* Certifications */}
                <div className="flex gap-2 mb-6">
                  {product.certifications.map((cert) => (
                    <CertificationBadge key={cert} type={cert as 'FM' | 'KFI' | 'UL'} size="lg" />
                  ))}
                </div>

                <p className="text-nk-gray-600 leading-relaxed mb-6">
                  {product.description}
                </p>

                {/* Applications */}
                <div className="mb-8">
                  <p className="text-xs text-nk-gray-400 mb-2 font-medium uppercase tracking-wider">적용 분야</p>
                  <div className="flex flex-wrap gap-2">
                    {product.applications.map((app) => (
                      <span
                        key={app}
                        className="badge-base badge-outline"
                      >
                        {APPLICATION_LABELS[app] || app}
                      </span>
                    ))}
                  </div>
                </div>

                {/* CTAs */}
                <div className="flex gap-4">
                  <Link href="/support/contact" className="btn-primary">
                    견적 요청
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link href="/support/contact" className="btn-secondary">
                    기술 문의
                  </Link>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Tabbed Content */}
      <section className="section-spacing">
        <div className="container-nk">
          {/* Tabs */}
          <div className="flex gap-1 mb-8 border-b border-border-subtle">
            {tabs.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`
                  px-6 py-3 text-sm font-medium transition-all relative
                  ${activeTab === tab.key
                    ? 'text-nkt-red'
                    : 'text-nk-gray-400 hover:text-nk-gray-600'
                  }
                `}
              >
                {tab.label}
                {activeTab === tab.key && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-nkt-red" />
                )}
              </button>
            ))}
          </div>

          {/* Tab content */}
          {activeTab === 'specs' && (
            <ScrollReveal>
              <GlassCard padding="lg">
                <h3 className="text-xl font-bold text-nk-gray-900 mb-6">기술 사양</h3>
                <div className="divide-y divide-border-subtle">
                  {Object.entries(product.specs).map(([key, value]) => (
                    <div key={key} className="flex justify-between py-4">
                      <span className="text-sm text-nk-gray-500">{key}</span>
                      <span className="text-sm text-nk-gray-900 font-mono font-medium">{value}</span>
                    </div>
                  ))}
                </div>
              </GlassCard>
            </ScrollReveal>
          )}

          {activeTab === 'certs' && (
            <ScrollReveal>
              <div className="grid md:grid-cols-3 gap-6">
                {product.certifications.map((cert) => (
                  <GlassCard key={cert} className="text-center">
                    <CertificationBadge type={cert as 'FM' | 'KFI' | 'UL'} size="lg" />
                    <p className="text-sm text-nk-gray-500 mt-4">
                      {cert === 'FM' && 'Factory Mutual 국제 안전 인증. 보험사 및 글로벌 FAB 요구사항 충족.'}
                      {cert === 'KFI' && '한국소방산업기술원 인정. 국내 법적 요건 충족 필수 인증.'}
                      {cert === 'UL' && 'Underwriters Laboratories 안전 인증. 북미 시장 진출 요건.'}
                    </p>
                  </GlassCard>
                ))}
              </div>
            </ScrollReveal>
          )}

          {activeTab === 'docs' && (
            <ScrollReveal>
              <GlassCard>
                <div className="space-y-3">
                  {[
                    { name: `${product.name} 제품 카탈로그`, type: 'PDF', size: '2.4 MB' },
                    { name: `${product.name} 기술 사양서`, type: 'PDF', size: '1.8 MB' },
                    { name: `${product.name} 설치 가이드`, type: 'PDF', size: '3.1 MB' },
                  ].map((doc) => (
                    <div
                      key={doc.name}
                      className="flex items-center justify-between p-4 rounded-lg bg-nk-gray-100/50 border border-border-subtle hover:border-border-default transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <FileText className="w-5 h-5 text-nkt-red" />
                        <div>
                          <p className="text-sm text-nk-gray-900 font-medium">{doc.name}</p>
                          <p className="text-xs text-nk-gray-400">{doc.type} · {doc.size}</p>
                        </div>
                      </div>
                      <button className="flex items-center gap-1 text-sm text-nkt-red hover:text-nkt-red-light transition-colors">
                        <Download className="w-4 h-4" />
                        다운로드
                      </button>
                    </div>
                  ))}
                </div>
              </GlassCard>
            </ScrollReveal>
          )}
        </div>
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="section-spacing">
          <div className="container-nk">
            <ScrollReveal>
              <h3 className="text-2xl font-bold text-nk-gray-900 mb-8">관련 제품</h3>
            </ScrollReveal>
            <div className="grid md:grid-cols-3 gap-6">
              {relatedProducts.map((p, idx) => (
                <ScrollReveal key={p.id} delay={idx * 100}>
                  <ProductCard product={p} />
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <CTABanner
        title={`${product.name}에 대해 더 알고 싶으신가요?`}
        subtitle="전문가가 귀사의 환경에 맞는 최적의 솔루션을 제안합니다."
      />
    </>
  );
}
