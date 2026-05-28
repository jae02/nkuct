import { Metadata } from 'next';
import { FileText, Download, BookOpen, ShieldCheck, Wrench } from 'lucide-react';
import ScrollReveal from '@/components/shared/ScrollReveal';
import SectionHeading from '@/components/shared/SectionHeading';
import GlassCard from '@/components/shared/GlassCard';

export const metadata: Metadata = {
  title: '자료 다운로드',
  description: 'NK UCT 제품 카탈로그, 기술 사양서, 인증서, 설치 가이드를 다운로드하세요.',
};

const documents = [
  { category: '제품 카탈로그', icon: BookOpen, items: [
    { name: 'CABINEX Series 통합 카탈로그', type: 'PDF', size: '4.2 MB' },
    { name: 'FD Series 화염감지기 카탈로그', type: 'PDF', size: '2.1 MB' },
    { name: 'HD Series 열감지기 카탈로그', type: 'PDF', size: '1.8 MB' },
    { name: 'CP-NKT300 통합제어반 카탈로그', type: 'PDF', size: '3.0 MB' },
  ]},
  { category: '기술 사양서', icon: FileText, items: [
    { name: 'CABINEX-200 기술 사양서', type: 'PDF', size: '1.5 MB' },
    { name: 'CABINEX-500 기술 사양서', type: 'PDF', size: '1.8 MB' },
    { name: 'FD-UV3 기술 사양서', type: 'PDF', size: '1.2 MB' },
  ]},
  { category: '인증서', icon: ShieldCheck, items: [
    { name: 'FM Approval Certificate', type: 'PDF', size: '0.8 MB' },
    { name: 'KFI 인정서', type: 'PDF', size: '0.6 MB' },
    { name: 'UL Listing Certificate', type: 'PDF', size: '0.7 MB' },
  ]},
  { category: '설치 가이드', icon: Wrench, items: [
    { name: 'CABINEX 설치 매뉴얼', type: 'PDF', size: '5.4 MB' },
    { name: '유지보수 가이드', type: 'PDF', size: '2.8 MB' },
  ]},
];

export default function DownloadsPage() {
  return (
    <>
      <section className="relative py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-20" />
        <div className="container-nk relative z-10">
          <ScrollReveal>
            <SectionHeading badge="Downloads" title="자료 다운로드" subtitle="제품 카탈로그, 기술 사양서, 인증서 등 필요한 자료를 다운로드하세요." />
          </ScrollReveal>
        </div>
      </section>

      <section className="pb-24">
        <div className="container-nk max-w-4xl space-y-10">
          {documents.map((section, idx) => (
            <ScrollReveal key={section.category} delay={idx * 100}>
              <GlassCard padding="lg">
                <div className="flex items-center gap-3 mb-6">
                  <section.icon className="w-6 h-6 text-nkt-red" />
                  <h3 className="text-lg font-bold text-nk-gray-900">{section.category}</h3>
                </div>
                <div className="space-y-3">
                  {section.items.map((doc) => (
                    <div key={doc.name} className="flex items-center justify-between p-4 rounded-lg bg-nk-gray-100/50 border border-border-subtle hover:border-border-default transition-colors">
                      <div className="flex items-center gap-3">
                        <FileText className="w-5 h-5 text-nk-gray-400" />
                        <div>
                          <p className="text-sm text-nk-gray-900 font-medium">{doc.name}</p>
                          <p className="text-xs text-nk-gray-400">{doc.type} · {doc.size}</p>
                        </div>
                      </div>
                      <button className="flex items-center gap-1 text-sm text-nkt-red hover:text-nkt-red-light transition-colors">
                        <Download className="w-4 h-4" />
                        <span className="hidden sm:inline">다운로드</span>
                      </button>
                    </div>
                  ))}
                </div>
              </GlassCard>
            </ScrollReveal>
          ))}
        </div>
      </section>
    </>
  );
}
