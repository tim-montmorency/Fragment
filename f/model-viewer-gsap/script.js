gsap.registerPlugin(ScrollTrigger);

const camera = { theta: 0 };

gsap.to("#sword", {
  theta: 360,
  duration: 6,
  ease: "none",
  repeat: -1,
  onUpdate: () => {
    vitrine.cameraOrbit = `${camera.theta}deg 75deg 105%`;
  },

  scrollTrigger: {
    trigger: "#sword",
    start: "top top",
    // end: "+=1000",
    pin: true,
    scrub: true,
  },
});
