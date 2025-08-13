document.addEventListener('DOMContentLoaded', function () {
    const hamburgerBtn = document.querySelector('.hamburger-btn');
    const closeBtn = document.querySelector('.overlay-menu__close-btn');
    const overlayMenu = document.querySelector('.overlay-menu');
    const links = document.querySelectorAll('.overlay-menu__link');

    hamburgerBtn.addEventListener('click', () => {
        overlayMenu.classList.toggle('open');
    });

    closeBtn.addEventListener('click', () => {
        overlayMenu.classList.toggle('open');
    });

    links.forEach((link) => {
        link.addEventListener('click', () => {
            overlayMenu.classList.toggle('open');
        });
    });
});
