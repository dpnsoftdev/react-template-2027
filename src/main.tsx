import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@unocss/reset/tailwind.css";
import "virtual:uno.css";
import { App } from "@/App";
import { useAuthStore } from "@/features/auth";

useAuthStore.getState().initAuth();

const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error("Root element #root not found in document.");
}

createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
