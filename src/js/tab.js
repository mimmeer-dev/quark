import { config } from "/config"

export class TabManager {
  /**
   * Manages the tab bar, and all tabs. Is required for Quark functionality.
   * @param {string} connectorSelector A valid CSS selector to use for the item
   * @param {number} connectorIdx The index in the list of CSS Selectors for this item
   */
  constructor(connectorSelector, connectorIdx = 0) {
    this.tabList = new Map()
    try {
      const connectors = document.querySelectorAll(connectorSelector)
      if (!connectors) {
        console.error("TabManager initalization failed: No items found with selector")
        console.error(e)
        if (config.debugMode) {
          throw new Error("TabManager returned no items")
        }
      }
      this.connector = connectors[connectorIdx]
    } catch (e) {
      console.error("TabManager initalization failed: Invalid CSS Selector")
      console.error(e)
      if (config.debugMode) {
        throw new Error("TabManager recieved a invalid CSS selector")
      }
    }
  }
}