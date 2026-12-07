# Portfolio

My personal portfolio website, built with plain HTML, CSS and JavaScript. It shows my projects, education, skills and certifications, and has a CV download and contact links.

## Sections

- **Home**: introduction with a typing effect and quick links
- **About**: what I work on and a short background
- **Projects**: SnapSort, BookSwap, PropVision AI, PairPopGame, Movie Review App, Weather App and Calculator, each linked to its repository
- **Education**: BS Software Engineering at COMSATS University Islamabad
- **Skills**: languages, frameworks, tools and soft skills
- **Certifications**: Meta Front-End Developer, Software Testing & Automation, CCNA: Introduction to Networks, and more
- **Contact**: email, GitHub and CV download

## Features

- Light and dark theme, remembered between visits
- Responsive layout with a mobile menu
- Active link highlighting while scrolling
- Smooth scrolling that accounts for the sticky header
- No frameworks or build step

## Project structure

```
portfolio/
├── index.html   # page content
├── style.css    # styles and theme variables
├── script.js    # theme toggle, typing effect, menu and scrolling
└── CV.pdf       # downloadable CV
```

## Run locally

No install needed. Clone the repo and open `index.html` in a browser:

```bash
git clone https://github.com/Maham38/portfolio.git
cd portfolio
```

## Updating the content

- Add a project by copying an existing `project-card` block in the Projects section of `index.html`.
- Change the typing effect text in the `titles` list at the top of `script.js`.
- Colors and fonts are CSS variables at the top of `style.css`.
- Replace `CV.pdf` with a new file of the same name to update the CV.

## Contact

Maham Maryam, [GitHub](https://github.com/Maham38)
