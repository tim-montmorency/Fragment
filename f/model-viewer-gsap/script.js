gsap.registerPlugin(ScrollTrigger);

const monEpee = document.querySelector("#sword");
const camera = { theta: 0 };

gsap.to(camera, {
  theta: 360,
  // duration: 6,
  ease: "none",
  repeat: -1,
  onUpdate: () => {
    monEpee.cameraOrbit = `${camera.theta}deg 75deg 105%`;
  },
  scrollTrigger: {
    trigger: monEpee,
    start: "top top",
    // end: "+=1000",
    pin: true,
    scrub: true,
  },
});
