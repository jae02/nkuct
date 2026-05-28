'use client';

interface CertificationBadgeProps {
  type: 'FM' | 'KFI' | 'UL';
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
}

const CERT_DATA = {
  FM: {
    label: 'FM Approved',
    description: 'Factory Mutual 국제 인증',
    colorClass: 'badge-fm',
  },
  KFI: {
    label: 'KFI 인정',
    description: '한국소방산업기술원 인정',
    colorClass: 'badge-kfi',
  },
  UL: {
    label: 'UL Listed',
    description: 'Underwriters Laboratories 인증',
    colorClass: 'badge-ul',
  },
};

export default function CertificationBadge({
  type,
  size = 'md',
  showLabel = true,
}: CertificationBadgeProps) {
  const cert = CERT_DATA[type];
  const sizeClasses = {
    sm: 'badge-base text-[10px] py-0.5',
    md: 'badge-base',
    lg: 'badge-base px-4 py-1.5 text-sm',
  };

  return (
    <span
      className={`
        inline-flex items-center gap-1 font-semibold rounded-full
        ${cert.colorClass}
        ${sizeClasses[size]}
      `}
      title={cert.description}
    >
      {showLabel ? cert.label : type}
    </span>
  );
}
