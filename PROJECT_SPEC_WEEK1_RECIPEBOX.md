# RecipeBox — Week 1 Project Specification

> **Project:** RecipeBox: Recipe Finder & Meal Planner  
> **Milestone:** Week 1 — Recipe Cards with Components & Props  
> **Implementation environment:** Google Antigravity (coding agent)  
> **Primary stack:** React, JSX, JavaScript, Vite and CSS  
> **Scope rule:** Complete Week 1 fully. Do not implement features assigned to later weeks.

---

## 1. Instructions to the coding agent

Read this document from beginning to end before changing or creating files. Treat it as the source of truth for the Week 1 implementation.

Build a polished, responsive React frontend for RecipeBox. The result should look like a carefully designed recipe discovery website, with Ethiopian cuisine as its main identity and a small selection of international recipes for variety.

The most important priorities, in order, are:

1. **Follow every Week 1 requirement exactly and do not implement later-week features.**
2. **Write clear, natural, understandable code.** This is a top priority. The project should look like work written and understood by a real developer, not an over-engineered code-generation exercise.
3. Make the interface visually distinctive, coherent and responsive.
4. Make the project straightforward for an internship reviewer to inspect and evaluate.
5. Run the application, inspect it in a browser at desktop and mobile sizes, check the browser console and fix errors and warnings before reporting completion.

Do not add features simply because they are possible. Do not turn this into a complete recipe platform. The goal is to demonstrate the Week 1 React fundamentals cleanly.

### How to make implementation decisions

- If a visual idea conflicts with the Week 1 requirements, preserve the Week 1 requirements.
- If an implementation is unnecessarily complicated, choose the simpler readable solution.
- Do not install a library when a small amount of ordinary React or CSS can do the job.
- Do not invent additional product requirements.
- Do not ask the project owner to make routine decisions that can reasonably be made from this specification. Use the stated design direction and sensible defaults.
- Do not silently skip a requirement. If something cannot be completed, explain exactly what is missing and why.

---

## 2. Project purpose and Week 1 boundary

RecipeBox is a frontend web application for presenting recipes. It should feel like the first well-designed version of a real food discovery product, but this milestone is only the first step.

### Week 1 learning objectives

The implementation must demonstrate:

- Creating and running a React project with Vite.
- Writing React components in JSX.
- Passing data to components through props, including arrays.
- Rendering lists with `.map()` and using stable keys.
- Separating the recipe card and ingredient list into reusable components.
- Keeping recipe information in a local JavaScript data file.
- Displaying recipe cards in a responsive CSS Grid.

### Required Week 1 work

1. Create the project using Vite's React template.
2. Remove the default Vite demo content and begin with a clean application.
3. Create `src/data/recipes.js` containing 6–8 recipe objects.
4. Each recipe must have:
   - `id`
   - `name`
   - `category`
   - `time` (number of minutes)
   - `image`
   - `ingredients` (an array of strings)
5. Build a `Header` component showing the RecipeBox app name and a short tagline.
6. Build a reusable `RecipeCard` component. It must receive recipe information through props and display the recipe image, name, category and cooking time.
7. Build a separate `IngredientList` component. It must receive the `ingredients` array through props and render it as a semantic unordered list.
8. Use `RecipeCard` inside the main `App` component to render every recipe from the local data file with `.map()`.
9. Give each rendered recipe a stable React `key`, using its `id`.
10. Display the cards in a responsive CSS Grid.
11. Ensure the app starts and runs without errors or React key warnings.

### Optional Week 1 stretch goal

Add a `veg` boolean field to each recipe and show a small **Veg** or **Non-veg** badge on the card based on that value.

This is the only stretch goal in scope. Keep it small and presentational.

---

## 3. Strictly out of scope for Week 1

Do not implement any of the following:

- Search or search input functionality.
- Category filtering or sorting controls.
- Favourites, saved recipes or bookmark functionality.
- Recipe detail pages or React Router.
- API calls, TheMealDB integration or other remote recipe data.
- Context API or global state management.
- Meal planner, weekly calendar or shopping list.
- User accounts, authentication or backend services.
- Database, local storage or persistence.
- Forms for creating or editing recipes.
- Complex modals, drawers or multi-step interactions.
- Any Week 2, Week 3 or Week 4 feature, even if it would make the interface appear more complete.

