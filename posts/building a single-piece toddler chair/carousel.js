document.querySelectorAll(".carousel").forEach((carousel) => {
  const slides = carousel.querySelectorAll(".carousel__slide");
  const previous = carousel.querySelector(".carousel__previous");
  const next = carousel.querySelector(".carousel__next");
  let current = 0;

  function showSlide(index) {
    current = (index + slides.length) % slides.length;

    slides.forEach((slide, i) => {
      slide.hidden = i !== current;
    });
  }

  previous.addEventListener("click", () => showSlide(current - 1));
  next.addEventListener("click", () => showSlide(current + 1));

  showSlide(0);
});