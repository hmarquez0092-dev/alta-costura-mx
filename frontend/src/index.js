import React from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import "@/index.css";
import App from "@/App";

const container = document.getElementById("root");
const snapshot = document.getElementById("site-content");
const content = snapshot && JSON.parse(snapshot.textContent);
const app = <React.StrictMode><App initialContent={content} /></React.StrictMode>;

// Some SPA hosts return the home document even for deep links. Never hydrate a
// different route, and keep the usual client render for the development server.
if (snapshot && snapshot.dataset.path === (window.location.pathname.replace(/\/+$/, "") || "/")) {
  hydrateRoot(container, app);
} else {
  createRoot(container).render(app);
}
