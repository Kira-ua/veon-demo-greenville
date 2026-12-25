// The sticky plan follows the stage being read. Without scripting it shows the finished plot.
const plan = document.querySelector<HTMLElement>(".plan--main");
const steps = document.querySelectorAll<HTMLElement>("[data-step]");
if (plan && "IntersectionObserver" in window) {
  plan.dataset.stage = "1";
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) plan.dataset.stage = (e.target as HTMLElement).dataset.step;
  }, { rootMargin: "-40% 0px -59% 0px" });
  steps.forEach((s) => io.observe(s));
}
export {};
