import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { Place, PlaceState } from '../../types/place';
import { api } from '../../services/api';

const initialState: PlaceState = {
  searchHistory: [],
  currentPlace: null,
  favorites: [],
  loading: false,
  error: null,
};

export const fetchFavorites = createAsyncThunk(
  'place/fetchFavorites',
  async (_, { rejectWithValue }) => {
    try {
      const favorites = await api.getFavorites();
      return favorites;
    } catch (error) {
      return rejectWithValue((error as Error).message);
    }
  }
);

export const toggleFavorite = createAsyncThunk(
  'place/toggleFavorite',
  async (place: Place, { getState, rejectWithValue }) => {
    try {
      const state = getState() as { place: PlaceState };
      const isFavorite = state.place.favorites.some(f => f.id === place.id);

      if (isFavorite) {
        await api.removeFavorite(place);
        return { place, action: 'remove' as const };
      } else {
        const savedPlace = await api.saveFavorite(place);
        return { place: savedPlace, action: 'add' as const };
      }
    } catch (error) {
      return rejectWithValue((error as Error).message);
    }
  }
);

const placeSlice = createSlice({
  name: 'place',
  initialState,
  reducers: {
    setCurrentPlace: (state, action: PayloadAction<Place>) => {
      state.currentPlace = action.payload;

      const existingIndex = state.searchHistory.findIndex(
        p => p.id === action.payload.id
      );

      if (existingIndex === -1) {
        state.searchHistory.unshift(action.payload);

        if (state.searchHistory.length > 10) {
          state.searchHistory = state.searchHistory.slice(0, 10);
        }
      } else {
        state.searchHistory[existingIndex] = action.payload;
      }
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchFavorites.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchFavorites.fulfilled, (state, action) => {
        state.loading = false;
        state.favorites = action.payload;
      })
      .addCase(fetchFavorites.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(toggleFavorite.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(toggleFavorite.fulfilled, (state, action) => {
        state.loading = false;

        if (action.payload.action === 'add') {
          state.favorites.push(action.payload.place);

          if (state.currentPlace?.id === action.payload.place.id) {
            state.currentPlace = { ...state.currentPlace, isFavorite: true };
          }
        } else {
          state.favorites = state.favorites.filter(
            f => f.id !== action.payload.place.id
          );

          if (state.currentPlace?.id === action.payload.place.id) {
            state.currentPlace = { ...state.currentPlace, isFavorite: false };
          }
        }
      })
      .addCase(toggleFavorite.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const { setCurrentPlace, clearError } = placeSlice.actions;
export default placeSlice.reducer;