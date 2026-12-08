import { TabManager } from "./tab";

const primaryTabManager = new TabManager("#tab-bar", 0)

import { QXTabElement } from "./elements/tab"

customElements.define("qx-tab", QXTabElement)

const tab = document.createElement("qx-tab")

document.body.appendChild(tab)
tab.setAttribute("name", "hello, world!")
tab.setAttribute("subname", "hello, world!")