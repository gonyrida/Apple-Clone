import "./arrow-button.css";
import { shortarrow } from "../../assets/icons/icon"; // Ensure this path is correct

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
    this.addEventListener("click", this.handleClick.bind(this));
  }

  disconnectedCallback() {
    // Clean up event listeners to prevent memory leaks
    this.removeEventListener("click", this.handleClick.bind(this));
  }

  attributeChangedCallback(name, oldValue, newValue) {
    if (name === "hidden" || name === "direction") {
      this.render();
    }
  }

  handleClick() {
    this.dispatchEvent(
      new CustomEvent("arrow-click", {
        detail: { direction: this.direction },
        bubbles: true,
        composed: true,
      })
    );
  }

  render() {
    const isHidden = this.hasAttribute("hidden");
    this.innerHTML = `
      <button class="arrow ${this.direction}-arrow ${isHidden ? "hidden" : ""}">
        <img src="${shortarrow}" alt="${this.direction} Arrow" class="arrow-img" />
      </button>
    `;
  }
}

customElements.define("arrow-button", ArrowButton);

// Event logic for scrolling
window.addEventListener("DOMContentLoaded", () => {
  const scrollContainer = document.getElementById("cardContainer");
  if (!scrollContainer) {
    console.warn("Missing #cardContainer for arrow scroll.");
    return;
  }

  // Use event delegation to handle dynamic arrow buttons
  document.addEventListener("arrow-click", (event) => {
    const direction = event.detail.direction;
    if (direction === "left") {
      scrollContainer.scrollBy({ left: -300, behavior: "smooth" });
    } else if (direction === "right") {
      scrollContainer.scrollBy({ left: 300, behavior: "smooth" });
    }
  });

  // Optional: Update arrow visibility based on scroll position
  const updateArrowVisibility = () => {
    const leftArrow = document.querySelector("arrow-button[direction='left']");
    const rightArrow = document.querySelector("arrow-button[direction='right']");
    const scrollLeft = scrollContainer.scrollLeft;
    const maxScroll = scrollContainer.scrollWidth - scrollContainer.clientWidth;

    if (leftArrow && rightArrow) {
      leftArrow.toggleAttribute("hidden", scrollLeft <= 0);
      rightArrow.toggleAttribute("hidden", scrollLeft >= maxScroll);
    }
  };

  scrollContainer.addEventListener("scroll", updateArrowVisibility);
  updateArrowVisibility(); // Initial check
});