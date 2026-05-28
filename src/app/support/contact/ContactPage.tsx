'use client';

import { useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { Send, Phone, Mail, MapPin, CheckCircle2 } from 'lucide-react';
import ScrollReveal from '@/components/shared/ScrollReveal';
import SectionHeading from '@/components/shared/SectionHeading';
import GlassCard from '@/components/shared/GlassCard';
import { SITE_CONFIG } from '@/lib/constants';

export default function ContactPage() {
  const searchParams = useSearchParams();
  const isRFQ = searchParams.get('type') === 'rfq';
  const [formData, setFormData] = useState({
    type: isRFQ ? 'rfq' : 'inquiry', company: '', name: '', email: '', phone: '', subject: '', message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => { e.preventDefault(); setSubmitted(true); };

  if (submitted) {
    return (
      <section className="section-spacing">
        <div className="container-nk max-w-xl text-center">
          <ScrollReveal>
            <div className="glass-panel p-12">
              <CheckCircle2 className="w-16 h-16 text-success-green mx-auto mb-6" />
              <h2 className="text-2xl font-bold text-nk-gray-900 mb-4">문의가 접수되었습니다.</h2>
              <p className="text-nk-gray-500 mb-2">전문 엔지니어가 확인 후 <strong className="text-nk-gray-900">48시간 이내</strong> 회신드리겠습니다.</p>
              <p className="text-sm text-nk-gray-400">급한 문의는 <a href={`tel:${SITE_CONFIG.contact.phone}`} className="text-nkt-red hover:underline">{SITE_CONFIG.contact.phone}</a>으로 연락 바랍니다.</p>
            </div>
          </ScrollReveal>
        </div>
      </section>
    );
  }

  const inputClass = "input-field";

  return (
    <>
      <section className="relative py-16 overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-20" />
        <div className="container-nk relative z-10">
          <ScrollReveal>
            <SectionHeading badge={isRFQ ? 'RFQ' : 'Contact'} title={isRFQ ? '견적 요청' : '기술 문의'} subtitle="전문 엔지니어가 48시간 이내 회신합니다." />
          </ScrollReveal>
        </div>
      </section>

      <section className="pb-20">
        <div className="container-nk">
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <ScrollReveal>
                <GlassCard padding="lg">
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <label className="block text-sm font-medium text-nk-gray-600 mb-2">문의 유형</label>
                      <select name="type" value={formData.type} onChange={handleChange} className={inputClass}>
                        <option value="inquiry">기술 문의</option>
                        <option value="rfq">견적 요청</option>
                        <option value="maintenance">유지보수 신청</option>
                      </select>
                    </div>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div><label className="block text-sm font-medium text-nk-gray-600 mb-2">회사명 *</label><input type="text" name="company" value={formData.company} onChange={handleChange} required className={inputClass} placeholder="예: 삼성전자" /></div>
                      <div><label className="block text-sm font-medium text-nk-gray-600 mb-2">담당자명 *</label><input type="text" name="name" value={formData.name} onChange={handleChange} required className={inputClass} placeholder="홍길동" /></div>
                    </div>
                    <div className="grid md:grid-cols-2 gap-5">
                      <div><label className="block text-sm font-medium text-nk-gray-600 mb-2">이메일 *</label><input type="email" name="email" value={formData.email} onChange={handleChange} required className={inputClass} placeholder="email@company.com" /></div>
                      <div><label className="block text-sm font-medium text-nk-gray-600 mb-2">연락처</label><input type="tel" name="phone" value={formData.phone} onChange={handleChange} className={inputClass} placeholder="010-0000-0000" /></div>
                    </div>
                    <div><label className="block text-sm font-medium text-nk-gray-600 mb-2">제목 *</label><input type="text" name="subject" value={formData.subject} onChange={handleChange} required className={inputClass} placeholder="문의 제목" /></div>
                    <div><label className="block text-sm font-medium text-nk-gray-600 mb-2">내용 *</label><textarea name="message" value={formData.message} onChange={handleChange} required rows={6} className={`${inputClass} resize-none`} placeholder="문의 내용을 상세히 작성해주세요." /></div>
                    <button type="submit" className="btn-primary w-full justify-center text-base py-3.5"><Send className="w-5 h-5" />문의 보내기</button>
                  </form>
                </GlassCard>
              </ScrollReveal>
            </div>
            <div>
              <ScrollReveal delay={200}>
                <div className="space-y-6">
                  <GlassCard>
                    <h3 className="text-lg font-bold text-nk-gray-900 mb-4">연락처</h3>
                    <div className="space-y-4">
                      <a href={`tel:${SITE_CONFIG.contact.phone}`} className="flex items-center gap-3 text-sm text-nk-gray-500 hover:text-nkt-red transition-colors"><Phone className="w-5 h-5 text-nkt-red" />{SITE_CONFIG.contact.phone}</a>
                      <a href={`mailto:${SITE_CONFIG.contact.email}`} className="flex items-center gap-3 text-sm text-nk-gray-500 hover:text-nkt-red transition-colors"><Mail className="w-5 h-5 text-nkt-red" />{SITE_CONFIG.contact.email}</a>
                      <div className="flex items-start gap-3 text-sm text-nk-gray-500"><MapPin className="w-5 h-5 text-nkt-red shrink-0 mt-0.5" />{SITE_CONFIG.contact.address}</div>
                    </div>
                  </GlassCard>
                  <GlassCard>
                    <h3 className="text-lg font-bold text-nk-gray-900 mb-5">응답 시간</h3>
                    <div className="space-y-3 text-sm text-nk-gray-500">
                      <div className="flex justify-between"><span>기술 문의</span><span className="text-nk-gray-900 font-medium">48시간 이내</span></div>
                      <div className="flex justify-between"><span>견적 요청</span><span className="text-nk-gray-900 font-medium">1~2주</span></div>
                      <div className="flex justify-between"><span>긴급 유지보수</span><span className="text-nk-gray-900 font-medium">24시간 대응</span></div>
                    </div>
                  </GlassCard>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
