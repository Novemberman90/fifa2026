window.addEventListener('DOMContentLoaded',()=>{
  const swiper = new Swiper('.swiper', {

    // If we need pagination
    pagination: {
      el: '.swiper-pagination',
      type: 'fraction',
    },

    // Navigation arrows
    navigation: {
      nextEl: '.slider-button-next',
      prevEl: '.slider-button-prev',
    },

  });

  const menuBtn = document.querySelector('.menu__btn'),
        menuList = document.querySelector('.menu__list');

    menuBtn.addEventListener('click',()=>{
      menuList.classList.toggle('menu__open');
      menuBtn.classList.toggle('menu__btn--open');
      document.body.classList.toggle('lock');
    })
});

