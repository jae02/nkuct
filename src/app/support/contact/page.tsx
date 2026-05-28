import { Metadata } from 'next';
import { Suspense } from 'react';
import ContactPage from './ContactPage';

export const metadata: Metadata = {
  title: '기술 문의 / 견적 요청',
  description: 'NK UCT에 기술 문의 또는 견적을 요청하세요. 전문 엔지니어가 48시간 이내 회신합니다.',
};

export default function Page() {
  return (
    <Suspense>
      <ContactPage />
    </Suspense>
  );
}
