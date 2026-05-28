import { Metadata } from 'next';
import { Suspense } from 'react';
import ProductsPage from './ProductsPage';

export const metadata: Metadata = {
  title: '제품',
  description: 'NK UCT의 FM Approved 자동소화설비, 화염감지기, 열감지기, 제어반, 소화약제 전 제품 라인업을 확인하세요.',
};

export default function Page() {
  return (
    <Suspense>
      <ProductsPage />
    </Suspense>
  );
}
