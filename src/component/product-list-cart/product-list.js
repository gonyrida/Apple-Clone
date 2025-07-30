import "./product-list.css";
export class ProductCard extends HTMLElement {
  constructor() {
    super();
  }

  connectedCallback() {
    const imageSrc = this.getAttribute("img") || "";
    const category = this.getAttribute("category") || "";
    const title = this.getAttribute("title") || "";
    const price = this.getAttribute("price") || "$0.00";

    this.innerHTML = `
      <div class="product-card card shadow rounded-4 p-4 border-0 d-flex flex-column justify-content-between" part="card-content">
        <img src="${imageSrc}" class="card-img-top mx-auto" alt="${title}" />

        <div class="color-options d-flex align-middle justify-content-center gap-2 p-3 mt-1">
          ${this.renderColorDots()}
        </div>

        <div class="card-body p-0 d-flex justify-content-between flex-column">
          <div class="d-flex flex-column pt-5">
            <small class="category-label">${category}</small>
            <h6 class="card-title fw-medium">${title}</h6>
          </div>
          <p class="card-text text-muted mt-4">${price}</p>
        </div>
      </div>
    `;
  }

  renderColorDots() {
    const colorAttr = this.getAttribute("colors");
    const colors = colorAttr ? colorAttr.split(",").map((c) => c.trim()) : [];

    const visibleColors = colors.slice(0, 6); // show only first 6
    const showPlus = colors.length > 6;

    const colorSpans = visibleColors.map(
      (color) =>
        `<span class="color-dot rounded-circle" style="background-color: ${color}"></span>`
    );

    if (showPlus) {
      colorSpans.push(
        `<span class="color-plus d-flex justify-content-center">+</span>`
      );
    }

    return colorSpans.join("");
  }
}

customElements.define("product-card", ProductCard);
