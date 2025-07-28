import "./scrollcomponent.css";
import { shortarrow } from "../../assets/icons/icon";

export class ScrollComponent extends HTMLElement {
  constructor() {
    super();
    this.items = [
      {
        img: "../src/assets/images/store/store-card-13-mac-nav-202503.png",
        label: "Mac",
      },
      {
        img: "../src/assets/images/store/store-card-13-iphone-nav-202502_GEO_US.png",
        label: "iPhone",
      },
      {
        img: "../src/assets/images/store/store-card-13-ipad-nav-202405.png",
        label: "iPad",
      },
      {
        img: "../src/assets/images/store/store-card-13-watch-nav-202409.png",
        label: "Watch",
      },
      {
        img: "../src/assets/images/store/store-card-13-vision-pro-nav-202401.png",
        label: "Apple Vision Pro",
      },
      {
        img: "../src/assets/images/store/store-card-13-airpods-nav-202409.png",
        label: "AirPods",
      },
      {
        img: "../src/assets/images/store/store-card-13-airtags-nav-202108.png",
        label: "AirTag",
      },
      {
        img: "../src/assets/images/store/store-card-13-appletv-nav-202210.png",
        label: "Apple TV 4K",
      },
      {
        img: "../src/assets/images/store/store-card-13-homepod-nav-202301.png",
        label: "HomePod",
      },
      {
        img: "../src/assets/images/store/store-card-13-accessories-nav-202503.png",
        label: "Accessories",
      },
      {
        img: "../src/assets/images/store/store-card-13-holiday-giftcards-asit-agc-nav-202111.png",
        label: "Apple Gift Card",
      },
    ];
  }

  connectedCallback() {
    this.classList.add("scroll-wrapper");
    this.render();
    this.attachEvents();
  }

  render() {
    this.innerHTML = `
      <button class="arrow left-arrow hidden">
        <img src="${shortarrow}" alt="Left Arrow" class="arrow-img" />
      </button>
      <div class="items d-flex overflow-auto flex-nowrap gap-3">
        ${this.generateItems()}
      </div>
      <button class="arrow right-arrow hidden">
        <img src="${shortarrow}" alt="Right Arrow" class="arrow-img" />
      </button>
    `;
  }

  generateItems() {
    if (!this.items.length) {
      return `<div class="item">No items to display</div>`;
    }
    return this.items
      .map(
        (item) => `
        <div class="items-full-width">
          <img src="${item.img}" alt="${item.label}" class="img-full" />
          <p class="mb-0 text-center">${item.label}</p>
        </div>
      `
      )
      .join("");
  }

  attachEvents() {
    const items = this.querySelector(".items");
    const leftArrow = this.querySelector(".left-arrow");
    const rightArrow = this.querySelector(".right-arrow");

    const updateArrows = () => {
      const scrollLeft = items.scrollLeft;
      const maxScrollLeft = items.scrollWidth - items.clientWidth;

      if (scrollLeft <= 5) {
        leftArrow.classList.add("hidden");
      } else {
        leftArrow.classList.remove("hidden");
      }

      if (scrollLeft >= maxScrollLeft - 5) {
        rightArrow.classList.add("hidden");
      } else {
        rightArrow.classList.remove("hidden");
      }
    };

    leftArrow.addEventListener("click", () => {
      items.scrollBy({ left: -150, behavior: "smooth" });
    });

    rightArrow.addEventListener("click", () => {
      items.scrollBy({ left: 150, behavior: "smooth" });
    });

    // Update arrows on scroll
    items.addEventListener("scroll", updateArrows);

    // Update arrows after initial render
    window.requestAnimationFrame(() => updateArrows());
  }
}

customElements.define("scroll-component", ScrollComponent);
