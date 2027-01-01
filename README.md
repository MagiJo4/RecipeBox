# RecipeBox 🍲

A warm, responsive recipe collection built with React and Vite to celebrate **Ethiopian cuisine** and share it with people from different backgrounds.

As an Ethiopian developer, I wanted RecipeBox to feel like more than a generic recipe grid. Ethiopian food is at the heart of this project, highlighting traditional dishes such as **Doro Wat**, **Shiro Wat**, **Misir Wat**, **Beef Tibs**, **Gomen**, **Kitfo**, **Firfir**, **Beyaynetu**, and **Kik Alicha**. Alongside these 9 Ethiopian classics, the collection also includes 3 international dishes (**Chicken Biryani**, **Italian Pasta**, and **Mediterranean Salad**) for variety.

RecipeBox was built as a frontend submission for the **SkillMeIn Week 1** challenge, focusing on core React fundamentals: components, props, local data, `.map()`, stable keys, and responsive layout.

---

## ✨ Features

### Week 1 Core Features

- **Local recipe data (`src/data/recipes.js`):** 12 recipes stored in a dedicated JavaScript module (9 Ethiopian, 3 International).
- **Reusable React components:** Organized into `Header`, `RecipeCard`, `IngredientList`, and `IngredientModal`.
- **Props-based data flow:** Each `RecipeCard` receives its recipe details through explicit props (`name`, `category`, `time`, `image`, `ingredients`, `veg`, and `onOpenIngredients`).
- **Separate `IngredientList` component:** Renders each recipe's ingredients as a semantic `<ul>` list and handles an empty list gracefully.
- **Dynamic list rendering with `.map()`:** Recipe cards, ingredient items, and preparation steps are rendered dynamically from data.
- **Stable React keys:** Recipe cards use `recipe.id` as their React `key`; unique ingredient strings and instruction steps are keyed consistently.
- **Responsive CSS Grid:** Adapts cleanly across desktop, tablet, and mobile screens.
- **Complete recipe details on each card:** Photograph (with an image-error fallback), name, category, cooking time, optional **Veg / Non-veg** badge, and ingredients.

### Additional Creative UI Improvements

Added on top of the Week 1 architecture without introducing Week 2–4 features:

- **Light and dark theme toggle:** Switch between a warm ivory/forest-green light theme and a dark charcoal-green/gold dark theme from the header button, keeping the visual identity consistent across cards, buttons, modals, navigation, and footer.
- **Clock icon cooking-time badge:** Pairs a compact inline SVG clock icon with each recipe's cooking time for easier scanning.
- **Collapsible ingredient dropdown:** Each card keeps its inline ingredient list hidden by default behind a small circular arrow button on the right side of the ingredient header row, keeping the initial grid compact and balanced.
- **Ingredient focus popup (`IngredientModal`):** Clicking the **Ingredients** heading opens a centered rectangular modal with a blurred, dimmed backdrop. It shows the selected recipe's name, category, cooking time, full ingredient list, and numbered preparation steps. It closes via the close button, clicking outside, or pressing `Escape`, and locks background scrolling while open.
- **`Explore Recipes` and `See All Recipes` anchor links:** Both share the same primary button styling and smooth hover transition, linking to the `#recipes` section on the page. They are presentational in-page links — there is no search, filtering, or separate recipes page in Week 1.
- **Sticky glass-effect navigation bar:** Remains visible at the top while scrolling with a translucent, blurred background in both light and dark themes while keeping text, icons, and buttons sharp.
- **Footer social & project links:** Includes GitHub and LinkedIn icon links (opening in new tabs with `rel="noopener noreferrer"`) alongside placeholder links for SkillMeIn.

---

## 🛠️ Technologies Used

- **React** — Building reusable UI components and managing small UI states (theme, dropdown expansion, active modal).
- **JavaScript (ES6+)** — Local recipe data structure, `.map()` rendering, arrow functions, and event handling.
- **JSX** — Writing readable component markup inside React.
- **Vite** — Fast local development server and production bundling.
- **HTML5** — Semantic page structure, accessible landmarks, headings, and lists.
- **CSS3 & CSS Grid** — Custom properties for light/dark theming, responsive grid layout, Flexbox alignment, glassmorphism (`backdrop-filter`), transitions, and `prefers-reduced-motion` support.
- **oxlint** — Checking React and JavaScript code quality during development.
- **Git & GitHub** — Version control and project hosting.

