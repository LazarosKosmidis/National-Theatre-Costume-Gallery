import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import { Provider } from "react-redux";
import store from "./redux/store"; // Import store and persistor
import StateProvider from "./global_context/StateProvider";
import "./index.css";

createRoot(document.getElementById("root")).render(
  <StateProvider>
    <Provider store={store}>
      <App />
    </Provider>
  </StateProvider>
);
