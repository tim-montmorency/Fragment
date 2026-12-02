gsap.registerPlugin(ScrollTrigger);

const camera = { theta: 0 };

gsap.to("#sword", {
  scrollTrigger: {
    trigger: "#sword",
    start: "top top",
    // end: "+=1000",
    pin: true,
    scrub: true,
  },
});
