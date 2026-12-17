import { createRoot } from "react-dom/client";
import { HelmetProvider } from "react-helmet-async";
import { ThemeProvider } from "next-themes";
import App from "./App.tsx";
import "./index.css";

const rootElement = document.getElementById("root");
if (rootElement) {
  createRoot(rootElement).render(
    <HelmetProvider>
      <ThemeProvider attribute="class" defaultTheme="system" enableSystem storageKey="attendpro-theme">
        <App />
      </ThemeProvider>
    </HelmetProvider>,
  );
}
