interface StatusBannerProps {
  message: string;
  tone?: 'primary' | 'danger';
}

export function StatusBanner({ message, tone = 'primary' }: StatusBannerProps) {
  return <div className={`alert alert-${tone} border-0 shadow-sm mb-4`}>{message}</div>;
}
