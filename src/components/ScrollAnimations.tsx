"use client";

import { useEffect, useRef, ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Wraps each section with GSAP ScrollTrigger animations.
 * Adds smooth reveal, parallax, and cinematic transitions between sections.
 */
export function ScrollSection({
  children,
  className = "",
  animation = "fade-up",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  animation?: "fade-up" | "fade-left" | "fade-right" | "scale-up" | "clip-reveal" | "parallax-up";
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !ref.current) return;

    const el = ref.current;
    let fromVars: gsap.TweenVars = {};
    let toVars: gsap.TweenVars = {};

    switch (animation) {
      case "fade-up":
        fromVars = { opacity: 0, y: 80 };
        toVars = { opacity: 1, y: 0, duration: 1.2, ease: "power3.out" };
        break;
      case "fade-left":
        fromVars = { opacity: 0, x: -100 };
        toVars = { opacity: 1, x: 0, duration: 1.2, ease: "power3.out" };
        break;
      case "fade-right":
        fromVars = { opacity: 0, x: 100 };
        toVars = { opacity: 1, x: 0, duration: 1.2, ease: "power3.out" };
        break;
      case "scale-up":
        fromVars = { opacity: 0, scale: 0.85 };
        toVars = { opacity: 1, scale: 1, duration: 1.4, ease: "power3.out" };
        break;
      case "clip-reveal":
        fromVars = { clipPath: "inset(100% 0% 0% 0%)" };
        toVars = { clipPath: "inset(0% 0% 0% 0%)", duration: 1.4, ease: "power4.out" };
        break;
      case "parallax-up":
        fromVars = { opacity: 0, y: 120 };
        toVars = { opacity: 1, y: 0, duration: 1.6, ease: "power2.out" };
        break;
    }

    gsap.fromTo(el, fromVars, {
      ...toVars,
      delay,
      scrollTrigger: {
        trigger: el,
        start: "top 85%",
        end: "top 20%",
        toggleActions: "play none none none",
      },
    });

    return () => {
      ScrollTrigger.getAll().forEach((t) => {
        if (t.trigger === el) t.kill();
      });
    };
  }, [animation, delay]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

/**
 * Initialize global smooth scroll-triggered effects.
 * Call once at the top level.
 */
export function useGSAPScrollSetup() {
  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    // Smooth pinned hero parallax - hero fades and scales as you scroll away
    const hero = document.querySelector("#hero-section");
    if (hero) {
      gsap.to(hero, {
        scale: 0.92,
        opacity: 0.3,
        scrollTrigger: {
          trigger: hero,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });
    }

    // Section divider lines that draw in
    const sections = document.querySelectorAll(".gsap-section");
    sections.forEach((section) => {
      // Background color crossfade
      gsap.fromTo(
        section,
        { opacity: 0.7 },
        {
          opacity: 1,
          scrollTrigger: {
            trigger: section,
            start: "top 90%",
            end: "top 40%",
            scrub: 0.5,
          },
        }
      );
    });

    // Stagger children inside sections with .gsap-stagger class
    const staggerGroups = document.querySelectorAll(".gsap-stagger");
    staggerGroups.forEach((group) => {
      const children = group.children;
      gsap.fromTo(
        children,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: group,
            start: "top 80%",
            toggleActions: "play none none none",
          },
        }
      );
    });

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);
}
