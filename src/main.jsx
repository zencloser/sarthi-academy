import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";

/* Local Inter fonts */

import "@fontsource/inter/latin-400.css";
import "@fontsource/inter/latin-500.css";
import "@fontsource/inter/latin-600.css";
import "@fontsource/inter/latin-700.css";

/* Local Playfair Display fonts */

import "@fontsource/playfair-display/latin-500.css";
import "@fontsource/playfair-display/latin-600.css";
import "@fontsource/playfair-display/latin-700.css";

/* Local Manrope font */

import "@fontsource/manrope/latin-800.css";

/* Global styles */

import "./index.css";
import "./Theme.css";
import "./Responsive.css";

createRoot(document.getElementById("root")).render(
    <React.StrictMode>
        <App />
    </React.StrictMode>
);