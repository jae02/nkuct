import HeroSection from '@/components/home/HeroSection';
import SolutionPreview from '@/components/home/SolutionPreview';
import ProductHighlight from '@/components/home/ProductHighlight';
import PartnerLogos from '@/components/home/PartnerLogos';
import CTABanner from '@/components/shared/CTABanner';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <SolutionPreview />
      <ProductHighlight />
      <PartnerLogos />
      <CTABanner
        title="반도체 생산라인의 화재 안전, NK UCT가 책임집니다."
        subtitle="FM 인증 자동소화 시스템으로 귀사의 생산라인을 보호하세요. 무료 현장 진단부터 시작합니다."
        primaryLabel="견적 요청"
        primaryHref="/support/contact"
        secondaryLabel="기술 문의"
        secondaryHref="/support/contact"
      />
    </>
  );
}
