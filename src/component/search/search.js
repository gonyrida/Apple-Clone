import "./search.css";

class SearchBox extends HTMLElement {
  constructor() {
    super();
    this._onInput = this._onInput.bind(this);
  }

  static get observedAttributes() {
    return ["placeholder", "width"];
  }

  connectedCallback() {
    this.render();
  }

  attributeChangedCallback() {
    this.render();
  }

  render() {
    const placeholder = this.getAttribute("placeholder") || "Search";
    const width = this.getAttribute("width") || "600px";

    this.innerHTML = `
      <div class="search-input-container position-relative input-group rounded" style="width: ${width}; margin: 0 auto">
        <span class="search-icon input-group-text">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24">
            <path fill="#000" d="M9.539 15.23q-2.398 0-4.065-1.666Q3.808 11.899 3.808 9.5t1.666-4.065T9.539 3.77t4.064 1.666T15.269 9.5q0 1.042-.369 2.017t-.97 1.668l5.909 5.907q.14.14.15.345q.009.203-.15.363q-.16.16-.354.16t-.354-.16l-5.908-5.908q-.75.639-1.725.989t-1.96.35m0-1q1.99 0 3.361-1.37q1.37-1.37 1.37-3.361T12.9 6.14T9.54 4.77q-1.991 0-3.361 1.37T4.808 9.5t1.37 3.36t3.36 1.37"/>
          </svg>
        </span>
        <input
          type=""
          class="form-control rounded search-input"
          placeholder="${placeholder}"
          aria-label="${placeholder}"
        />
      </div>
    `;

    this.querySelector("input")?.addEventListener("input", this._onInput);
  }

  _onInput(event) {
    this.dispatchEvent(
      new CustomEvent("search", {
        detail: event.target.value,
        bubbles: true,
        composed: true,
      })
    );
  }
}

customElements.define("search-box", SearchBox);
