export function initNav() {
    const menuButton = document.getElementById('menu-button');
    const nav = document.getElementById('main-nav');

    menuButton.addEventListener('click', () => {
        //Change icon and open nav 
        const isOpen = menuButton.classList.toggle('open');
        nav.classList.toggle('open', isOpen);

        //update attributes
        menuButton.setAttribute('aria-expanded', isOpen);
        menuButton.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
    })
}