Do not add disabled or decorative versions of these future features just to make the page look like a finished product. The page should honestly represent the work completed in Week 1.

---

## 4. Brand and visual direction

### Product identity

**Name:** RecipeBox  
**Positioning:** A warm, modern recipe collection with Ethiopian food at its heart.

The site should feel like a contemporary culinary editorial or food magazine: inviting, visual, well-composed and easy to read. It should not look like a generic admin dashboard, a plain tutorial page or an unmodified template.

### Cultural direction

Ethiopian cuisine should be the main focus of the initial recipe collection. Include a small number of international dishes to show variety, but do not let them overpower the Ethiopian identity.

Use respectful, accurate food names and descriptions. Do not use stereotypical decorations or treat Ethiopian culture as a visual gimmick. The food photography should be the main cultural expression.

Suggested initial recipes:

| Recipe | Origin | Category | Suggested `veg` |
|---|---|---|---|
| Doro Wat | Ethiopia | Ethiopian | `false` |
| Shiro Wat | Ethiopia | Ethiopian | `true` |
| Misir Wat | Ethiopia | Ethiopian | `true` |
| Beef Tibs | Ethiopia | Ethiopian | `false` |
| Gomen | Ethiopia | Ethiopian | `true` |
| Kitfo | Ethiopia | Ethiopian | `false` |
| Pasta | Italy | International | `true` |
| Chicken Biryani | India | International | `false` |

Use these as the suggested 8-recipe collection. The required `category` field can contain values such as `Ethiopian` and `International`. Do not add category filtering in Week 1.

Descriptions are not required by the brief. Do not add a complicated description system. If a short supporting line is useful for the visual design, keep it simple and static, or add a plain `description` field only if it is genuinely needed. The required fields must remain present and clear.

### Color palette

Use a restrained, warm palette inspired by Ethiopian ingredients and traditional food colors:

- **Warm ivory / cream:** primary page background.
- **Deep forest green:** main brand color and selected emphasis.
- **Terracotta / warm red:** small accent details.
- **Muted gold:** secondary accent.
- **Dark charcoal-brown:** primary text.
- **Soft warm gray:** secondary text and subtle borders.

Use color consistently. Avoid using every accent color at equal strength. Maintain strong text contrast and do not sacrifice readability for decoration.

Suggested starting values (the agent may tune them slightly for contrast and visual balance):

```css
:root {
  --color-background: #F7F3EA;
  --color-surface: #FFFCF6;
  --color-primary: #244B3B;
  --color-accent: #B85C3B;
  --color-gold: #C79A45;
  --color-text: #292820;
  --color-muted: #77746B;
  --color-border: #E7E0D4;
}
```

### Typography

Use a distinctive but readable pairing:

- A tasteful editorial display serif such as **Playfair Display** for major headings.
- A clean sans-serif such as **DM Sans** for body text, labels and utility text.

Use typography with restraint. Avoid excessive font sizes, letter spacing or decorative type. The recipe names and cooking information must remain easy to scan.

### Photography

Food photography is important to this design.

- Use appetizing, realistic photographs that match the actual recipe.
- Prefer consistent image aspect ratios and image treatment across all cards.
- Make sure the image is not stretched or distorted; use `object-fit: cover`.
- Use meaningful `alt` text for recipe images.
- Do not use unrelated stock photos or an image of one dish for another dish.
- Use stable image URLs that work in the browser. If a remote image fails, provide a sensible fallback treatment rather than breaking the card.
- Do not add an image API or runtime image search.

---

## 5. Page layout

Create one main page for the Week 1 recipe collection.

### Header

The header must contain:

- RecipeBox wordmark or app name.
- A short tagline, for example: **“A taste of home, and a little beyond.”**
- A simple visual treatment that establishes the brand.

Keep the header clean and responsive. Do not add search, account, favourites or other future-week controls.

