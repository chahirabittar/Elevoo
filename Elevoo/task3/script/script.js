const elements = document.querySelectorAll(".feature, .review, .plan");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.2 }
);
elements.forEach((el) => observer.observe(el));

document.querySelectorAll(".plan-btn").forEach((button) => {
  button.addEventListener("click", (e) => {
    e.preventDefault();
    alert(
      `You selected the ${
        button.parentElement.querySelector("h3").textContent
      } plan! 🎉`
    );
  });
});
