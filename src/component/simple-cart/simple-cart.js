import "./simple-cart.css";
class IconCard extends HTMLElement {
  constructor() {
    super();
  }

  connectedCallback() {
    if (this.hasAttribute("initialized")) return;
    this.setAttribute("initialized", "");

    // Clear any existing content
    this.innerHTML = "";

    const iconString = this.getAttribute("icon") || "";

    const iconContainer = document.createElement("div");
    iconContainer.classList.add("icon");

    if (iconString) {
      const template = document.createElement("template");
      template.innerHTML = iconString.trim();
      iconContainer.appendChild(template.content.cloneNode(true));
    }

    const textContainer = document.createElement("div");
    textContainer.classList.add("text");

    while (this.firstChild) {
      textContainer.appendChild(this.firstChild);
    }

    this.appendChild(iconContainer);
    this.appendChild(textContainer);
  }
}

customElements.define("icon-card", IconCard);
