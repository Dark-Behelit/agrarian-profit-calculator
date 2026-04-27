import type { PropsWithChildren, ReactNode } from 'react';

interface CardProps extends PropsWithChildren {
  title?: string;
  subtitle?: string;
  rightAction?: ReactNode;
}

export const Card = ({ title, subtitle, rightAction, children }: CardProps) => (
  <section className="rounded-2xl bg-white p-4 shadow-card md:p-6">
    {(title || subtitle || rightAction) && (
      <header className="mb-4 flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-3">
        <div>
          {title && <h2 className="text-lg font-semibold text-slate-900 md:text-xl">{title}</h2>}
          {subtitle && <p className="text-sm text-slate-500">{subtitle}</p>}
        </div>
        {rightAction}
      </header>
    )}
    {children}
  </section>
);
