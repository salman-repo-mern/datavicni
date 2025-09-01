# React Assignment Project
This project is a React-based single-page application (SPA) built for an assignment. It includes multiple sections, smooth scrolling navigation, a reusable NestedCheckbox component with expand/collapse functionality, and a clean UI featuring sections like Home, About, Services, and a custom Card component.

## 🚀 Features
 Navigation
Responsive Navbar: A fully responsive navigation bar for seamless browsing on all devices.

Smooth Scrolling: Smooth, animated scrolling to different sections of the page.

## Pages/Sections
* Home: Landing section with the main hero content.
*  About: Section containing information about the project or company.
* Services: A dedicated area to display services offered.
*  Card: Showcases a reusable card component, featuring a functional nested checkbox list.
* Footer: A clean footer with relevant links and copyright information.

____
# NestedCheckbox Component

Parent Toggle: A top-level checkbox to select or deselect all items.

Category Toggles: Intermediate checkboxes to select or deselect all items within a specific category.

Expand/Collapse: Clicking on a category header smoothly expands or collapses the list of child checkboxes.

Indeterminate State: Parent checkboxes correctly show a mixed state when only some children are selected.

## Animations & Transitions
Smooth Scrolling: Graceful scrolling between page sections.

Interactive Checkboxes: Custom styling and animations for checkbox states (checked, indeterminate).

Accordion Animation: A clean expand and collapse animation for the nested checkbox categories.

```📂 Folder Structure
project-root/
│── src/
│   ├── components/
│   │   ├── Footer.js
│   │   ├── Navbar.js
│   │
│   ├── pages/
│   │   ├── Home.js
│   │   ├── About.js
│   │   ├── Services.js
│   │   └── Card.js
│   │
│   ├── App.js
│   ├── index.css
│   └── index.js
│
│── package.json
└── README.md
```

## 🛠️ Tech Stack
React.js: A JavaScript library for building user interfaces.
react-scroll: For handling smooth scrolling navigation in the single-page layout

* react-icons: For including popular icons easily.

* CSS (custom styles): For all styling, responsiveness, and animations.

## ⚙️ Installation & Setup
Clone the repository:

git clone [https://github.com/your-username/your-repo.git](https://github.com/your-username/your-repo.git)

Navigate to the project directory:

``` cd app

Install dependencies:

npm install

Run the development server:

npm start

Open in browser:
Open http://localhost:3000 to view it in the browser.


📸 Demo Preview
http://datavinci.ccbp.tech