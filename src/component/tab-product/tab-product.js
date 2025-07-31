import "./tab-product.css";

class ProductTabs extends HTMLElement {
  constructor() {
    super();
    this.expanded = false;
    this.config = {
      products: this.getAttribute("products")
        ? JSON.parse(this.getAttribute("products"))
        : [
            {
              name: "Mac",
              icon: "../src/assets/icons/accessories/icon-product-mac.png",
            },
            {
              name: "iPad",
              icon: "../src/assets/icons/accessories/icon-product-ipad.png",
            },
            {
              name: "iPhone",
              icon: "../src/assets/icons/accessories/icon-product-iphone.png",
            },
            {
              name: "Watch",
              icon: "../src/assets/icons/accessories/icon-product-watch.png",
            },
            {
              name: "Vision Pro",
              icon: "../src/assets/icons/accessories/icon-product-vision-pro.png",
            },
            {
              name: "TV & Home",
              icon: "../src/assets/icons/accessories/icon-product-tv.png",
            },
            {
              name: "Beats",
              icon: "../src/assets/icons/accessories/icon-product-beats.png",
            },
            {
              name: "Camera",
              icon: "../src/assets/icons/accessories/icon-product-camera.png",
            },
            {
              name: "Accessories",
              icon: "../src/assets/icons/accessories/icon-product-accessories.png",
            },
            {
              name: "Audio",
              icon: "../src/assets/icons/accessories/icon-product-audio.png",
            },
          ],
      categories: this.getAttribute("categories")
        ? JSON.parse(this.getAttribute("categories"))
        : null,
      containerClass: this.getAttribute("container-class") || "p-5",
      gridId: this.getAttribute("grid-id") || "productGrid",
      toggleButtonClass:
        this.getAttribute("toggle-button-class") ||
        "text-primary text-decoration-none",
      initialItems: parseInt(this.getAttribute("initial-items")) || 5,
    };
    this.categories =
      this.config.categories ||
      this.config.products.slice(this.config.initialItems);
  }

  static get observedAttributes() {
    return ["products", "categories", "initial-items"];
  }

  attributeChangedCallback(name, oldValue, newValue) {
    if (oldValue !== newValue) {
      this.config = {
        ...this.config,
        products: this.getAttribute("products")
          ? JSON.parse(this.getAttribute("products"))
          : this.config.products,
        categories: this.getAttribute("categories")
          ? JSON.parse(this.getAttribute("categories"))
          : this.config.categories,
        initialItems: parseInt(this.getAttribute("initial-items")) || this.config.initialItems,
      };
      this.categories =
        this.config.categories ||
        this.config.products.slice(this.config.initialItems);
      this.render();
      this.attachEventListeners();
    }
  }

  connectedCallback() {
    this.render();
    this.attachEventListeners();
  }

  render() {
    this.innerHTML = `
      <div class="${this.config.containerClass}">
        <ul class="nav nav-tabs justify-content-center mb-4 border-bottom">
          <li class="nav-item">
            <a class="nav-link active" data-bs-toggle="tab" href="#product">Browse by Product</a>
          </li>
          <li class="nav-item">
            <a class="nav-link" data-bs-toggle="tab" href="#category">Browse by Category</a>
          </li>
        </ul>
        <div class="tab-content text-center">
          <div class="tab-pane fade show active" id="product">
            <div id="${this.config.gridId}">
              <div class="row justify-content-center">
                ${this.config.products
                  .slice(0, this.config.initialItems)
                  .map((product) => this.renderProductItem(product))
                  .join("")}
              </div>
              <div class="row justify-content-center extra-row ${
                this.expanded ? "" : "d-none"
              }">
                ${this.config.products
                  .slice(this.config.initialItems)
                  .map((product) => this.renderProductItem(product))
                  .join("")}
              </div>
            </div>
          </div>
          <div class="tab-pane fade" id="category">
            <div class="row justify-content-center">
              ${this.categories
                .map((product) => this.renderProductItem(product))
                .join("")}
            </div>
          </div>
        </div>
        <div class="text-center mt-4">
          <a href="#" id="toggleButton" class="${
            this.config.toggleButtonClass
          }">
            ${
              this.expanded
                ? 'Show less '
                : 'Show more '
            }
          </a>
        </div>
      </div>
    `;
  }

  renderProductItem(product) {
    return `
      <div class="col-6 col-md-2 text-center">
        <div class="circle-box">
          <img style="width: 75px; height: 75px" src="${product.icon}" alt="${product.name}" />
        </div>
        <div class="mt-2">${product.name}</div>
      </div>
    `;
  }

  attachEventListeners() {
    const toggleBtn = this.querySelector("#toggleButton");
    const extraRow = this.querySelector(".extra-row");

    if (toggleBtn && extraRow) {
      toggleBtn.addEventListener("click", (e) => {
        console.log("Toggle button clicked, expanded:", this.expanded);
        e.preventDefault();
        this.expanded = !this.expanded;
        extraRow.classList.toggle("d-none");
        toggleBtn.innerHTML = this.expanded
          ? 'Show less '
          : 'Show more ';
      });
    } else {
      console.error("Toggle button or extra row not found");
    }
  }
}

customElements.define("product-tabs", ProductTabs);