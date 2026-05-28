import { Metadata } from 'next';
import CompanyPage from './CompanyPage';

export const metadata: Metadata = {
  title: '회사소개',
  description: 'NK UCT는 일본 Hatsuta의 FM 인증 소화기술과 NKT의 25년 반도체 방재 노하우를 결합한 반도체·디스플레이 특화 방재 전문기업입니다.',
};

export default function Page() {
  return <CompanyPage />;
}
