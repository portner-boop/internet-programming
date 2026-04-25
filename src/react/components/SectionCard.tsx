import type { ReactNode } from 'react';

interface SectionCardProps {
  title: string;
  subtitle: string;
  badge?: string;
  actions?: ReactNode;
  children: ReactNode;
}

export function SectionCard({ title, subtitle, badge, actions, children }: SectionCardProps) {
  return (
    <section className="card border-0 shadow-sm spa-section h-100">
      <div className="card-body p-4">
        <div className="d-flex flex-wrap justify-content-between align-items-start gap-3 mb-4">
          <div>
            {badge ? <span className="badge rounded-pill text-bg-light mb-2">{badge}</span> : null}
            <h2 className="h4 mb-1">{title}</h2>
            <p className="text-secondary mb-0">{subtitle}</p>
          </div>
          {actions ? <div className="d-flex flex-wrap gap-2">{actions}</div> : null}
        </div>
        {children}
      </div>
    </section>
  );
}
