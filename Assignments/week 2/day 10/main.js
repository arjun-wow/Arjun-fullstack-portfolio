import { fetchRecipes } from './api.js';

const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const resultsContainer = document.getElementById('resultsContainer');
const loading = document.getElementById('loading');
const errorMsg = document.getElementById('errorMsg');

function showError(message) {
    errorMsg.textContent = message;
    errorMsg.classList.remove('hidden');
}

function hideError() {
    errorMsg.classList.add('hidden');
}

function displayRecipes(meals) {
    resultsContainer.innerHTML = meals.map(meal => `
        <div class="recipe-card bg-white rounded-lg overflow-hidden shadow-md transition duration-300 hover:shadow-xl">
            <img src="${meal.strMealThumb}" alt="${meal.strMeal}" class="w-full h-48 object-cover">
            <div class="p-4">
                <h3 class="text-xl font-bold text-gray-800 mb-2">${meal.strMeal}</h3>
                <p class="text-gray-600 mb-4">${meal.strArea} • ${meal.strCategory}</p>
                <div class="flex justify-between items-center">
                    <a href="https://www.google.com/search?q=${meal.strMeal} recipe" target="_blank" class="text-orange-500 hover:text-orange-600 font-medium flex items-center">
                        View Recipe <i data-feather="arrow-right" class="w-4 h-4 ml-1"></i>
                    </a>
                </div>
            </div>
        </div>
    `).join('');
}

function showNoResults(searchTerm) {
    resultsContainer.innerHTML = `
        <div class="col-span-full text-center py-12 text-gray-500">
            <i data-feather="frown" class="w-12 h-12 mx-auto mb-4"></i>
            <p>No recipes found for "${searchTerm}"</p>
            <p class="text-sm mt-2">Try a different search term</p>
        </div>
    `;
}

async function handleSearch() {
    const searchTerm = searchInput.value.trim();
    if (!searchTerm) {
        showError('Please enter a search term');
        return;
    }

    resultsContainer.innerHTML = '';
    hideError();
    loading.classList.remove('hidden');

    try {
        const meals = await fetchRecipes(searchTerm);
        if (meals) {
            displayRecipes(meals);
        } else {
            showNoResults(searchTerm);
        }
    } catch (err) {
        showError(err.message);
    } finally {
        loading.classList.add('hidden');
        feather.replace();
    }
}

searchBtn.addEventListener('click', handleSearch);
searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        handleSearch();
    }
});

feather.replace();