import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

// Restore path saved by 404.html on servers that don't support SPA rewrites
const spaRedirect = sessionStorage.getItem("spaRedirect");
if (spaRedirect) {
  sessionStorage.removeItem("spaRedirect");
  window.history.replaceState(null, "", spaRedirect);
}

createRoot(document.getElementById("root")!).render(<App />);
