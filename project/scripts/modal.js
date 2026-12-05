// scripts/modal.js
const modal = document.getElementById('recipe-modal');
const modalContent = document.getElementById('modal-content');
const closeButton = document.getElementById('modal-close');

export function openRecipeModal(recipe) {
  modalContent.innerHTML = `
    <img src="${recipe.image}" alt="${recipe.name}" width="480" height="360">
    <p class="featured-tag">${recipe.category} · ${recipe.origin}</p>
    <h2 id="modal-title">${recipe.name}</h2>
    ${recipe.prepTime ? `<p><strong>${recipe.prepTime} min</strong> · <strong>${recipe.servings} servings</strong></p>` : ''}

    <h3>Ingredients</h3>
    <ul>
      ${recipe.ingredients.map(item => `<li>${item}</li>`).join('')}
    </ul>

    <h3>Instructions</h3>
    <ol>
      ${recipe.instructions.map(step => `<li>${step}</li>`).join('')}
    </ol>
  `;

  modal.showModal();
  modalContent.scrollTop = 0;
}

closeButton.addEventListener('click', () => modal.close());

// Close when clicking the backdrop
modal.addEventListener('click', (event) => {
  if (event.target === modal) modal.close();
});