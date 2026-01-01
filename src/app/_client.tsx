import { hydrateRoot } from "react-dom/client";
import { createElement, ComponentType } from "react";

// Import the page component
// Build file doesn't have type declarations, so we cast it
import PageModule from "../../dist/build/page.js";

const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error("Root element not found");
}

// Hydrate the root element with the Page component
// This matches what the server rendered inside the root div
// The Page module exports a default component
const Page = (PageModule as unknown as { default: ComponentType }).default;
hydrateRoot(rootElement, createElement(Page));
