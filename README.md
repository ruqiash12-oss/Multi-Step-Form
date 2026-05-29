# Frontend Mentor - Multi-step form solution

This is a solution to the [Multi-step form challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/multistep-form-YVAnSdqQBJ). Frontend Mentor challenges help you improve your coding skills by building realistic projects. 

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [AI Collaboration](#ai-collaboration)
- [Author](#author)

## Overview

### The challenge

Users should be able to:

- Complete each step of the sequence seamlessly.
- Go back to a previous step to update their selections without losing entered data.
- See a summary of their selections on the final step and confirm their order.
- View the optimal layout for the interface depending on their device's screen size (Highly responsive Mobile & Desktop layouts).
- See hover, active, and focus states for all interactive elements on the page.
- Receive advanced form validation messages with key triggers like pressing **Enter**.


### Links
- Live Site URL: [ https://multi-step-form-9dn5.vercel.app/ ]

## My process

### Built with

- Semantic HTML5 markup
- Mobile-first workflow
- [React](https://reactjs.org/) - JavaScript Library
- [Tailwind CSS](https://tailwindcss.com) - Utility-first CSS framework
- [React Router DOM](https://reactrouter.com) - For declarative routing between steps

### What I learned

In this project, I built a responsive and dynamic sidebar navigation component (`StepsSection`). It syncs with the current step automatically and changes its layout fluidly based on the user's screen size.

**Key implementations:**
- **Dynamic Step Tracking:** Used React Router's `useLocation` hook to detect the current URL path and highlight the active step number dynamically.
- **Tailwind Responsiveness:** Switched from a horizontal layout (`flex`) on mobile to a vertical layout (`md:flex-col`) on desktop, while dynamically changing the background images (`bg-sidebar-mobile` to `bg-sidebar-desktop`).
- **Clean Mapping:** Avoided code duplication by mapping over a clean array of step data.

### AI Collaboration

I collaborated effectively with an AI assistant to engineer optimal layouts, handle cross-component state updates, and debug tricky edge cases.

- **Tools Used:** Gemini
- **Use Cases:** 
  - Refactoring responsive design layouts to ensure the mobile card floats nicely over the background sidebar asset without breaking layout flows.
  - Designing a centralized routing layout using a nested `<Container />` architecture inside `React Router`.
  - Troubleshooting keyboard interactions (`Enter` key triggers) to prevent boilerplate pollution across various views.
- **What worked well:** The collaborative pair-programming approach made layout adjustments and standard React state patterns super quick to iterate on.

## Author

- Frontend Mentor - [@ruqiash12-oss]( https://www.frontendmentor.io/profile/ruqiash12-oss )
