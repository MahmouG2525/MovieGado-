import { createSlice } from "@reduxjs/toolkit";
import { loadFavorites, saveFavorites } from "../utils/localStorage";

const favoritesSlice = createSlice({
  name: "favorites",
  initialState: {
    items: loadFavorites(), // Load from localStorage on init
  },
  reducers: {
    addToFavorites: (state, action) => {
      const exists = state.items.find((item) => item.id === action.payload.id);
      if (!exists) {
        state.items.push(action.payload);
        saveFavorites(state.items); // Save to localStorage
      }
    },
    removeFromFavorites: (state, action) => {
      state.items = state.items.filter((item) => item.id !== action.payload.id);
      saveFavorites(state.items); // Save to localStorage
    },
  },
});

export const { addToFavorites, removeFromFavorites } = favoritesSlice.actions;
export default favoritesSlice.reducer;