---

## 📁 Project Structure

```text
recipebox/
├── public/
│   ├── favicon.svg              # RecipeBox browser tab icon
│   └── images/                  # 12 recipe photos + 2 background photos
├── src/
│   ├── components/
│   │   ├── Header.jsx           # Brand mark, tagline, section links, and theme toggle
│   │   ├── RecipeCard.jsx       # Card image, meta, Veg/Non-veg badge, clock badge, and ingredient header
│   │   ├── IngredientList.jsx   # Reusable semantic <ul> list of ingredients
│   │   └── IngredientModal.jsx  # Centered focus popup with ingredients and numbered steps
│   ├── data/
│   │   └── recipes.js           # Local array of 12 recipe objects (9 Ethiopian, 3 International)
│   ├── App.jsx                  # Main layout, theme/modal state, hero, grid, and footer
│   ├── main.jsx                 # React entry point
│   └── index.css                # Light/dark theme tokens, layout, grid, modal, and responsive styles
├── .oxlintrc.json               # Linter configuration
├── index.html                   # Document head, title, and Google Fonts links
├── package.json                 # Project dependencies and npm scripts
├── PROJECT_SPEC_WEEK1_RECIPEBOX.md
├── README.md
└── vite.config.js               # Vite configuration
```

---

## 🚀 How to Run Locally

1. Clone the repository:
   ```bash
   git clone https://github.com/MagiJo4/RecipeBox.git
   cd RecipeBox
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```
   Open the local URL displayed in your terminal (typically `http://localhost:5173`).

4. Build for production:
   ```bash
   npm run build
   ```

5. Optional — run the linter:
   ```bash
   npm run lint
   ```

---

## ✅ Week 1 Challenge Requirements

This project addresses every Week 1 requirement from `PROJECT_SPEC_WEEK1_RECIPEBOX.md`:

- React + Vite project with default demo content removed
- Recipe data stored locally in `src/data/recipes.js` (12 recipes with `id`, `name`, `category`, `time`, `image`, `ingredients`, `instructions`, and `veg`)
- Reusable `Header`, `RecipeCard`, and `IngredientList` components
- Data passed through props from `App.jsx` to `RecipeCard` and into `IngredientList`
- Lists rendered dynamically using `.map()` with stable keys (`recipe.id` for cards)
- Responsive CSS Grid across desktop, tablet, and mobile viewports
- Optional **Veg / Non-veg** badge implemented

The additional UI enhancements (theme toggle, sticky blurred navbar, collapsible inline ingredient list, and ingredient focus modal) were added while preserving this simple Week 1 architecture.

Features assigned to **Week 2, Week 3, or Week 4** — such as search, category filtering, favourites/saved recipes, React Router, external API integration, context/global state, authentication, or meal planning — are intentionally not implemented.

---

## 📸 Screenshots

### Light Theme
![RecipeBox Light Theme](public/screenshots/recipebox-light.png)

### Dark Theme
![RecipeBox Dark Theme](public/screenshots/recipebox-dark.png)

### Mobile Responsive Design
![RecipeBox Mobile View](public/screenshots/recipebox-mobile.png)

### Ingredient Details Popup
![RecipeBox Ingredient Popup](public/screenshots/recipebox-ingredient-popup.png)

---

## 📷 Image Sources & Attribution

All photographs are stored locally inside `public/images/` and referenced with relative paths (for example `/images/doro-wat.jpg`).

