import "./cart.css";

export class PromoCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }

  connectedCallback() {
    const subtext = this.getAttribute("subtext" || "");
    const subtextcolor = this.getAttribute("subtextcolor") || "white";
    const title = this.getAttribute("title") || "";
    const subtitle = this.getAttribute("subtitle") || "";
    const price = this.getAttribute("price") || "";
    const bgImage = this.getAttribute("bg-image") || "";
    const textColor = this.getAttribute("text-color") || "black";

    this.shadowRoot.innerHTML = `
      <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css">
      <link rel="stylesheet" href="./promo-card.css">
      <div class="cart-content text-start p-4 rounded-4" 
        style="color: ${textColor}; background-image: url('${bgImage}'); height: 500px; width: 400px; background-position: center; background-size: cover;">
        <h6 fw-bold fs-5 mb-1 >${subtext}</h6>
        <h5 class="fw-bold fs-4 mb-1">${title}</h5>
        <p class="subtitle mb-1">${subtitle}</p>
        <p class="price fs-6">${price}</p>
      </div>
    `;
  }
}

customElements.define("promo-card", PromoCard);
