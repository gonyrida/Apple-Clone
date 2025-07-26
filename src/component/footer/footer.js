import "./footer.css";
class FooterComponent extends HTMLElement {
  constructor() {
    super();
    this.content = {};
  }

  connectedCallback() {
    this.loadContentFromScript();
    this.render();
  }

  loadContentFromScript() {
    const script = this.querySelector('script[type="application/json"]');
    if (!script) {
      console.warn("No JSON script found inside <footer-component>");
      this.content = {};
      return;
    }

    try {
      this.content = JSON.parse(script.textContent);
    } catch (e) {
      console.error("Invalid JSON content inside <footer-component>", e);
      this.content = {};
    }
  }

  render() {
    const c = this.content;

    this.innerHTML = `
      <footer class="bg-light text-dark">
        <div class="container py-4">

          <ul class="list-unstyled  small mb-3">
            ${(c.footnotes || [])
              .map(
                (fn, i) => `<li><span id="footnote-${i + 1}">${fn}</span></li>`
              )
              .join("")}
          </ul>

          <div class="accordion d-md-none border-top pt-2 mb-3" id="footerAccordion">
            ${(c.sections || [])
              .map((section) =>
                this.getAccordionItem(section.title, section.items)
              )
              .join("")}
          </div>

          <div class="d-none d-md-block">
            <div class="row">
              ${(c.sections || [])
                .map((section) =>
                  this.getDesktopColumn(section.title, section.items)
                )
                .join("")}
            </div>
          </div>

          <div class="text-center border-top pt-3 mt-4">
            <p>${c.bottomNote || ""}</p>
            <div class="d-md-flex justify-content-between align-items-center">
              <div>
                <p class="mb-0">&copy; ${
                  c.copyright || new Date().getFullYear()
                } Apple Inc. All rights reserved.</p>
                <p class="mb-0">
                  ${(c.links || [])
                    .map(
                      (link, i) =>
                        `<a href="${
                          link.href
                        }" class="footer-link text-decoration-none text-black">${
                          link.text
                        }</a>${i < c.links.length - 1 ? " | " : ""}`
                    )
                    .join("")}
                </p>
              </div>
              <p class="mb-0">${c.location || ""}</p>
            </div>
          </div>
        </div>
      </footer>
    `;
  }

  getAccordionItem(title, items) {
    const id = title.replace(/\s+/g, "");
    return `
      <div class="accordion-item">
        <h2 class="accordion-header" id="heading${id}">
          <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapse${id}" aria-expanded="false" aria-controls="collapse${id}">
            ${title}
          </button>
        </h2>
        <div id="collapse${id}" class="accordion-collapse collapse" aria-labelledby="heading${id}" data-bs-parent="#footerAccordion">
          <div class="accordion-body">
            <ul class="list-unstyled mb-0">
              ${(items || [])
                .map(
                  (item) =>
                    `<li><a href="#" class="footer-link text-black text-decoration-none">${item}</a></li>`
                )
                .join("")}
            </ul>
          </div>
        </div>
      </div>
    `;
  }

  getDesktopColumn(title, items) {
    return `
      <div class="col-md-3 col-lg-2 mb-4">
        <h6 class="text-uppercase fw-bold">${title}</h6>
        <ul class="list-unstyled">
          ${(items || [])
            .map(
              (item) =>
                `<li><a href="#" class="footer-link text-black text-decoration-none">${item}</a></li>`
            )
            .join("")}
        </ul>
      </div>
    `;
  }
}

customElements.define("footer-component", FooterComponent);
