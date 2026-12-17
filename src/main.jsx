import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import { content, langFromPath } from "./content";
import "./index.css";

const lang = langFromPath(window.location.pathname);
const c = content[lang];

document.documentElement.lang = lang;
document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
document.title = c.ui.title;
document.querySelector('meta[name="description"]')?.setAttribute("content", c.ui.description);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App c={c} />
  </React.StrictMode>,
);
