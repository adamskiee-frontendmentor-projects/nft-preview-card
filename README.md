# Frontend Mentor - NFT preview card component solution

This is a solution to the [NFT preview card component challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/nft-preview-card-component-SbdUL_w0U). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## Table of contents

- [Frontend Mentor - NFT preview card component solution](#frontend-mentor---nft-preview-card-component-solution)
  - [Table of contents](#table-of-contents)
  - [Overview](#overview)
    - [The challenge](#the-challenge)
    - [Screenshot](#screenshot)
    - [Links](#links)
  - [My process](#my-process)
    - [Built with](#built-with)
    - [What I learned](#what-i-learned)
  - [Author](#author)

## Overview

### The challenge

Users should be able to:

- View the optimal layout depending on their device's screen size
- See hover states for interactive elements

### Screenshot

![Desktop](/screenshots/desktop.jpeg)
![Tablet](/screenshots/tablet.jpeg)
![Mobile](/screenshots/mobile.jpeg)

### Links

- Solution URL: [GitHub](https://github.com/adamskiee-frontendmentor-projects/nft-preview-card)
- Live Site URL: [Live Site URL](https://adamskiee-frontendmentor-projects.github.io/nft-preview-card/)

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties
- Flexbox
- CSS Grid
- Mobile-first workflow
- [Tailwind CSS](https://tailwindcss.com/) - CSS Framework
- [Fluid Tailwind](https://fluid.tw/) - For responsive design

### What I learned

- BEM Naming Conventions

```css
.c-card__content {
    @apply flex flex-col gap-4 py-4 border-b-blue-800 border-b
}
.c-card__l-image-container {
    @apply relative w-full cursor-pointer 
}
.c-card__img {
    @apply rounded-xl 
}
```

## Author

- Frontend Mentor - [@Adamskiee](https://www.frontendmentor.io/profile/Adamskiee)
