import { mount } from "svelte";

import "./app.css";
import App from "./App.svelte";
import { requestPersistentStorage } from "./state/store";

requestPersistentStorage();

mount(App, { target: document.getElementById("app")! });
