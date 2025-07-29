import "./cart.css";

export class PromoCard extends HTMLElement {
  constructor() {
    super();
  }

  connectedCallback() {
    const subtext = this.getAttribute("subtext") || "";
    const subtextcolor = this.getAttribute("subtextcolor") || "white";
    const title = this.getAttribute("title") || "";
    const subtitle = this.getAttribute("subtitle") || "";
    const price = this.getAttribute("price") || "";
    const bgImage = this.getAttribute("bg-image") || "";
    const textColor = this.getAttribute("text-color") || "black";

    this.innerHTML = `
      <div class="cart-content text-start p-4 rounded-4" 
        style="color: ${textColor}; background-image: url('${bgImage}'); height: 500px; width: 400px; background-position: center; background-size: cover;">
        <h6 class="fw-bold fs-5 mb-1" style="color: ${subtextcolor};">${subtext}</h6>
        <h5 class="fw-bold fs-4 mb-1">${title}</h5>
        <p class="subtitle mb-1">${subtitle}</p>
        <p class="price fs-6">${price}</p>
      </div>
    `;
  }
}

customElements.define("promo-card", PromoCard);
