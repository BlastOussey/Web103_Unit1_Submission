// Fade in cards on scroll
const cards = document.querySelectorAll(".restaurant-card");

if ("IntersectionObserver" in window && cards.length) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = "1";
          entry.target.style.transform = "translateY(0)";
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08 }
  );

  cards.forEach((card, i) => {
    card.style.opacity = "0";
    card.style.transform = "translateY(16px)";
    card.style.transition = `opacity 0.4s ease ${i * 0.06}s, transform 0.4s ease ${i * 0.06}s, background 0.18s ease`;
    observer.observe(card);
  });
}

// Keyboard nav on cards
document.querySelectorAll(".restaurant-card").forEach((card) => {
  card.setAttribute("tabindex", "0");
  card.setAttribute("role", "link");
  card.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      card.click();
    }
  });
});
