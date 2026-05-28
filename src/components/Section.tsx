import { useEffect, useRef, type ReactNode } from 'react';

export function Section({
  id,
  title,
  subtitle,
  children,
}: {
  id: string;
  title: string;
  subtitle?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      entries => {
        entries.forEach(e => {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section ref={ref} id={id} className="reveal py-16 border-t border-border">
      <h2 className="text-2xl mb-2 font-semibold">{title}</h2>
      {subtitle && <p className="text-muted text-base mb-8 max-w-[62ch] leading-relaxed">{subtitle}</p>}
      {!subtitle && <div className="mb-8" />}
      {children}
    </section>
  );
}
