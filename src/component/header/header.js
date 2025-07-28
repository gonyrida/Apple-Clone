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
    this.setupDropdownHoverEvents();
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

  setupDropdownHoverEvents() {
    const dropdownItems = this.querySelectorAll(".dropdown-container");
    const blurOverlay = this.querySelector(".dropdown-blur-overlay");

    dropdownItems.forEach((item) => {
      const link = item.querySelector(".nav-link");
      const menu = item.querySelector(".header-dropdown-menu");

      // Desktop hover (LG+)
      item.addEventListener("mouseenter", () => {
        if (window.innerWidth >= 992) {
          blurOverlay.classList.remove("d-none");
          blurOverlay.classList.add("show");
          menu.style.display = "block";
        }
      });

      item.addEventListener("mouseleave", () => {
        if (window.innerWidth >= 992) {
          blurOverlay.classList.add("d-none");
          blurOverlay.classList.remove("show");
          menu.style.display = "none";
        }
      });

      // Mobile click (below LG)
      link.addEventListener("click", (e) => {
        e.preventDefault(); // Prevent default anchor behavior
        const linkText = link.textContent.trim(); // Get the link text (e.g., "Store")

        if (window.innerWidth < 992) {
          // Redirect to a new page with the link's content
          window.location.href = `/dropdown-page.html?section=${encodeURIComponent(linkText)}`;
        } else {
          // Desktop: Toggle dropdown as before
          const isShown = menu.classList.contains("show");
          this.querySelectorAll(".header-dropdown-menu.show").forEach((el) => {
            el.classList.remove("show");
          });
          if (!isShown) {
            menu.classList.add("show");
          } else {
            menu.classList.remove("show");
          }
        }
      });
    });
  }

  getDropdownItems(link) {
    const itemsMap = {
      Store: ["Find a Store", "Today at Apple", "Financing Options"],
      Mac: ["MacBook Air", "MacBook Pro", "iMac"],
      iPhone: ["iPhone 15", "iPhone 14", "Compare Models"],
      Watch: ["Apple Watch Series 9", "SE", "Bands"],
      Vision: ["Apple Vision Pro", "Explore Vision", "Tech Specs"],
      AirPods: ["AirPods Pro", "AirPods 3rd Gen", "Accessories"],
      "TV & Home": ["Apple TV 4K", "HomePod", "Accessories"],
      Entertainment: ["Apple Music", "Apple TV+", "Apple Arcade"],
      Accessories: ["Cases & Covers", "Power & Cables", "Keyboards"],
      Support: ["Support Center", "Contact Us", "Repair Status"],
    };

    return (itemsMap[link] || [])
      .map((item) => `<li><a href="#" class="nav-link">${item}</a></li>`)
      .join("");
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
            <p class="mb-0 fw-semibold">Explore ${link}</p>
            <ul class="list-unstyled mt-2">
              ${this.getDropdownItems(link)}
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

        <!-- Blur Overlay (Desktop Only) -->
        <div class="dropdown-blur-overlay d-none"></div>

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