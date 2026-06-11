import confetti from "canvas-confetti";

export function fireCelebration(particleCount = 130) {
  confetti({
    particleCount,
    spread: 80,
    startVelocity: 40,
    scalar: 1.1,
    origin: { y: 0.62 },
    colors: ["#FF7606", "#FFDC49", "#FFFFFF", "#2F1A1B"],
  });
}
