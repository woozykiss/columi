import React from "react";
import { createRoot } from "react-dom/client";
import { PhotographerPage } from "./components/PhotographerPage.jsx";
import { photographers } from "./data/photographers.js";
import "./styles.css";

const params = new URLSearchParams(window.location.search);
const photographer = photographers.find((item) => item.id === params.get("id")) || photographers[0];

document.title = `${photographer.name} | 偕光映画`;

createRoot(document.getElementById("root")).render(
  <PhotographerPage photographer={photographer} />
);
