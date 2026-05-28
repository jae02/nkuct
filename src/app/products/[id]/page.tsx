import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import productsRaw from '@/data/products.json';
import type { Product } from '@/lib/types';
import ProductDetailPage from './ProductDetailPage';

const products = productsRaw as unknown as Product[];

type Params = Promise<{ id: string }>;

export async function generateStaticParams() {
  return products.map((product) => ({ id: product.id }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { id } = await params;
  const product = products.find((p) => p.id === id);
  if (!product) return {};

  return {
    title: `${product.name} — ${product.categoryKo}`,
    description: product.description,
  };
}

export default async function Page({ params }: { params: Params }) {
  const { id } = await params;
  const product = products.find((p) => p.id === id);
  if (!product) notFound();

  // Find related products (same category, excluding current)
  const related = products.filter(
    (p) => p.category === product.category && p.id !== product.id
  ).slice(0, 3);

  return <ProductDetailPage product={product} relatedProducts={related} />;
}
