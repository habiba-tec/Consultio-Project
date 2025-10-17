import { createElement } from "react";
import tabsData from "./controller.js";

class Tabs {
  #parentElement = document.querySelector(".tabs--container");
  render() {
    this.#parentElement.addEventListener("click", console.log("hello"));
  }
  // constructor({ title, tag, image }) {
  //   this.image = image;
  //   this.title = title;
  //   this.tag = tag;
  //   console.log(this.title);
  // }

  // render() {
  //   const elements = document.createElement("div");
  //   elements.classList.add("tabs-box");
  //   elements.style.backgroundImage = `url(${this.image})`;
  //   elements.innerHTML = `
  //   <h4>${this.title}</h4>
  //   <h6>${this.tag}</h6>
  //   <button>&rarr;</button>
  //   `;
  //   this.#parentElement.appendChild(elements);
  //   // return elements;
  // }
}
// tabsData.forEach((data) => {
//   new Tabs(data).render();
// });
Tabs.render();
