// Navigation Responsiveness

var sideNav = document.getElementById('tab-list');
var navBtn = document.getElementById('nav-btn');
var navClose = document.getElementById('nav-close');
var allElements = document.querySelectorAll('*');

function navToggle(btnType) {

    var swType = btnType
    switch (swType) {
        case 'open':
            sideNav.style.display = 'block'
            break;
        case 'close':
            sideNav.style.display = 'none'
            break;
    
        default:
            sideNav.style.display = 'none'
            return;
    }
}

navBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    navToggle('open');
});

navClose.addEventListener('click', () => {
    navToggle('close')
});

document.addEventListener('click', () => {
    navToggle('close');
});

sideNav.addEventListener('click', (e) => {
    e.stopPropagation();
});

// Theme Change

var moonBtn = document.getElementsByClassName('moon-btn')[0];
var sideMoonBtn = document.getElementsByClassName('moon-btn')[1];
var sunBtn = document.getElementsByClassName('sun-btn')[0];
var sideSunBtn = document.getElementsByClassName('sun-btn')[1];

const currentTheme = localStorage.getItem('theme');

Theme(currentTheme);

function Theme(themeName) {
    const root = document.querySelector(':root');

    switch (themeName) {
        case 'light':
            root.style.setProperty('--mainAdd', '#2C3E50');
            root.style.setProperty('--main', '#A3D5FF');
            root.style.setProperty('--mainShade', '#5CAEFF');
            root.style.setProperty('--mainShade2', '#EAF7FF');
            root.style.setProperty('--mainShade3', '#16232f');

            sunBtn.style.display = 'block';
            moonBtn.style.display = 'none';
            sideSunBtn.style.display = 'block';
            sideMoonBtn.style.display = 'none';
            break;

        case 'dark':
            root.style.setProperty('--mainAdd', '#EAF7FF');
            root.style.setProperty('--main', '#A3D5FF');
            root.style.setProperty('--mainShade', '#5CAEFF');
            root.style.setProperty('--mainShade2', '#2C3E50');
            root.style.setProperty('--mainShade3', '#16232f');

            sunBtn.style.display = 'none';
            moonBtn.style.display = 'block';
            sideSunBtn.style.display = 'none';
            sideMoonBtn.style.display = 'block';
            break;

        default:
            root.style.setProperty('--mainAdd', '#EAF7FF');
            root.style.setProperty('--main', '#A3D5FF');
            root.style.setProperty('--mainShade', '#5CAEFF');
            root.style.setProperty('--mainShade2', '#2C3E50');
            root.style.setProperty('--mainShade3', '#16232f');

            sunBtn.style.display = 'none';
            moonBtn.style.display = 'block';
            sideSunBtn.style.display = 'none';
            sideMoonBtn.style.display = 'block';
            return;
    }

    localStorage.setItem('theme', themeName);
}

const currentThemeIcon = localStorage.getItem('themeIcon');

moonBtn.addEventListener('click', () => {
    Theme('light');
});
sideMoonBtn.addEventListener('click', () => {
    Theme('light');
});

sunBtn.addEventListener('click', () => {
    Theme('dark');
});
sideSunBtn.addEventListener('click', () => {
    Theme('dark');
});