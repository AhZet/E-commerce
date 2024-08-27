import React from "react";
import { createRoot } from "react-dom/client";
import { ThemeProvider } from "@material-tailwind/react";
import Checkout from './lib/views/Checkout.jsx';
import './css/index.css';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ThemeProvider>
      <Checkout />
    </ThemeProvider>
  </React.StrictMode>
)
