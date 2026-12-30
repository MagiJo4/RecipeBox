function IngredientList({ ingredients = [] }) {
  if (ingredients.length === 0) {
    return <p className="ingredient-empty">No ingredients listed yet.</p>
  }

  return (
    <ul className="ingredient-list">
      {ingredients.map((ingredient) => (
        <li key={ingredient}>{ingredient}</li>
      ))}
    </ul>
  )
}

export default IngredientList
