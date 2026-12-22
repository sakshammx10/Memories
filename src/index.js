import React from "react";
import ReactDOM from "react-dom/client";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import "./index.css";
import App from "./App";
import reducers from "./reducers/index";

// Create the Redux store — combines all reducers
const store = configureStore({ reducer: reducers });

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  // Provider wraps the whole app so any component can access the Redux store
  <Provider store={store}>
    <App />
  </Provider>
);
