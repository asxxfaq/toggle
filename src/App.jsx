import React from "react";
import { Provider } from "react-redux";
import { store } from "./redux/store";
import Darkmode from "./pages/Darkmode";
import './App.css'

export default function App() {
  return (
    <Provider store={store}>
      <Darkmode />
    </Provider>
  );
}
