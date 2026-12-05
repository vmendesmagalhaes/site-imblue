import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn, prefersReducedMotion } from "@/lib/utils";

interface RevealProps {
  children: ReactNode;
  className?: string;
}

function supportsScrollViewTimeline(): boolean {
  if (typeof CSS === "undefined" || typeof CSS.supports !== "function") return false;
  return CSS.supports("(animation-timeline: view()) and (animation-range: entry)");
}

export const Reveal = ({ children, className }: RevealProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const useNativeTimeline = supportsScrollViewTimeline();
  const [visible, setVisible] = useState(() => prefersReducedMotion() || useNativeTimeline);

  useEffect(() => {
    if (visible || useNativeTimeline) return;
    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [visible, useNativeTimeline]);

  return (
    <div
      ref={ref}
      className={cn(
        useNativeTimeline
          ? "reveal-view"
          : cn(
              "transition-all duration-700 ease-out motion-reduce:transition-none",
              visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
            ),
        className
      )}
    >
      {children}
    </div>
  );
};
