import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import solutionsRaw from '@/data/solutions.json';
import type { Solution } from '@/lib/types';
import SolutionDetailPage from './SolutionDetailPage';

const solutions = solutionsRaw as unknown as Solution[];

type Params = Promise<{ slug: string }>;

export async function generateStaticParams() {
  return solutions.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const solution = solutions.find((s) => s.slug === slug);
  if (!solution) return {};

  return {
    title: `${solution.title} — 솔루션`,
    description: solution.shortDescription,
  };
}

export default async function Page({ params }: { params: Params }) {
  const { slug } = await params;
  const solution = solutions.find((s) => s.slug === slug);
  if (!solution) notFound();

  return <SolutionDetailPage solution={solution} />;
}
