import "./styles.css";
import { renderProjects } from "./dom.js";
import * as app from "./app.js";

window.app = app;

app.init();

renderProjects();

