import "./header.css";
import { search, bag, bar, logo } from "../../assets/icons/icon";

export class HeaderComponent extends HTMLElement {
  constructor() {
    super();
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

      // Click handling
      link.addEventListener("click", (e) => {
        const linkText = link.textContent.trim();
        if (window.innerWidth < 992) {
          // Mobile: Redirect to dropdown page only if href is '#'
          if (
            link.href === window.location.href + "#" ||
            link.href.includes("dropdown-page.html")
          ) {
            e.preventDefault();
            window.location.href = `/dropdown-page.html?section=${encodeURIComponent(
              linkText
            )}`;
          }
        } else {
          // Desktop: Toggle dropdown only if href is '#'
          if (
            link.href === window.location.href + "#" ||
            link.href.includes("dropdown-page.html")
          ) {
            e.preventDefault();
            const isShown = menu.classList.contains("show");
            this.querySelectorAll(".header-dropdown-menu.show").forEach(
              (el) => {
                el.classList.remove("show");
              }
            );
            if (!isShown) {
              menu.classList.add("show");
            } else {
              menu.classList.remove("show");
            }
          }
        }
      });
    });
  }

  getDropdownItems(link) {
    const itemsMap = {
      Store: [
        { name: "Find a Store", url: "#" },
        { name: "Today at Apple", url: "#" },
        { name: "Financing Options", url: "#" },
      ],
      Mac: [
        { name: "MacBook Air", url: "#" },
        { name: "MacBook Pro", url: "#" },
        { name: "iMac", url: "#" },
      ],
      iPhone: [
        { name: "iPhone 15", url: "#" },
        { name: "iPhone 14", url: "#" },
        { name: "Compare Models", url: "#" },
      ],
      Watch: [
        { name: "Apple Watch Series 9", url: "#" },
        { name: "SE", url: "#" },
        { name: "Bands", url: "#" },
      ],
      Vision: [
        { name: "Apple Vision Pro", url: "#" },
        { name: "Explore Vision", url: "#" },
        { name: "Tech Specs", url: "#" },
      ],
      AirPods: [
        { name: "AirPods Pro", url: "#" },
        { name: "AirPods 3rd Gen", url: "#" },
        { name: "Accessories", url: "#" },
      ],
      "TV & Home": [
        { name: "Apple TV 4K", url: "#" },
        { name: "HomePod", url: "#" },
        { name: "Accessories", url: "#" },
      ],
      Entertainment: [
        { name: "Apple Music", url: "#" },
        { name: "Apple TV+", url: "#" },
        { name: "Apple Arcade", url: "#" },
      ],
      Accessories: [
        { name: "Cases & Covers", url: "#" },
        { name: "Power & Cables", url: "#" },
        { name: "Keyboards", url: "#" },
      ],
      Support: [
        { name: "Support Center", url: "#" },
        { name: "Contact Us", url: "#" },
        { name: "Repair Status", url: "#" },
      ],
    };

    return (itemsMap[link] || [])
      .map(
        (item) =>
          `<li><a href="${item.url}" class="nav-link">${item.name}</a></li>`
      )
      .join("");
  }

  renderNavLinks() {
    const links = [
      { name: "Store", url: "/pages/store.html" },
      { name: "Mac", url: "/pages/mac.html" },
      { name: "iPhone", url: "/pages/iphone.html" },
      { name: "Watch", url: "/pages/watch.html" },
      { name: "Vision", url: "/pages/vision.html" },
      { name: "AirPods", url: "/pages/airpods.html" },
      { name: "TV & Home", url: "/pages/tv-home.html" },
      { name: "Entertainment", url: "/pages/entertainment.html" },
      { name: "Accessories", url: "/pages/accessories.html" },
      { name: "Support", url: "/pages/support.html" },
    ];

    return links
      .map(
        ({ name, url }) => `
        <li class="nav-item dropdown-container">
          <a class="nav-link text-black" href="${url}">${name}</a>
          <div class="header-dropdown-menu">
            <div class="container py-4">
              <p class="mb-0 fw-semibold">Explore ${name}</p>
              <ul class="list-unstyled mt-2">
                ${this.getDropdownItems(name)}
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
            <a class="navbar-brand pt-0" href="../../../index.html">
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
