import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { AppShell } from "./AppShell";

const el = document.getElementById("root");
if (el === null) throw new Error("root element missing");
createRoot(el).render(
  <StrictMode>
    <AppShell />
  </StrictMode>,
);