For small screens, use a compact header. A simple hamburger toggle may be used only if it helps present a minimal navigation area. If included, it must remain limited to basic in-page links such as the recipe section and the footer/about area. It must not contain search, filters, favourites or any future-week functionality. If a hamburger would add unnecessary complexity, use a clean responsive header without one. The Week 1 requirements take priority.

### Introductory area

Below the header, include a short editorial introduction that communicates the identity of the recipe collection. It can include:

- A strong heading, such as **“Recipes worth gathering around.”**
- One concise supporting sentence that introduces Ethiopian recipes and a few international favourites.
- A small decorative accent, such as a simple line, label or subtle shape.

Do not turn this into a large marketing landing page. The recipe cards should remain the main focus.

### Recipe collection

Create a clearly labelled recipe section.

- Show all 6–8 recipes from the local data file.
- Use a responsive CSS Grid.
- Cards should have consistent structure and image proportions.
- Keep the spacing generous enough to make the layout feel considered, without wasting screen space.
- Every card must show the required data: image, name, category and cooking time.
- Every card must include the separate `IngredientList` component.
- If the optional `veg` field is used, show the appropriate badge without making it the dominant element.

### Footer

Use a small, quiet footer with a simple RecipeBox identity or short closing line. Do not add unrelated links or product features.

---

## 6. Adapted Plumilo-inspired motion and interaction brief

The supplied Plumilo prompt is a reference for the precision of its design instructions and the quality of its motion. Adapt its approach to this Week 1 recipe-card page. **Do not reproduce Plumilo's gelato interface, full-screen product chooser, canvas artwork or flavor-selection behavior.**

Use only lightweight motion that supports the recipe collection and does not turn the project into a different type of application.

### Motion direction

- Recipe cards may enter with a subtle fade and small upward movement when the page first appears.
- On hover, a recipe image may gently scale up inside its image container.
- A card may lift by a few pixels and gain a soft shadow on hover.
- Badges and small visual accents may use short opacity or color transitions.
- Keep motion smooth and restrained. It should feel polished, not like a promotional animation.
- Use CSS transitions and keyframes where possible. Do not add an animation library.
- Do not add a carousel, rotating product stage, animated canvas, parallax scene or complex timeline.

### Timing and accessibility

- Keep common hover transitions around 180–300ms.
- Avoid large movement, flashing, bouncing or constant animation.
- Respect `prefers-reduced-motion: reduce`. When reduced motion is enabled, remove nonessential movement and keep the content fully usable.
- Ensure hover effects also have sensible focus behavior for keyboard users.
- Do not make information available only on hover.

### Interactions

Week 1 requires a primarily presentational page. The only interactions should be ordinary, small interface behaviors such as:

- Responsive hamburger open/close, only if the minimal menu is used.
- Subtle hover and focus states.
- Normal links to sections within the page, if present.

Do not create recipe selection, filtering, search, saving or planning behavior.

---

## 7. Responsive behavior

The page must work on desktop, tablet and mobile.

Use CSS media queries and a responsive grid. Do not use fixed widths that cause horizontal scrolling.

Suggested layout behavior:

- **Large desktop:** 3 or 4 recipe cards per row, depending on available width.
- **Tablet:** 2 cards per row.
- **Mobile:** 1 card per row on narrow screens; 2 only when there is enough width to keep cards readable.
- Header and introductory content should stack or wrap naturally on smaller screens.
- Images should preserve their aspect ratio and remain visually prominent.
- Text should not overflow or become too small.
- Buttons or menu controls, if any, should have comfortable touch targets.
- No horizontal page scrolling at common viewport sizes.

Test at a wide desktop size, a tablet-like size and a narrow phone size. Do not rely on one screenshot or one viewport.

---

## 8. React components and data responsibilities

Keep the component structure easy for a reviewer to understand. Use simple, direct props.

Suggested structure:

```text
src/
├── components/
│   ├── Header.jsx
│   ├── RecipeCard.jsx
│   └── IngredientList.jsx
├── data/
│   └── recipes.js
├── App.jsx
├── main.jsx
└── index.css
```

