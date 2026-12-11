import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

// One quiet, one-time reveal language for every landing-page section.
const desktopReveal = {
  hidden: { opacity: 0, y: "var(--ds-space-lg)" },
  visible: { opacity: 1, y: 0 },
};
const mobileReveal = {
  hidden: { opacity: 0, y: "var(--ds-space-sm)" },
  visible: { opacity: 1, y: 0 },
};

export function useLandingReveal() {
  const reducedMotion = useReducedMotion();
  const [mobile, setMobile] = useState(() =>
    typeof window !== "undefined" && window.matchMedia("(max-width: 639px)").matches
  );

  useEffect(() => {
    const media = window.matchMedia("(max-width: 639px)");
    const update = () => setMobile(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  return {
    variants: mobile ? mobileReveal : desktopReveal,
    initial: reducedMotion ? false as const : "hidden",
    animate: reducedMotion ? "visible" : undefined,
    whileInView: "visible",
    viewport: { once: true, amount: 0.06 },
    transition: {
      duration: reducedMotion ? 0 : mobile ? 0.48 : 0.72,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  };
}
