'use client';

import { useState, useMemo } from 'react';
import { useSearchParams } from 'next/navigation';
import { Search, SlidersHorizontal } from 'lucide-react';
import ScrollReveal from '@/components/shared/ScrollReveal';
import SectionHeading from '@/components/shared/SectionHeading';
import ProductCard from '@/components/products/ProductCard';
import { APPLICATION_LABELS, CATEGORY_LABELS, CERTIFICATION_LABELS } from '@/lib/constants';
import productsRaw from '@/data/products.json';
import type { Product } from '@/lib/types';

const products = productsRaw as unknown as Product[];

export default function ProductsPage() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get('category') || '';

  const [selectedApplications, setSelectedApplications] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedCerts, setSelectedCerts] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState('');

  const toggleApplication = (app: string) => {
    setSelectedApplications((prev) =>
      prev.includes(app) ? prev.filter((a) => a !== app) : [...prev, app]
    );
  };

  const toggleCert = (cert: string) => {
    setSelectedCerts((prev) =>
      prev.includes(cert) ? prev.filter((c) => c !== cert) : [...prev, cert]
    );
  };

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      // Application filter
      if (selectedApplications.length > 0) {
        if (!selectedApplications.some((app) => product.applications.includes(app))) return false;
      }
      // Category filter
      if (selectedCategory && product.category !== selectedCategory) return false;
      // Certification filter
      if (selectedCerts.length > 0) {
        if (!selectedCerts.some((cert) => product.certifications.includes(cert))) return false;
      }
      // Search
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        return (
          product.name.toLowerCase().includes(q) ||
          product.nameKo.toLowerCase().includes(q) ||
          product.description.includes(q)
        );
      }
      return true;
    });
  }, [selectedApplications, selectedCategory, selectedCerts, searchQuery]);

  const clearFilters = () => {
    setSelectedApplications([]);
    setSelectedCategory('');
    setSelectedCerts([]);
    setSearchQuery('');
  };

  const hasFilters = selectedApplications.length > 0 || selectedCategory || selectedCerts.length > 0 || searchQuery;

  return (
    <>
      {/* Header */}
      <section className="relative py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-20" />
        <div className="container-nk relative z-10">
          <ScrollReveal>
            <SectionHeading
              badge="Products"
              title="제품 카탈로그"
              subtitle="FM Approved, KFI 인정 자동소화 시스템 전 제품 라인업"
            />
          </ScrollReveal>
        </div>
      </section>

      {/* Filter + Grid */}
      <section className="pb-24">
        <div className="container-nk">
          {/* Filter bar */}
          <div className="glass-panel p-6 mb-6 sticky top-[var(--nav-height)] z-30">
            <div className="flex items-center gap-3 mb-4">
              <SlidersHorizontal className="w-5 h-5 text-nkt-red" />
              <span className="text-sm font-semibold text-nk-gray-900">필터</span>
              {hasFilters && (
                <button
                  onClick={clearFilters}
                  className="ml-auto text-xs text-nkt-red hover:text-nkt-red-light transition-colors"
                >
                  필터 초기화
                </button>
              )}
            </div>

            {/* Application chips */}
            <div className="mb-4">
              <p className="text-xs text-nk-gray-400 mb-2 font-medium">적용 분야</p>
              <div className="flex flex-wrap gap-2">
                {Object.entries(APPLICATION_LABELS).map(([key, label]) => (
                  <button
                    key={key}
                    onClick={() => toggleApplication(key)}
                    className={`
                      px-3 py-1.5 text-xs font-medium rounded-full border transition-all
                      ${selectedApplications.includes(key)
                        ? 'bg-nkt-red/20 text-nkt-red border-nkt-red/40'
                        : 'bg-nk-gray-100/50 text-nk-gray-500 border-border-subtle hover:border-nk-gray-400'
                      }
                    `}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col md:flex-row gap-4">
              {/* Category dropdown */}
              <div className="flex-1">
                <p className="text-xs text-nk-gray-400 mb-2.5 font-medium">제품 분류</p>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="input-field py-2"
                >
                  <option value="">전체</option>
                  {Object.entries(CATEGORY_LABELS).map(([key, label]) => (
                    <option key={key} value={key}>{label}</option>
                  ))}
                </select>
              </div>

              {/* Certification toggles */}
              <div className="flex-1">
                <p className="text-xs text-nk-gray-400 mb-2.5 font-medium">인증</p>
                <div className="flex gap-2">
                  {Object.entries(CERTIFICATION_LABELS).map(([key, cert]) => (
                    <button
                      key={key}
                      onClick={() => toggleCert(key)}
                      className={`
                        px-3.5 py-2 text-xs font-semibold rounded-full border transition-all
                        ${selectedCerts.includes(key)
                          ? cert.color
                          : 'bg-nk-gray-100/50 text-nk-gray-500 border-border-subtle hover:border-nk-gray-400'
                        }
                      `}
                    >
                      {cert.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Search */}
              <div className="flex-1">
                <p className="text-xs text-nk-gray-400 mb-2.5 font-medium">검색</p>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-nk-gray-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="모델명, 키워드..."
                    className="input-field pl-9 py-2"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Results count */}
          <p className="text-sm text-nk-gray-400 mb-8">
            {filteredProducts.length}개 제품
          </p>

          {/* Product grid */}
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProducts.map((product, idx) => (
                <ScrollReveal key={product.id} delay={idx * 80}>
                  <ProductCard product={product} />
                </ScrollReveal>
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <p className="text-nk-gray-400 text-lg mb-2">검색 결과가 없습니다.</p>
              <button onClick={clearFilters} className="text-sm text-nkt-red hover:underline">
                필터 초기화
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
