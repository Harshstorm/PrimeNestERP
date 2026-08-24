// import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { Provider } from "react-redux";
import { Store } from "./App/Store.ts";

createRoot(document.getElementById("root")!).render(
  // <StrictMode>
  <Provider store={Store}>
    <App />
  </Provider>
  // </StrictMode>,
);
