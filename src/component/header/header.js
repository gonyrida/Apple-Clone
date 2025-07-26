import "./header.css";
import { search, bag, bar, logo } from "../../assets/icons/icon";

export class HeaderComponent extends HTMLElement {
  constructor() {
    super();
    this.attachInternals?.();
    this.isMenuOpen = false;
  }

  connectedCallback() {
    this.render();
    this.addListeners();
  }

  addListeners() {
    const toggleButton = this.querySelector(".mobile-toggle");
    const dropdownMenu = this.querySelector(".mobile-dropdown");
    const closeButton = this.querySelector(".btn-close");

    toggleButton?.addEventListener("click", () => {
      this.isMenuOpen = true;
      dropdownMenu.classList.add("show");
      document.body.style.overflow = "hidden";
    });

    closeButton?.addEventListener("click", () => {
      this.isMenuOpen = false;
      dropdownMenu.classList.remove("show");
      document.body.style.overflow = "";
    });
  }

  renderNavLinks() {
    const links = [
      "Store",
      "Mac",
      "iPhone",
      "Watch",
      "Vision",
      "AirPods",
      "TV & Home",
      "Entertainment",
      "Accessories",
      "Support",
    ];

    return links
      .map(
        (link) => `
        <li class="nav-item dropdown-container">
          <a class="nav-link text-black" href="#">${link}</a>
          <div class="header-dropdown-menu">
            <div class="container py-4">
              <p class="mb-0 fw-semibold">Dropdown for ${link}</p>
              <ul class="list-unstyled mt-2">
                <li><a href="#">Feature A</a></li>
                <li><a href="#">Feature B</a></li>
                <li><a href="#">Feature C</a></li>
              </ul>
            </div>
          </div>
        </li>
      `
      )
      .join("");
  }

  render() {
    this.innerHTML = `
      <header>
        <nav class="navbar navbar-expand-lg bg-white py-2">
          <div class="container d-flex justify-content-between justify-content-lg-center align-items-center">
            <a class="navbar-brand pt-0" href="#">
              <img src="${logo}" alt="Logo" class="icon-24" />
            </a>

            <div class="collapse justify-content-center d-none d-lg-flex" id="navbarNav">
              <ul class="navbar-nav">
                ${this.renderNavLinks()}
              </ul>
            </div>

            <div class="d-flex gap-3 align-items-center">
              <a href="#"><img src="${search}" alt="Search" class="icon-24" /></a>
              <a href="#"><img src="${bag}" alt="Bag" class="icon-24" /></a>
              <a href="#" class="mobile-toggle d-lg-none"><img src="${bar}" alt="Menu" class="icon-24" /></a>
            </div>
          </div>
        </nav>

        <!-- Mobile Fullscreen Dropdown -->
        <div class="mobile-dropdown d-lg-none">
          <div class="mobile-dropdown-inner">
            <div class="text-end p-3">
              <button class="btn-close" aria-label="Close"></button>
            </div>
            <ul class="list-unstyled m-0 px-4">
              ${this.renderNavLinks()}
            </ul>
          </div>
        </div>
      </header>
    `;
  }
}

customElements.define("header-component", HeaderComponent);
