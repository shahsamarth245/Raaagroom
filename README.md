# RaagRoom — Musical Instrument Learning Website

**Student:** Samarth Shah  
**Enrolment No.:** BTTC26O1115  
**Course:** B.Tech, Computer Science and Technology, Section B  
**Subject:** Web Technology Lab (34261107)

## Project overview
RaagRoom is a responsive five-page educational website for discovering musical instruments, exploring learning levels and recording practice sessions.

## Pages
1. `index.html` — Home page and navigation
2. `instruments.html` — Instrument catalogue with live search and category filter
3. `lessons.html` — Beginner, intermediate and advanced learning paths
4. `practice.html` — Practice countdown timer and local practice journal
5. `about.html` — Project information and validated contact form

## Technologies
- HTML5 semantic structure and interconnected navigation
- External CSS, CSS Grid, Flexbox and responsive media queries
- JavaScript event handling and DOM manipulation
- Form validation, localStorage, search/filter and timer interactions
- `instruments.xml` — structured XML instrument catalogue

## Run the project
Open `index.html` in a modern browser. No server or package installation is required. Google Fonts are loaded online; the site uses fallback fonts if unavailable.

## Meaningful JavaScript features
1. Mobile navigation toggle
2. Instrument search and category filtering
3. Learning path changes when the level is selected
4. Practice countdown timer with pause/resume/reset
5. Validated practice form with localStorage journal
6. Contact form validation (front-end demonstration)

## XML
Open `instruments.xml` in a browser or XML editor to inspect the structured instrument data. It is a well-formed standalone XML document.

## GitHub upload
Create a new GitHub repository, then upload all files and the `assets` folder. Suggested repository name: `raagroom-musical-instrument-learning`.


## Connect the feedback form to your email
1. Create a free account at https://formspree.io/ with `26tc1sa115@mitsgwl.ac.in`.
2. Verify your email address and create a new form. Set the form notification/recipient email to `26tc1sa115@mitsgwl.ac.in`.
3. Copy the endpoint shown by Formspree (it looks like `https://formspree.io/f/xxxxxxxx`).
4. Open `script.js` and replace `https://formspree.io/f/REPLACE_WITH_YOUR_FORM_ID` in `FORMSPREE_ENDPOINT` with your real endpoint.
5. Save and test the form. Formspree may require you to confirm the first submission by email.

Until a real Formspree endpoint is added and the recipient email is verified, the feedback form will not send messages.
