document.addEventListener("DOMContentLoaded", () => {
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-item");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const category = btn.dataset.filter;
      projectCards.forEach((card) => {
        const match = category === "all" || card.dataset.category === category;
        card.style.display = match ? "block" : "none";
      });
    });
  });

  const form = document.getElementById("inquiryForm");
  const msg = document.getElementById("formSuccess");
  if (form && msg) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      msg.style.display = "block";
      form.reset();
    });
  }
});