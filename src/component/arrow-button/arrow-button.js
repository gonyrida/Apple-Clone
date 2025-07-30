import "./arrow-button.css";
import { shortarrow } from "../../assets/icons/icon"; // Replace with your actual path

class ArrowButton extends HTMLElement {
  static get observedAttributes() {
    return ["direction", "hidden"];
  }

  constructor() {
    super();
    this.direction = this.getAttribute("direction") || "right";
  }

  connectedCallback() {
    this.render();
    this.addEventListener("click", () => {
      const direction = this.getAttribute("direction");
      const section = this.closest(".card-section");
      const container = section?.querySelector(".scroll-container");
      if (!container) return;

      const offset = 300;
      if (direction === "left") {
        container.scrollBy({ left: -offset, behavior: "smooth" });
      } else {
        container.scrollBy({ left: offset, behavior: "smooth" });
      }

      updateArrowVisibility(section); // Update visibility after scroll
    });
  }

  attributeChangedCallback(name, oldValue, newValue) {
    if (name === "hidden" || name === "direction") {
      this.render();
    }
  }

  render() {
    const isHidden = this.hasAttribute("hidden");
    this.innerHTML = `
      <button class="arrow ${this.direction}-arrow ${isHidden ? "hidden" : ""}">
        <img src="${shortarrow}" alt="${
      this.direction
    } arrow" class="arrow-img" />
      </button>
    `;
  }
}

customElements.define("arrow-button", ArrowButton);

// Utility to update visibility of arrows per section
function updateArrowVisibility(section) {
  const container = section.querySelector(".scroll-container");
  const leftArrow = section.querySelector("arrow-button[direction='left']");
  const rightArrow = section.querySelector("arrow-button[direction='right']");
  const scrollLeft = container.scrollLeft;
  const maxScroll = container.scrollWidth - container.clientWidth;

  leftArrow?.toggleAttribute("hidden", scrollLeft <= 0);
  rightArrow?.toggleAttribute("hidden", scrollLeft >= maxScroll);
}

// On page load, attach scroll listeners for all sections
window.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".card-section").forEach((section) => {
    const container = section.querySelector(".scroll-container");
    if (!container) return;

    container.addEventListener("scroll", () => updateArrowVisibility(section));
    updateArrowVisibility(section); // Initial check
  });
});
