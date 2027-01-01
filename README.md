# RecipeBox 🍲

A warm, responsive recipe collection built with React and Vite to celebrate **Ethiopian cuisine** and share it with people from different backgrounds.

As an Ethiopian developer, I wanted RecipeBox to feel like more than a generic recipe grid. Ethiopian food is at the heart of this project, highlighting traditional dishes such as **Doro Wat**, **Shiro Wat**, **Misir Wat**, **Beef Tibs**, **Gomen**, **Kitfo**, **Firfir**, **Beyaynetu**, **Tihlo**, **Genfo**, **Ethiopian Sambusa**, **Ethiopian Himbasha**, **Ethiopian Buna**, and **Ethiopian Spiced Tea**. Alongside these 14 Ethiopian classics, the collection also includes 7 international dishes and drinks (**Chicken Biryani**, **Italian Pasta**, **Mediterranean Salad**, **Tiramisu**, **Chocolate Mousse**, **Mango Smoothie**, and **Strawberry Lemonade**) for variety.

RecipeBox was built for the **SkillMeIn** frontend internship challenge, covering **Week 1** (components, props, local data, `.map()`, stable keys, and responsive CSS Grid) and **Week 2** (live search, category filtering, favourites, and derived `.filter()` rendering), paired with my own creative UI and interaction refinements.

---

## ✨ Features

### Week 1 Core Features

- **Local recipe data (`src/data/recipes.js`):** 21 recipes stored in a dedicated JavaScript module (14 Ethiopian, 7 International).
- **Reusable React components:** Organized into `Header`, `RecipeCard`, `IngredientList`, and `IngredientModal`.
- **Props-based data flow:** Each `RecipeCard` receives its recipe details and event handlers through explicit props (`name`, `category`, `mealType`, `time`, `image`, `description`, `ingredients`, `veg`, `isFavourite`, `onToggleFavourite`, and `onOpenDetails`).
- **Separate `IngredientList` component:** Renders each recipe's ingredients as a semantic `<ul>` list and handles an empty list gracefully.
- **Dynamic list rendering with `.map()`:** Recipe cards, category buttons, ingredient items, and preparation steps are rendered dynamically from data.
- **Stable React keys:** Recipe cards use `recipe.id` as their React `key`; unique ingredient strings and instruction steps are keyed consistently.
- **Responsive CSS Grid:** Displays 3 columns on desktop, 2 columns on tablet, and 1 column on narrow mobile screens.
- **Complete recipe details on each card:** Photograph (with an image-error fallback), name, cuisine and meal category, cooking time, optional **Veg / Non-veg** badge, and ingredient preview.

### Week 2 Core Features

- **Live recipe search:** Controlled search input in the header searches recipes by name with case-insensitive matching and updates results immediately as you type.
- **Category filtering:** Interactive filter buttons for **All**, **Breakfast**, **Lunch**, **Dinner**, **Dessert**, and **Drinks** with clear active-state highlighting.
- **Favourite recipes:** Interactive heart button on every `RecipeCard` adds or removes the recipe ID from `favourites` state without triggering the card flip.
- **Show favourites only:** Dedicated toggle filters the displayed collection to favourited recipes and displays the current favourites count.
- **Combined filtering:** Search text, selected category, and the favourites-only toggle work together seamlessly.
- **Empty results handling:** Displays a friendly message (`"No recipes found. Try another search or change your filters."`) with a quick reset button when no recipes match.
- **React `useState`:** Manages the search query, selected category, favourites array, favourites-only toggle, active modal recipe, card flip state, and theme preference.
- **Derived filtering:** Visible recipes are computed directly during render using `.filter()` on the original `recipes` array rather than duplicating filtered state.

### Personal Creativity and Additional UI Improvements

Added on top of the official Week 1 and Week 2 requirements without introducing Week 3 or Week 4 features:

