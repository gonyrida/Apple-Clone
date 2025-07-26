import "./carousel.css";

export class CarouselComponent extends HTMLElement {
  static get observedAttributes() {
    return ["slides"];
  }

  constructor() {
    super();
  }

  connectedCallback() {
    this.render();
    setTimeout(() => this.setupCarousel(), 0);
  }

  attributeChangedCallback(name, oldValue, newValue) {
    if (name === "slides" && oldValue !== newValue) {
      this.render();
      setTimeout(() => this.setupCarousel(), 0);
    }
  }

  render() {
    const slides = JSON.parse(this.getAttribute("slides") || "[]");
    this.carouselId = `carousel-${Math.random().toString(36).substr(2, 9)}`;

    this.innerHTML = `
    <div class="carousel-wrapper">
      <div id="${
        this.carouselId
      }" class="carousel slide" data-bs-ride="carousel">
        <div class="carousel-inner">
          ${slides
            .map(
              (slide, index) => `
            <div class="carousel-item ${
              index === 0 ? "active" : ""
            }" data-bs-interval="5000">
              <img src="${slide.image}" class="d-block w-100" alt="${
                slide.alt
              }">
              <div class="carousel-caption d-flex justify-content-start gap-2 align-items-center ">
                <a href="${slide.link}" class="btn btn-light mb-2 rounded-pill">${
                slide.buttonText
              }</a>
                <p class="text-white">
                  <strong>${slide.captionTitle}</strong> ${
                slide.captionDescription
              }
                </p>
              </div>
            </div>
          `
            )
            .join("")}
        </div>

        <button class="carousel-control-prev" type="button" data-bs-target="#${
          this.carouselId
        }" data-bs-slide="prev">
          <span class="carousel-control-prev-icon" aria-hidden="true"></span>
          <span class="visually-hidden">Previous</span>
        </button>
        <button class="carousel-control-next" type="button" data-bs-target="#${
          this.carouselId
        }" data-bs-slide="next">
          <span class="carousel-control-next-icon" aria-hidden="true"></span>
          <span class="visually-hidden">Next</span>
        </button>

        <div class="custom-indicators">
          ${slides
            .map(
              (_, index) => `
            <button
              type="button"
              data-bs-target="#${this.carouselId}"
              data-bs-slide-to="${index}"
              class="${index === 0 ? "active" : ""}"
              aria-label="Slide ${index + 1}">
            </button>`
            )
            .join("")}
        </div>
      </div>
    </div>
  `;
  }

  setupCarousel() {
    const carousel = this.querySelector(`#${this.carouselId}`);
    const dots = this.querySelectorAll(".custom-indicators button");

    if (carousel && window.bootstrap) {
      const bsCarousel = new bootstrap.Carousel(carousel, {
        interval: 5000,
        ride: "carousel",
      });

      // Ensure dots update on slide
      carousel.addEventListener("slid.bs.carousel", (e) => {
        dots.forEach((dot) => dot.classList.remove("active"));
        if (dots[e.to]) dots[e.to].classList.add("active");
      });

      // Dots clickable
      dots.forEach((dot, index) => {
        dot.addEventListener("click", () => {
          bsCarousel.to(index);
        });
      });
    }
  }
}

customElements.define("custom-carousel", CarouselComponent);
