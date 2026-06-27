import { click, observeElement } from "./utils.js";
const label = document.querySelectorAll(".faq__question");
const sectionElement = document.querySelectorAll(".section")
label.forEach(click);
observeElement(sectionElement);