A small additional stylesheet per component is acceptable if it makes the project clearer, but do not create unnecessary folders or files.

### `recipes.js`

Export a local array containing 6–8 recipe objects.

Example shape:

```js
const recipes = [
  {
    id: 1,
    name: "Shiro Wat",
    category: "Ethiopian",
    time: 45,
    image: "RELIABLE_IMAGE_URL",
    ingredients: ["Shiro flour", "Onion", "Garlic", "Berbere", "Oil"],
    veg: true
  }
];

export default recipes;
```

Replace the example image placeholder with a real, working image URL. Use accurate ingredients and reasonable cooking times. Do not claim that a recipe is vegetarian if its ingredients include meat or meat-based stock.

### `Header.jsx`

- Receives no props unless there is a clear reason.
- Displays the RecipeBox identity and tagline.
- Remains simple and responsive.
- Does not implement future-week features.

### `RecipeCard.jsx`

- Receives recipe values through props.
- Displays the recipe image, name, category and time.
- Renders `IngredientList` and passes the `ingredients` array to it.
- Displays the optional Veg / Non-veg badge if the `veg` field is used.
- Does not own or duplicate the recipe dataset.
- Does not contain search, filter, favourite or planning logic.

Use readable prop names. Destructuring props is encouraged when it makes the component easier to read.

### `IngredientList.jsx`

- Receives an `ingredients` array through props.
- Renders a semantic `<ul>` with `<li>` elements.
- Uses `.map()` to render the ingredient strings.
- Gives each ingredient a stable key. Since the data is a simple list of ingredient strings, use the ingredient string as the key when it is unique within that recipe. If duplicates are possible, use a stable unique ingredient identifier instead.
- Handles an empty array gracefully with a short message or an empty list. Do not crash.

### `App.jsx`

- Imports the local recipes array.
- Renders `Header`.
- Renders the introductory and recipe collection sections.
- Uses `.map()` to render `RecipeCard` for every recipe.
- Passes the correct recipe values through props.
- Uses `recipe.id` as the React key.
- Keeps the top-level component straightforward. Do not add unnecessary state or effects.

---

## 9. Human-readable code standards — highest priority

This section is mandatory and takes priority over decorative polish.

Write code that a beginner-to-intermediate React developer can read, explain and maintain.

### Required coding style

- Use clear component names: `Header`, `RecipeCard`, `IngredientList`.
- Use descriptive variable names such as `recipes`, `recipe`, `ingredients` and `cookingTime`.
- Keep each component focused on one responsibility.
- Prefer straightforward JSX over clever or compressed expressions.
- Use normal JavaScript and React patterns taught in beginner React lessons.
- Use props to pass data rather than importing the recipe array directly inside `RecipeCard`.
- Keep the recipe data separate from the presentation components.
- Use `.map()` visibly and clearly for the recipe cards and ingredient list.
- Use stable keys.
- Keep CSS organized and use a small set of reusable custom properties.
- Add comments only when they clarify a decision or a less-obvious part of the code.
- Use consistent formatting and indentation.
- Avoid one-letter variable names except for conventional short callback variables when genuinely clear.

### Avoid

- Over-engineered abstractions or design patterns.
- Unnecessary custom hooks.
- Unnecessary state, effects, reducers or context.
- A large number of tiny components with no meaningful responsibility.
- Giant components containing the entire page.
- Dense one-line JSX or unreadable nested ternaries.
- Unnecessary dependencies.
- Artificially complicated animations.
- Excessive comments that merely repeat the code.
- Unused variables, imports, files or packages.
- Placeholder functionality that looks interactive but does nothing.

The code should be simple enough that the project owner can explain how data moves from `recipes.js` into `App`, then into `RecipeCard`, and finally into `IngredientList`.

---

## 10. Technology and implementation constraints

Use the technologies specified by the internship:

- React
- JSX
- JavaScript
- Vite
- CSS

Use the Vite React template. Use standard React function components.

Do not replace React with vanilla JavaScript. Do not build the project as a single HTML file. Do not use a different framework.

