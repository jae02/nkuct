'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import CertificationBadge from '@/components/shared/CertificationBadge';
import type { Product } from '@/lib/types';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const specEntries = Object.entries(product.specs).slice(0, 3);

  return (
    <Link
      href={`/products/${product.id}`}
      className="glass-card block group h-full flex flex-col"
    >
      {/* Product image */}
      <div className="aspect-[4/3] rounded-xl bg-gradient-to-br from-nk-gray-50 to-nk-gray-100 border border-border-subtle mb-4 relative overflow-hidden">
        <Image
          src={product.image}
          alt={product.nameKo}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-contain p-4 group-hover:scale-105 transition-transform duration-500"
        />
        {product.featured && (
          <span className="absolute top-3 right-3 px-2 py-0.5 text-[10px] font-semibold rounded-full bg-nkt-red text-white z-10">
            Featured
          </span>
        )}
      </div>

      {/* Info */}
      <div className="flex-1">
        <div className="flex items-start justify-between gap-2 mb-2">
          <div>
            <h3 className="text-lg font-bold text-nk-gray-900 group-hover:text-nkt-red transition-colors">
              {product.name}
            </h3>
            <p className="text-xs text-nk-gray-400">{product.categoryKo}</p>
          </div>
        </div>

        {/* Certifications */}
        <div className="flex gap-1.5 mb-3">
          {product.certifications.map((cert) => (
            <CertificationBadge
              key={cert}
              type={cert as 'FM' | 'KFI' | 'UL'}
              size="sm"
              showLabel={false}
            />
          ))}
        </div>

        <p className="text-sm text-nk-gray-500 leading-relaxed mb-4 line-clamp-2">
          {product.description}
        </p>

        {/* Key specs */}
        <div className="space-y-1.5 mb-4">
          {specEntries.map(([key, value]) => (
            <div key={key} className="flex justify-between text-xs">
              <span className="text-nk-gray-400">{key}</span>
              <span className="text-nk-gray-600 font-mono">{value}</span>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <span className="inline-flex items-center gap-1 text-sm text-nkt-red font-medium group-hover:gap-2 transition-all mt-auto">
        상세보기
        <ArrowRight className="w-4 h-4" />
      </span>
    </Link>
  );
}
