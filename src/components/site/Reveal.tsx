import { useEffect, useRef, useState, type ElementType, type ReactNode, type CSSProperties } from "react";

export function useInView<T extends Element>(options: IntersectionObserverInit = { threshold: 0.15 }) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) {
        setInView(true);
        io.disconnect();
      }
    }, options);
    io.observe(el);
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return { ref, inView };
}

export function Reveal({
  as: Tag = "div",
  children,
  className = "",
  delay = 0,
  mask = false,
}: {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  delay?: number;
  mask?: boolean;
}) {
  const { ref, inView } = useInView<HTMLElement>();
  const style: CSSProperties = { transitionDelay: `${delay}ms` };
  return (
    <Tag
      ref={ref}
      style={style}
      className={`${mask ? "mask-reveal" : "reveal"} ${inView ? "is-in" : ""} ${className}`}
    >
      {children}
    </Tag>
  );
}