- **Premium editorial food design:** A warm visual identity inspired by Ethiopian ingredients, pairing forest green, warm cream, and muted gold accents with Playfair Display and DM Sans typography.
- **Light and dark themes:** Custom palettes across the header, hero, cards, search bar, category buttons, overlay, and footer, with `localStorage` persistence for the theme preference only (search and favourites reset on refresh).
- **3D flipping recipe cards:** Clicking any card smoothly rotates it in 3D to show a short description, key ingredient preview, a **Back** control, and a **View Cooking Details** button.
- **Cooking details popup (`IngredientModal`):** Opens a centered, scrollable overlay with the recipe's photograph, prep time, cook time, total time, servings, full ingredients with realistic quantities, and numbered cooking instructions, closing via the close button, clicking outside, or pressing `Escape`.
- **Sticky glass-effect navigation:** Remains fixed at the top while scrolling with a translucent blurred backdrop in both light and dark themes.
- **Continuous looping typewriter animation:** Cycles smoothly through three hero phrases character by character with natural pauses and a blinking gold cursor, while keeping hero height stable and respecting `prefers-reduced-motion`.
- **Custom translucent footer:** Matches the glassmorphic navigation styling in both themes, with GitHub and LinkedIn social icons and SkillMeIn links.
- **Custom tooltips:** Helpful hover and keyboard-focus tooltips on icon-only and interactive controls (heart button, search icon, theme toggle, card flip hint, and modal close button).
- **Visual details and accessibility:** Subtle corner shading, a restrained translucent Beyaynetu background layer, clock icons on cooking times, keyboard focus outlines, and `prefers-reduced-motion` support.

---

## 🛠️ Technologies Used

- **React** : Building reusable UI components and managing interactive state (`useState`, `useEffect`, `useRef`, `useId`).
- **JavaScript (ES6+)** : Local recipe data structure, `.map()` and `.filter()` array methods, event handlers, and theme persistence.
- **JSX** : Writing readable component markup inside React.
- **Vite** : Fast local development server and production bundling.
- **HTML5** : Semantic page structure, accessible landmarks, headings, and lists.
- **CSS3 & CSS Grid** : Custom properties for light/dark theming, 3D card flip transforms, responsive grid layout, Flexbox alignment, glassmorphism (`backdrop-filter`), tooltips, and `prefers-reduced-motion` support.
- **oxlint** : Checking React and JavaScript code quality during development.
- **Git & GitHub** : Version control and project hosting.

---

## 📁 Project Structure

