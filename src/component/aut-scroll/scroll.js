import "./scroll.css";

export class ScrollCarouselComponent extends HTMLElement {
  static get observedAttributes() {
    return ["items"];
  }

  constructor() {
    super();
  }

  connectedCallback() {
    this.render();
  }

  attributeChangedCallback(name, oldValue, newValue) {
    if (name === "items" && oldValue !== newValue) {
      this.render();
    }
  }

  render() {
    const items = JSON.parse(this.getAttribute("items") || "[]");

    // Duplicate items to ensure seamless looping
    const duplicatedItems = [...items, ...items];

    this.innerHTML = `
      <div class="scroll-wrapper overflow-hidden position-relative">
        <div class="scroll-content d-flex gap-3">
          ${duplicatedItems
            .map(
              (item, index) => `
              <div class="flex-shrink-0 card">
                <img src="${item.image}" alt="${item.alt || `Image ${index + 1}`}" class="img-fluid rounded"/>
                <p class="caption mt-2">${item.caption || ""}</p>
              </div>
          `
            )
            .join("")}
        </div>
      </div>
    `;
  }
}

customElements.define("scroll-carousel", ScrollCarouselComponent);
