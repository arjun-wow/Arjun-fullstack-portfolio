const API_BASE_URL = 'https://www.themealdb.com/api/json/v1/1/search.php?s=';

export async function fetchRecipes(searchTerm) {
    try {
        const response = await fetch(`${API_BASE_URL}${encodeURIComponent(searchTerm)}`);
        if (!response.ok) {
            throw new Error('Network response was not ok.');
        }
        const data = await response.json();
        return data.meals;
    } catch (err) {
        console.error('Error fetching recipes:', err);
        throw new Error('Failed to fetch recipes. Please try again later.');
    }
}