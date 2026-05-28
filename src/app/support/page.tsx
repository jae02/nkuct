import { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, MessageSquare, FileText, HelpCircle } from 'lucide-react';
import ScrollReveal from '@/components/shared/ScrollReveal';
import SectionHeading from '@/components/shared/SectionHeading';
import GlassCard from '@/components/shared/GlassCard';

export const metadata: Metadata = {
  title: '고객지원',
  description: 'NK UCT 기술 문의, 견적 요청, 자료 다운로드, FAQ — 전문가의 빠른 응답을 받아보세요.',
};

export default function SupportPage() {
  const supportCards = [
    {
      icon: MessageSquare,
      title: '기술 문의 / 견적 요청',
      description: '프로젝트에 대한 기술 상담 또는 견적을 요청하세요. 전문 엔지니어가 48시간 이내 회신합니다.',
      href: '/support/contact',
      cta: '문의하기',
    },
    {
      icon: FileText,
      title: '자료 다운로드',
      description: '제품 카탈로그, 기술 사양서, 인증서, 설치 가이드 등 각종 기술 자료를 다운로드하세요.',
      href: '/support/downloads',
      cta: '자료실 바로가기',
    },
    {
      icon: HelpCircle,
      title: 'FAQ',
      description: '자주 묻는 질문과 답변을 확인하세요. 제품, 설치, 유지보수에 대한 궁금증을 해결합니다.',
      href: '#faq',
      cta: 'FAQ 보기',
    },
  ];

  const faqs = [
    {
      question: 'CABINEX 자동소화 시스템의 주요 소화약제는 무엇인가요?',
      answer: '고순도 CO₂(이산화탄소)를 사용합니다. CO₂는 잔여물이 없고 장비에 손상을 주지 않아 반도체·디스플레이 장비에 최적화된 소화약제입니다.',
    },
    {
      question: 'FM Approved 인증이란 무엇인가요?',
      answer: 'FM Approved는 미국 Factory Mutual에서 발급하는 국제 안전 인증으로, 산업 재산 보호 분야에서 가장 권위 있는 인증 중 하나입니다. 삼성, SK 등 주요 반도체 FAB에서 FM 인증 제품 사용을 요구합니다.',
    },
    {
      question: '설치 후 유지보수는 어떻게 이루어지나요?',
      answer: '정기 점검(분기/반기), 약제 충전, 감지기 교정, 제어반 업데이트 등 포괄적인 유지보수 서비스를 제공합니다. 24시간 비상 대응 체계도 운영합니다.',
    },
    {
      question: '기존 시설에 추가 설치가 가능한가요?',
      answer: '네, 기존 클린룸 및 생산 장비에 맞춤형으로 설계·시공이 가능합니다. 현장 실사 후 최적의 설치 방안을 제안합니다.',
    },
    {
      question: '견적 요청에서 납품까지 얼마나 걸리나요?',
      answer: '프로젝트 규모에 따라 다르지만, 일반적으로 견적 제출 1~2주, 설계·제작 4~8주, 설치·시운전 2~4주 정도 소요됩니다.',
    },
  ];

  return (
    <>
      {/* Hero */}
      <section className="relative py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-20" />
        <div className="container-nk relative z-10">
          <ScrollReveal>
            <SectionHeading
              badge="Support"
              title="고객지원"
              subtitle="전문 엔지니어가 빠르고 정확하게 응답합니다."
            />
          </ScrollReveal>
        </div>
      </section>

      {/* Support cards */}
      <section className="pb-24">
        <div className="container-nk">
          <div className="grid md:grid-cols-3 gap-8">
            {supportCards.map((card, idx) => (
              <ScrollReveal key={card.title} delay={idx * 100}>
                <Link href={card.href} className="block h-full">
                  <GlassCard className="h-full flex flex-col group" padding="lg">
                    <div className="w-14 h-14 rounded-xl bg-nkt-red/10 border border-nkt-red/20 flex items-center justify-center mb-5 group-hover:bg-nkt-red/20 transition-colors">
                      <card.icon className="w-7 h-7 text-nkt-red" />
                    </div>
                    <h3 className="text-xl font-bold text-nk-gray-900 mb-2">{card.title}</h3>
                    <p className="text-sm text-nk-gray-500 leading-relaxed flex-1 mb-4">
                      {card.description}
                    </p>
                    <span className="inline-flex items-center gap-1 text-sm text-nkt-red font-medium group-hover:gap-2 transition-all">
                      {card.cta}
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </GlassCard>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="section-spacing">
        <div className="container-nk max-w-3xl">
          <ScrollReveal>
            <SectionHeading badge="FAQ" title="자주 묻는 질문" />
          </ScrollReveal>

          <div className="space-y-5">
            {faqs.map((faq, idx) => (
              <ScrollReveal key={idx} delay={idx * 80}>
                <details className="glass-card group" open={idx === 0}>
                  <summary className="p-6 cursor-pointer list-none flex items-start justify-between gap-4">
                    <span className="text-nk-gray-900 font-medium">{faq.question}</span>
                    <span className="text-nkt-red text-xl shrink-0 group-open:rotate-45 transition-transform">+</span>
                  </summary>
                  <div className="px-6 pb-6 pt-0">
                    <p className="text-sm text-nk-gray-500 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </details>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