| File | Recipe / Usage | Source | Author | License |
| --- | --- | --- | --- | --- |
| `doro-wat.jpg` | Doro Wat | [Wikimedia Commons — `Ethiopian wat.jpg`](https://commons.wikimedia.org/wiki/File:Ethiopian_wat.jpg) | stu_spivack | CC BY-SA 2.0 |
| `shiro-wat.jpg` | Shiro Wat | [Wikimedia Commons — `Taita and shiro.jpg`](https://commons.wikimedia.org/wiki/File:Taita_and_shiro.jpg) | Temesgen Woldezion (edited by Merhawie Woldezion) | CC BY-SA 2.5 |
| `misir-wat.jpg` | Misir Wat | [Lentils.org — Mesir Wat](https://www.lentils.org/wp-content/uploads/2022/06/1Sask-Pulse-Mesir-Wat-Ethiopian-Spiced-Red-Lentils-7457-1600x1036.jpg) | Saskatchewan Pulse Growers / Lentils.org | Editorial source credited (no CC license stated) |
| `beef-tibs.jpg` | Beef Tibs | [Wikimedia Commons — `Ye Bere Tibs`](https://commons.wikimedia.org/wiki/File:Ye_Bere_Tibs_-_tenderized,_lean,_cubed_beef,_cooked_in_berbere_sauce._-Ethiopian_-Oakland_(14987170060).jpg) | Arnold Gatilao | CC BY 2.0 |
| `gomen.jpg` | Gomen | [Wikimedia Commons — `Ayib and gomen.jpg`](https://commons.wikimedia.org/wiki/File:Ayib_and_gomen.jpg) | stu_spivack | CC BY-SA 2.0 |
| `kitfo.jpg` | Kitfo | [Wikimedia Commons — `Kitfo, Ayib and Injera.jpg`](https://commons.wikimedia.org/wiki/File:Kitfo,_Ayib_and_Injera.jpg) | Lelaw Wondimu | CC BY-SA 4.0 |
| `firfir.jpg` | Firfir | [Wikimedia Commons — `Taita fit-fit.jpg`](https://commons.wikimedia.org/wiki/File:Taita_fit-fit.jpg) | Temesgen Woldezion (edited by Merhawie Woldezion) | CC BY-SA 2.5 |
| `beyaynetu.jpg` | Beyaynetu | [Wikimedia Commons — `Beyaynetu.JPG`](https://commons.wikimedia.org/wiki/File:Beyaynetu.JPG) | Dawityirga | CC BY-SA 4.0 |
| `kik-alicha.jpg` | Kik Alicha | [Wikimedia Commons — `KIK ALICHA, MISIR, GOMEN and TIKIL GOMEN.jpg`](https://commons.wikimedia.org/wiki/File:KIK_ALICHA,_MISIR,_GOMEN_and_TIKIL_GOMEN.jpg) | stu_spivack | CC BY-SA 2.0 |
| `chicken-biryani.jpg` | Chicken Biryani | [Unsplash — `photo-1631515243349-e0cb75fb8d3a`](https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a) | Unsplash contributor | Unsplash License |
| `pasta.jpg` | Italian Pasta | [Unsplash — `photo-1671523557969-14e564017d09`](https://unsplash.com/photos/a-plate-of-pasta-with-tomatoes-and-basil-14e564017d09) | Elena Leya | Unsplash License |
| `mediterranean-salad.jpg` | Mediterranean Salad | [Wikimedia Commons — `Greece Food Horiatiki.JPG`](https://commons.wikimedia.org/wiki/File:Greece_Food_Horiatiki.JPG) | User:Jpatokal | CC BY-SA 4.0 |
| `hero-table.jpg` | Hero background | [Wikimedia Commons — `Injera with eight kinds of stew.jpg`](https://commons.wikimedia.org/wiki/File:Injera_with_eight_kinds_of_stew.jpg) | Artem.G | CC BY-SA 4.0 |
| `spices-bg.jpg` | Collection backdrop | [Unsplash — `photo-1579705745177-b13f157e7f3e`](https://images.unsplash.com/photo-1579705745177-b13f157e7f3e) | Unsplash contributor | Unsplash License |

*Images were resized and cropped to fit the card and hero frames consistently. For `CC BY-SA` photos, please keep attribution and share-alike terms if redistributing.*

---

## 👤 Author & Links

Developed by **Maireg Shewangizaw** as part of the **SkillMeIn Week 1** frontend challenge.

- **GitHub:** https://github.com/MagiJo4
- **LinkedIn:** https://www.linkedin.com/in/maireg-shewangizaw-8529b7458



## Internship

This project was built during the remote [React internship](https://www.skill-me-intern.in/internships/react-frontend?utm_source=github&utm_medium=readme&utm_campaign=project_readme) at [SkillMe](https://www.skill-me-intern.in/?utm_source=github&utm_medium=readme). Each weekly milestone was reviewed and approved by the SkillMe team.

[![SkillMe React internship](https://img.shields.io/static/v1?label=SkillMe&message=React%20internship&color=4f46e5)](https://www.skill-me-intern.in/portfolio.html?student_id=4919)

Verified Proof of Work: https://www.skill-me-intern.in/portfolio.html?student_id=4919
