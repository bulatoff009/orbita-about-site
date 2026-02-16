const revealItems = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.14,
  rootMargin: "0px 0px -30px 0px"
});

revealItems.forEach((item, index) => {
  item.style.transitionDelay = `${Math.min(index * 0.04, 0.28)}s`;
  revealObserver.observe(item);
});
