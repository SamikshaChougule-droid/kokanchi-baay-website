
import { useEffect, useRef, useState } from "react";

const ScrollReveal = ({
  children,
  className = "",
  delay = 0,
  direction = "up",
  threshold = 0.12,
  once = true,
  as: Tag = "div",
}) => {
  const elementRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = elementRef.current;

    if (!element) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);

          if (once) {
            observer.unobserve(element);
          }
        } else if (!once) {
          setIsVisible(false);
        }
      },
      {
        threshold: Math.min(Math.max(threshold, 0), 1),
        rootMargin: "0px 0px -45px 0px",
      }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [threshold, once]);

  const validDirections = ["up", "down", "left", "right", "fade", "zoom"];
  const safeDirection = validDirections.includes(direction)
    ? direction
    : "up";

  return (
    <Tag
      ref={elementRef}
      className={[
        "kb-reveal",
        `kb-reveal-${safeDirection}`,
        isVisible ? "is-visible" : "",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      style={{
        "--kb-reveal-delay": `${Math.max(0, delay)}ms`,
      }}
    >
      {children}
    </Tag>
  );
};

export default ScrollReveal;
