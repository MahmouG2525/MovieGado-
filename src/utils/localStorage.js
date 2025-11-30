// localStorage utility functions for favorites persistence

const FAVORITES_KEY = 'movieGado_favorites';

/**
 * Load favorites from localStorage
 * @returns {Array} Array of favorite movies or empty array
 */
export const loadFavorites = () => {
  try {
    const serialized = localStorage.getItem(FAVORITES_KEY);
    if (serialized === null) {
      return [];
    }
    return JSON.parse(serialized);
  } catch (error) {
    console.error('Error loading favorites from localStorage:', error);
    return [];
  }
};

/**
 * Save favorites to localStorage
 * @param {Array} favorites - Array of favorite movies
 */
export const saveFavorites = (favorites) => {
  try {
    const serialized = JSON.stringify(favorites);
    localStorage.setItem(FAVORITES_KEY, serialized);
  } catch (error) {
    console.error('Error saving favorites to localStorage:', error);
    // Handle quota exceeded error
    if (error.name === 'QuotaExceededError') {
      console.warn('localStorage quota exceeded. Favorites not saved.');
    }
  }
};

/**
 * Clear all favorites from localStorage
 */
export const clearFavorites = () => {
  try {
    localStorage.removeItem(FAVORITES_KEY);
  } catch (error) {
    console.error('Error clearing favorites from localStorage:', error);
  }
};
