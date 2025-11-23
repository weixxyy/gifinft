const navMenuBtn = document.querySelector('.nav_menu_btn');
const navMenu = document.querySelector('.nav_menu');

navMenuBtn.addEventListener('click', function() {
    navMenu.classList.toggle('nav_menu--open');
});
