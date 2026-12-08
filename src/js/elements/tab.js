const styleContents = `
.container {
  display: flex;
  flex-direction: row;
}

.filedata {
  display: flex;
  flex-direction: column;
}

h1,h2,div {
  padding: 0;
  margin: 0;
}

h2 {
  opacity: 0.5;
}

button {
  width: 2.5rem;
  height: 2.5rem;
}
`

export class QXTabElement extends HTMLElement {
  static observedAttributes = ["name", "dirty", "subname"];
  constructor() {
    super();
    this._internals = this.attachInternals();
    this._shadow = this.attachShadow({ mode: "open" });
    this._header = document.createElement("h1")
    this._subheader = document.createElement("h2")
    this._closeButton = document.createElement("button")
    this._container = document.createElement("div")
    this._container.classList.add("container")
    this._tabData = document.createElement("div")
    this._tabData.classList.add("filedata")
    this._closeButton.textContent = "x"
    this._header.id = "tabHeader"
    this._subheader.id = "tabSubheader"
    this._tabData.appendChild(this._header)
    this._tabData.appendChild(this._subheader)
    this._container.appendChild(this._tabData)
    this._container.appendChild(this._closeButton)
    const style = document.createElement("style");
    style.textContent = styleContents
    this._shadow.appendChild(style)
    this._shadow.appendChild(this._container)
    this._closeButton.addEventListener("click", () => {
      this.dispatchEvent(new CustomEvent("tab-close", {
        bubbles: true,
        composed: true,
        detail: {
          tab: this
        }
      }));
  });
  }

  connectedCallback() {
    this.update()
  }

  attributeChangedCallback(name, oldValue, newValue) {
    if (oldValue==newValue) return;
    this.update();
  }

  update() {
    this._header.textContent = this.getAttribute("name") ?? ""
    this._subheader.textContent = this.getAttribute("subname") ?? ""
  }
}
