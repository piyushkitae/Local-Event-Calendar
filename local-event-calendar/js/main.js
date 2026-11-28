// Adds the shared calendar favicon to every page that uses this script.
var favicon = document.createElement('link');
favicon.rel = 'icon';
favicon.type = 'image/svg+xml';
favicon.href = 'images/favicon.svg';
document.head.appendChild(favicon);

// Opens and closes the navigation menu on small screens.
var menuButton = document.querySelector('.menu-button');
var navLinks = document.querySelector('.nav-links');

if (menuButton && navLinks) {
    menuButton.addEventListener('click', function () {
        var menuIsOpen = navLinks.classList.toggle('open');
        menuButton.setAttribute('aria-expanded', menuIsOpen);
        menuButton.setAttribute('aria-label', menuIsOpen ? 'Close navigation menu' : 'Open navigation menu');
    });
}
