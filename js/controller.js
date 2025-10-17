const section1SlideImg1 = document.querySelector(".banner-slide-img1");
const section1SlideImg2 = document.querySelector(".banner-slide-img2");
const section1Content1 = document.querySelector(".content--1");
const section1Content2 = document.querySelector(".content--2");
const minuSign = document.querySelectorAll(".minus");
const plusSign = document.querySelectorAll(".plus");
const description = document.querySelectorAll(".para-description");
const paginationNextBtn = document.querySelector(".arrow-next");
const paginationPrevBtn = document.querySelector(".arrow-prev");
const section2 = document.querySelector(".section-2");
const header = document.querySelector(".header-menu ");
const nav = document.querySelector(".nav");
const section1 = document.querySelector(".section-1");
const model = document.querySelector(".menu-bar");
const overlay = document.querySelector(".overlay");
const menuIcon = document.querySelector(".menu-icon");
const crossIcon = document.querySelector(".cross-icon");

//model nav-bar
const modelToggle = function () {
  model.classList.toggle("hidden");
  overlay.classList.toggle("hidden");

  if (!model.classList.contains("hidden")) {
    document.body.classList.add("menu-open"); // disable scroll
  } else {
    document.body.classList.remove("menu-open"); // enable scroll
  }
};
menuIcon.addEventListener("click", modelToggle);
overlay.addEventListener("click", modelToggle);
crossIcon.addEventListener("click", modelToggle);

//header sticky
const callback = function (entries, observer) {
  const [entry] = entries;
  if (!entry.isIntersecting) {
    nav.classList.add("sticky");
  } else {
    nav.classList.remove("sticky");
  }
};
const options = {
  root: null,
  threshold: 0,
};

const observer = new IntersectionObserver(callback, options);
observer.observe(header);

//section-1 slide show
const hiddenFunc = function () {
  section1SlideImg1.classList.toggle("hidden");
  section1SlideImg2.classList.toggle("hidden");

  section1Content1.classList.toggle("hidden");
  section1Content2.classList.toggle("hidden");
};
const toogleSec1 = function () {
  setInterval(hiddenFunc, 8000);
};
toogleSec1();

paginationNextBtn.addEventListener("click", hiddenFunc);
paginationPrevBtn.addEventListener("click", hiddenFunc);

//secton 4 services carousel
const swiper = new Swiper(".section-4-carousel", {
  slidesPerView: 3,
  spaceBetween: 50,
  loop: true,
  slidesPerGroup: 1,
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },

  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },

  scrollbar: {
    el: ".swiper-scrollbar",
  },
});

//review slider
const swiper2 = new Swiper(".reviews--container", {
  slidesPerView: 1,
  loop: true,
  slidesPerGroup: 1,
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },

  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },

  scrollbar: {
    el: ".swiper-scrollbar",
  },
});

//faqs toogle

plusSign.forEach((plus, index) => {
  plus.addEventListener("click", () => {
    description.forEach((desc, i) => {
      if (i === index) {
        desc.classList.toggle("hidden");
        plusSign[i].classList.toggle("hidden");
        minuSign[i].classList.toggle("hidden");
      } else {
        desc.classList.add("hidden");
        plusSign[i].classList.remove("hidden");
        minuSign[i].classList.add("hidden");
      }
    });
  });
});

minuSign.forEach((minus, index) => {
  minus.addEventListener("click", () => {
    description[index].classList.toggle("hidden");
    plusSign[index].classList.toggle("hidden");
    minuSign[index].classList.toggle("hidden");
  });
});

//tabs data in portfolio

const tabsData = [
  {
    title: "start Up Busines",
    tag: "Development",
    imgage: "./images/theme10-600x589.jpg",
  },
  {
    title: "Market Expanson",
    tag: "UI/UX Degign",
    imgage: "./images/theme12-600x589.jpg",
  },
  {
    title: "Start Up Busines",
    tag: "Branding",
    imgage: "./images/theme15-600x589.jpg",
  },
  {
    title: "Consumer Products",
    tag: "Marketing",
    imgage: "./images/theme2-600x589.jpg",
  },
  {
    title: "Art Board Studio",
    tag: "Marketing",
    imgage: "./images/theme3-600x589.jpg",
  },
  {
    title: "Photo Retoiching",
    tag: "Branding",
    imgage: "./images/theme6-600x589.jpg",
  },
  {
    title: "Morina Wb Design",
    tag: "Development",
    imgage: "./images/theme7-600x589.jpg",
  },
  {
    title: "Busines Growth",
    tag: "Development",
    imgage: "./images/theme9-600x589.jpg",
  },
];

// export default tabsData;
