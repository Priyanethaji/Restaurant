let menu = document.querySelector('#menu-bars');
let navbar = document.querySelector('.navbar');

menu.onclick = ()=>{
    menu.classList.toggle('fa-bars');
    navbar.classList.toggle('active');
}


window.onscroll = ()=>{
    menu.classList.remove('fa-bars');
    navbar.classList.remove('active');
}

document.querySelector('#search-icon').onclick =  () =>{
    document.querySelector('#search-form').classList.toggle('active');
}

document.querySelector('#close').onclick =  () =>{
    document.querySelector('#search-form').classList.remove('active');
}

let homeswiper = new Swiper(".home-slider", {
      spaceBetween: 30,
      centeredSlides: true,
      autoplay: {
        delay: 2000,
        disableOnInteraction: false,
      },
      pagination: {
        el: ".swiper-pagination",
        clickable: true,
      },
   loop:true,
    });

    // review section 

    let reviewswiper = new Swiper(".review-slider", {
      spaceBetween: 20,
      centeredSlides:false,
      autoplay: {
        delay: 7500,
        disableOnInteraction: false,
      },
      pagination: {
        el: ".swiper-pagination",
        clickable: true,
      },
   loop:true,

   slidesPerView: 3,

  breakpoints: {
    0: {
      slidesPerView: 1,
    },
    768: {
      slidesPerView: 2,
    },
    1024: {
      slidesPerView: 3,
    },
  },
});
    

function loader(){
  document.querySelector('.loader-container').classList.add('fade-out')
}

function fadeOut(){
  setInterval(loader,3000);
}

window.onload  = fadeOut;