```text
recipebox/
├── public/
│   ├── favicon.svg              # RecipeBox browser tab icon
│   ├── images/                  # 21 local recipe photographs + hero-table.jpg
│   └── screenshots/             # Real application screenshots for documentation
├── src/
│   ├── components/
│   │   ├── Header.jsx           # Brand mark, Home/About links, search bar, and theme toggle
│   │   ├── RecipeCard.jsx       # 3D flipping card with heart button, Veg badge, and ingredient preview
│   │   ├── IngredientList.jsx   # Reusable semantic <ul> list of ingredients
│   │   └── IngredientModal.jsx  # Scrollable cooking details overlay with full ingredients & steps
│   ├── data/
│   │   └── recipes.js           # Local array of 21 recipes (14 Ethiopian, 7 International)
│   ├── App.jsx                  # Main layout, Week 2 filter state, typewriter hero, About, and footer
│   ├── main.jsx                 # React entry point
│   └── index.css                # Light/dark theme tokens, 3D flip, modal, tooltips, and responsive styles
├── .gitignore                   # Excludes node_modules, dist, logs, and .env files
├── .oxlintrc.json               # Linter configuration
├── index.html                   # Document head, pre-paint theme script, title, and Google Fonts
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

5. Optional, run the linter:
   ```bash
   npm run lint
   ```

---

## ✅ Week 1 and Week 2 Challenge Requirements

### Week 1 Requirements (Completed)
- React + Vite project with default demo content removed.
- Recipe data stored locally in `src/data/recipes.js` with `id`, `name`, `category`, `time`, `image`, `ingredients`, and optional `veg`.
- Reusable `Header`, `RecipeCard`, and `IngredientList` components using props and `.map()` with stable keys (`recipe.id`).
- Responsive CSS Grid layout.

### Week 2 Requirements (Completed)
- Controlled search input (`useState`), case-insensitive name matching, and reset on page refresh.
- Category filter buttons (`All`, `Breakfast`, `Lunch`, `Dinner`, `Dessert`, and the `Drinks` extension).
- Favourites state storing recipe IDs, heart toggles on every card, and a **Favourites only** toggle.
- Combined `.filter()` rendering during render and a friendly empty-results message.

Features assigned to **Week 3 or Week 4** (external API integration, React Router, Context API, meal planning, authentication, or backend persistence) are intentionally not implemented.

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
| `doro-wat.jpg` | Doro Wat | [Diversivore - Doro Wat](https://www.diversivore.com/wp-content/uploads/2023/05/Doro-Wat-mobile-banner-1.jpg) | Diversivore | Editorial source credited (no CC license stated) |
| `shiro-wat.jpg` | Shiro Wat | [Wikimedia Commons - `Taita and shiro.jpg`](https://commons.wikimedia.org/wiki/File:Taita_and_shiro.jpg) | Temesgen Woldezion (edited by Merhawie Woldezion) | CC BY-SA 2.5 |
| `misir-wat.jpg` | Misir Wat | [Lentils.org - Mesir Wat](https://www.lentils.org/wp-content/uploads/2022/06/1Sask-Pulse-Mesir-Wat-Ethiopian-Spiced-Red-Lentils-7457-1600x1036.jpg) | Saskatchewan Pulse Growers / Lentils.org | Editorial source credited (no CC license stated) |
| `beef-tibs.jpg` | Beef Tibs | [Wikimedia Commons - `Ye Bere Tibs`](https://commons.wikimedia.org/wiki/File:Ye_Bere_Tibs_-_tenderized,_lean,_cubed_beef,_cooked_in_berbere_sauce._-Ethiopian_-Oakland_(14987170060).jpg) | Arnold Gatilao | CC BY 2.0 |
| `gomen.jpg` | Gomen | [Wikimedia Commons - `Ayib and gomen.jpg`](https://commons.wikimedia.org/wiki/File:Ayib_and_gomen.jpg) | stu_spivack | CC BY-SA 2.0 |
| `kitfo.jpg` | Kitfo | [Wikimedia Commons - `Kitfo, Ayib and Injera.jpg`](https://commons.wikimedia.org/wiki/File:Kitfo,_Ayib_and_Injera.jpg) | Lelaw Wondimu | CC BY-SA 4.0 |
| `firfir.jpg` | Firfir | [Wikimedia Commons - `Taita fit-fit.jpg`](https://commons.wikimedia.org/wiki/File:Taita_fit-fit.jpg) | Temesgen Woldezion (edited by Merhawie Woldezion) | CC BY-SA 2.5 |
| `beyaynetu.jpg` | Beyaynetu & Collection backdrop | [Wikimedia Commons - `Beyaynetu.JPG`](https://commons.wikimedia.org/wiki/File:Beyaynetu.JPG) | Dawityirga | CC BY-SA 4.0 |
| `tihlo.jpg` | Tihlo | [Mashed - Iconic Ethiopian Foods (`tihelo`)](https://www.mashed.com/img/gallery/iconic-ethiopian-foods-you-have-to-try-before-you-die/tihelo-1654285937.jpg) | Mashed | Editorial source credited (no CC license stated) |
| `genfo.jpg` | Genfo | [Wikimedia Commons - `Ga'at food.jpg`](https://commons.wikimedia.org/wiki/File:Ga%27at_food.jpg) | Wikimedia Commons contributor | CC BY-SA |
| `sambusa.jpg` | Ethiopian Sambusa | [Wikimedia Commons - `Samosachutney.jpg`](https://commons.wikimedia.org/wiki/File:Samosachutney.jpg) | Wikimedia Commons contributor | CC BY-SA |
| `himbasha.jpg` | Ethiopian Himbasha | [Wikimedia Commons - `Himbasha.jpg`](https://commons.wikimedia.org/wiki/File:Himbasha.jpg) | Wikimedia Commons contributor | CC BY-SA 2.5 |
| `ethiopian-buna.jpg` | Ethiopian Buna | [FoodsAdventures - Ethiopian Buna](https://foodsadventures.com/wp-content/uploads/2026/09/ethiopian-buna-hero.jpg) | FoodsAdventures | Editorial source credited (no CC license stated) |
| `spiced-tea.jpg` | Ethiopian Spiced Tea | [Wikimedia Commons - `Masala Chai.JPG`](https://commons.wikimedia.org/wiki/File:Masala_Chai.JPG) | Wikimedia Commons contributor | Public Domain |
| `chicken-biryani.jpg` | Chicken Biryani | [Unsplash - `photo-1631515243349-e0cb75fb8d3a`](https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a) | Unsplash contributor | Unsplash License |
| `pasta.jpg` | Italian Pasta | [Unsplash - `photo-1671523557969-14e564017d09`](https://unsplash.com/photos/a-plate-of-pasta-with-tomatoes-and-basil-14e564017d09) | Elena Leya | Unsplash License |
| `mediterranean-salad.jpg` | Mediterranean Salad | [Wikimedia Commons - `Greece Food Horiatiki.JPG`](https://commons.wikimedia.org/wiki/File:Greece_Food_Horiatiki.JPG) | User:Jpatokal | CC BY-SA 4.0 |
| `tiramisu.jpg` | Tiramisu | [Wikimedia Commons - `Tiramisu - Raffaele Diomede.jpg`](https://commons.wikimedia.org/wiki/File:Tiramisu_-_Raffaele_Diomede.jpg) | Raffaele Diomede | CC BY-SA |
| `chocolate-mousse.jpg` | Chocolate Mousse | [Wikimedia Commons - `Chocolate coffee mousse.jpg`](https://commons.wikimedia.org/wiki/File:Chocolate_coffee_mousse.jpg) | Wikimedia Commons contributor | CC BY-SA |
| `mango-smoothie.jpg` | Mango Smoothie | [Unsplash - `photo-1623065422902-30a2d299bbe4`](https://images.unsplash.com/photo-1623065422902-30a2d299bbe4) | Julia Zyablova | Unsplash License |
| `strawberry-lemonade.jpg` | Strawberry Lemonade | [Unsplash - `photo-1650092071863-b47da0c0065b`](https://images.unsplash.com/photo-1650092071863-b47da0c0065b) | Unsplash contributor | Unsplash License |
| `hero-table.jpg` | Hero background | [Wikimedia Commons - `Injera with eight kinds of stew.jpg`](https://commons.wikimedia.org/wiki/File:Injera_with_eight_kinds_of_stew.jpg) | Artem.G | CC BY-SA 4.0 |

*For `CC BY-SA` photos, please keep attribution and share-alike terms if redistributing.*

---

## 👤 Author & Links

Developed by **Maireg Shewangizaw** as part of the **SkillMeIn** Week 1 and Week 2 frontend challenges.

- **GitHub:** https://github.com/MagiJo4
- **LinkedIn:** https://www.linkedin.com/in/maireg-shewangizaw-8529b7458



## Internship

This project was built during the remote [React internship](https://www.skill-me-intern.in/internships/react-frontend?utm_source=github&utm_medium=readme&utm_campaign=project_readme) at [SkillMe](https://www.skill-me-intern.in/?utm_source=github&utm_medium=readme). Each weekly milestone was reviewed and approved by the SkillMe team.

[![SkillMe React internship](https://img.shields.io/static/v1?label=SkillMe&message=React%20internship&color=4f46e5)](https://www.skill-me-intern.in/portfolio.html?student_id=4919)

Verified Proof of Work: https://www.skill-me-intern.in/portfolio.html?student_id=4919
