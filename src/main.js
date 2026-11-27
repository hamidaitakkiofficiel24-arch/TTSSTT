import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./styles.css";

gsap.registerPlugin(ScrollTrigger);

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const featureButtons = [...document.querySelectorAll(".block-feature")];

featureButtons.forEach((button) => {
  button.addEventListener("click", () => {
    featureButtons.forEach((item) => {
      const active = item === button;
      item.dataset.active = String(active);
      item.setAttribute("aria-pressed", String(active));
    });

    if (!reducedMotion) {
      gsap.fromTo(button.querySelector(".block-feature-icon"), { scale: 0.82, rotate: -8 }, { scale: 1, rotate: 0, duration: 0.45, ease: "back.out(2)" });
    }
  });
});

if (!reducedMotion) {
  const intro = gsap.timeline({ defaults: { ease: "power3.out" } });

  intro
    .from(".site-header", { y: -18, autoAlpha: 0, duration: 0.65 })
    .from(".hero-content > *", { y: 24, autoAlpha: 0, duration: 0.7, stagger: 0.12 }, "-=0.25")
    .from(".hero-image", { y: 30, autoAlpha: 0, duration: 0.8 }, "-=0.3");

  const revealGroups = [
    { selector: ".feature-item", trigger: ".features-section" },
    { selector: ".blocks-section .section-heading > *", trigger: ".blocks-section", stagger: 0.12 },
    { selector: ".block-feature", trigger: ".blocks-layout", stagger: 0.12 },
    { selector: ".blocks-preview", trigger: ".blocks-layout" },
    { selector: ".showcase-image, .showcase-copy > *", trigger: ".showcase-layout", stagger: 0.14 },
    { selector: ".tracking-copy > *, .tracking-card", trigger: ".tracking-layout", stagger: 0.12 },
    { selector: ".pricing-heading > *, .pricing-card", trigger: ".pricing-section", stagger: 0.1 },
    { selector: ".testimonial > *", trigger: ".testimonial", stagger: 0.14 },
    { selector: ".footer-cta > *, .footer-bottom > *", trigger: ".site-footer", stagger: 0.1 },
  ];

  revealGroups.forEach(({ selector, trigger, stagger = 0 }) => {
    gsap.fromTo(
      selector,
      { y: 28, autoAlpha: 0 },
      {
        y: 0,
        autoAlpha: 1,
        duration: 0.75,
        stagger,
        ease: "power3.out",
        scrollTrigger: {
          trigger,
          start: "top 86%",
          once: true,
        },
      }
    );
  });

  gsap.to(".tracking-card-main", {
    y: -8,
    duration: 2.8,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut",
    delay: 0.9,
  });

  gsap.to(".tracking-card-small", {
    y: 9,
    duration: 3.2,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut",
    delay: 1.1,
  });
}
