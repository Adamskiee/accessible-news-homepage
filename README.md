# Frontend Mentor - News homepage solution

This is a solution to the [News homepage challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/news-homepage-H6SWTa1MFl). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## Table of contents

- [Frontend Mentor - News homepage solution](#frontend-mentor---news-homepage-solution)
  - [Table of contents](#table-of-contents)
  - [Overview](#overview)
    - [The challenge](#the-challenge)
    - [Screenshot](#screenshot)
    - [Links](#links)
  - [My process](#my-process)
    - [Built with](#built-with)
    - [What I learned](#what-i-learned)
    - [Continued development](#continued-development)
    - [Useful resources](#useful-resources)
  - [Author](#author)

## Overview

### The challenge

Users should be able to:

- View the optimal layout for the interface depending on their device's screen size
- See hover and focus states for all interactive elements on the page

### Screenshot

![Desktop](./screenshots/desktop.jpeg)
![Tablet](./screenshots/tablet.jpeg)
![Mobile](./screenshots/mobile.jpeg)

### Links

- Solution URL: [GitHub](https://github.com/adamskiee-frontendmentor-projects/accessible-news-homepage)
- Live Site URL: [Live Site URL](https://adamskiee-frontendmentor-projects.github.io/accessible-news-homepage/)

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties
- Flexbox
- CSS Grid
- Mobile-first workflow
- Vanila JS
- [Tailwind](https://tailwindcss.com/) - CSS Framework
- [Fluid for Tailwind](https://fluid.tw/) - For better responsive design

### What I learned

- Working with `dialog` element

```html
<dialog class="mobile-menu" id="mobile-menu" >
    <div class="mobile-menu__content" aria-live="polite">
        <button type="button" class="close-btn" id="close-btn">
            <img src="./build/images/icon-menu-close.svg" alt="">
            <span class="sr-only">Close</span>
        </button>
        <ul class="mobile-menu__nav">
        <li><a href="" class="nav-link">Home</a></li>
        <li><a href="" class="nav-link">New</a></li>
        <li><a href="" class="nav-link">Popular</a></li>
        <li><a href="" class="nav-link">Trending</a></li>
        <li><a href="" class="nav-link">Categories</a></li>
        </ul>
    </div>
</dialog>
```

- JS Fallback

```css
dialog {
    @apply hidden;
}
dialog[open] {
    @apply block
}
```

- Styling `dialog` element

```css
.mobile-menu {
    @apply bg-off-white h-screen left-0 mobile:left-32 w-auto right-0 px-6 py-8 m-0 max-h-screen;
}
.mobile-menu::backdrop {
    background: rgba(0,0,0,.5);
}
```

### Continued development

1. I want to explore more regarding to whether I should prevent horizontal scrolling if the viewport width is super small or not.
2. I want to improve myself when it comes to naming the class of the elements

### Useful resources

- [ChatGPT](https://chatgpt.com/) - This helped me to have a quick understanding on the specific context. However, you should be careful of extremely relying on this. Just use it as a tool.

## Author

- Frontend Mentor - [@Adamskiee](https://www.frontendmentor.io/profile/Adamskiee)
