import { hydrateRoot } from "react-dom/client";
import { createElement } from "react";
import Page from "./page";

const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error("Root element not found");
}

// Hydrate the root element with the Page component
// This matches what the server rendered inside the root div
hydrateRoot(rootElement, createElement(Page));