Do not introduce TypeScript unless the internship explicitly asks for it. Do not add Tailwind, Bootstrap, Material UI, a component library or an animation package unless there is a compelling requirement. The preferred implementation is ordinary CSS.

Use the package manager and commands already appropriate for the project environment. Do not overwrite an existing working project without first inspecting it.

---

## 11. Suggested setup and run commands

If creating the project from scratch, use:

```bash
npm create vite@latest recipebox -- --template react
cd recipebox
npm install
npm run dev
```

If the project already exists, inspect it first and preserve its working setup. Do not create a nested second project accidentally.

The app should run with:

```bash
npm run dev
```

The production build should be checked with:

```bash
npm run build
```

Do not claim the application works unless these checks have actually been run.

---

## 12. Review and quality assurance

Before declaring the project complete, the agent must run and inspect the application.

### Required checks

1. Install dependencies successfully.
2. Start the Vite development server.
3. Open the running application in a browser.
4. Inspect the desktop layout.
5. Inspect the tablet layout.
6. Inspect a narrow mobile layout.
7. Confirm all recipe images load or have a graceful fallback.
8. Confirm all recipe cards render from the local data array.
9. Confirm `IngredientList` is a separate component used inside every `RecipeCard`.
10. Confirm adding another valid recipe object to `recipes.js` automatically adds another card without editing `App.jsx`.
11. Confirm there are no horizontal overflow problems.
12. Confirm the browser console has no errors or React key warnings.
13. Check the terminal for build or runtime errors.
14. Run `npm run build` and fix any build errors.
15. Check reduced-motion behavior if practical.

If browser access is unavailable in the agent environment, state that clearly. Do not pretend to have visually inspected the page or checked the browser console.

### Week 1 completion checklist

- [ ] React project created with Vite.
- [ ] Default Vite demo content removed.
- [ ] Local `src/data/recipes.js` file created.
- [ ] 6–8 recipe objects included.
- [ ] Every recipe has `id`, `name`, `category`, `time`, `image` and `ingredients`.
- [ ] Header displays app name and tagline.
- [ ] `RecipeCard` receives recipe data through props.
- [ ] `IngredientList` is a separate component and receives the ingredients array through props.
- [ ] Recipes are rendered with `.map()`.
- [ ] Recipe cards use `recipe.id` as their key.
- [ ] Ingredient items have appropriate keys.
- [ ] Cards use responsive CSS Grid.
- [ ] Optional Veg / Non-veg badge is implemented if included.
- [ ] Responsive layout checked on desktop, tablet and mobile.
- [ ] Motion is restrained and reduced-motion preferences are respected.
- [ ] No Week 2, Week 3 or Week 4 functionality has been added.
- [ ] Browser console checked with no errors or key warnings.
- [ ] `npm run build` succeeds.
- [ ] README explains setup, run commands and the component/props structure.

---

## 13. README and handover

Create a concise `README.md` that helps an internship reviewer understand and run the project.

Include:

- Project name and short description.
- Technologies used.
- Installation instructions.
- Development command.
- Build command.
- Short component structure overview.
- Explanation of how recipe data is passed through props.
- Explanation of how `.map()` renders the recipe cards.
- A screenshot of the finished application, if the environment supports creating one.

Keep the README factual. Do not claim features that are not implemented.

At handover, provide a short summary of:

- What was built.
- Which Week 1 requirements were completed.
- The main files created or changed.
- Commands used to verify the project.
- Any remaining issue or limitation.

Do not claim that the project is submitted to SkillMe or pushed to GitHub unless that action has actually been completed.

---

## 14. Final instruction

Build **only the Week 1 version** of RecipeBox.

The result should demonstrate the fundamentals clearly: a Vite React project, JSX components, props, an array of local recipe data, `.map()`, stable keys, a reusable `IngredientList`, and a responsive CSS Grid.

Make it visually memorable through thoughtful typography, Ethiopian food photography, a coherent warm color palette, careful spacing and restrained motion. Do not add later-week features to make it appear more complete.

**Do not try to impress reviewers by adding more features. Impress them by completing every Week 1 requirement cleanly, with excellent visual design and understandable code.**
