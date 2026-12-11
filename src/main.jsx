import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./styles/global.css";
import "./styles/header.css";
import "./styles/hero.css";
import "./styles/about.css";
import "./styles/sections.css";
import "./styles/extra.css";
import "./styles/loader.css";
import "./styles/responsive.css";

createRoot(document.getElementById("root")).render(<App />);
