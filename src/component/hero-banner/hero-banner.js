export class CardComponent extends HTMLElement {
  static get observedAttributes() {
    return [
      "title",
      "subtitle",
      "learn-link",
      "shop-link",
      "learn-text",
      "shop-text",
      "footer",
      "text-color",
      "btn-type",
      "align",
      "height",
      "bg-image",
    ];
  }

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }

  connectedCallback() {
    this.render();
  }

  attributeChangedCallback(name, oldValue, newValue) {
    if (oldValue !== newValue) {
      this.render();
    }
  }

  render() {
    const title = this.getAttribute("title") || "iPhone";
    const subtitle =
      this.getAttribute("subtitle") || "Meet the new iPhone 16 family.";
    const learnLink = this.getAttribute("learn-link") || "#";
    const shopLink = this.getAttribute("shop-link") || "#";
    const learnText = this.getAttribute("learn-text") || "Learn More";
    const shopText = this.getAttribute("shop-text") || "Shop iPhone";
    const footerText =
      this.getAttribute("footer") || "Built for Apple Intelligence.";
    const textColor = this.getAttribute("text-color") || "text-dark";
    const buttonType = this.getAttribute("btn-type") || "primary";
    const justify = this.getAttribute("align") || "start";
    const height = this.getAttribute("height") || "50vh";
    const bgImage = this.getAttribute("bg-image") || "";
    const isDark = textColor === "text-white";

    this.shadowRoot.innerHTML = `
      <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
      <style>
        .gradient {
          background: linear-gradient(90deg, rgba(131,58,180,1) 0%, rgba(253,29,29,1) 50%, rgba(252,176,69,1) 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .card-main {
          background-color: ${isDark ? "#343a40" : "#f8f9fa"};
          ${
            bgImage
              ? `background-image: url('${bgImage}'); background-size: cover; background-position: center;`
              : ""
          }
        }
      </style>
      <div class=" card-main" style="height: ${height}">
        <div class="card-body d-flex flex-column justify-content-${justify} align-items-center text-center gap-3 pt-5 h-100">
          <h1 class="card-title ${textColor}">${title}</h1>
          <h3 class="card-text ${textColor}">${subtitle}</h3>
          <div class="d-flex gap-2">
            <a href="${learnLink}" class="btn rounded-pill btn-${buttonType}">${learnText}</a>
            <a href="${shopLink}" class="btn rounded-pill btn-outline-${buttonType}">${shopText}</a>
          </div>
          <p class="gradient fs-4 mb-0">${footerText}</p>
        </div>
      </div>
    `;
  }
}

customElements.define("card-component", CardComponent);
