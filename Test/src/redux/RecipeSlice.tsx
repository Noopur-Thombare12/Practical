import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { Recipies } from './types';
import { api } from '../api/api';

import api_url from '../constant/api_url';

type RecipeState = {
  loader: boolean;
  recipe: Recipies[];
  error: string | null;
};

const initialState: RecipeState = {
  loader: true,
  recipe: [],
  error: null,
};

export const fetchRecipe = createAsyncThunk<
  Recipies[],
  void,
  { rejectValue: string }
>('recipes/fetchRecipes', async (_, { rejectWithValue }) => {
  try {
    const response = await api.get(api_url.GET_RECIPES);
    return response.data.recipes;
  } catch {
    return rejectWithValue('Could not load recipes');
  }
});

export const DetailRecipe = createAsyncThunk<
  Recipies,
  number,
  { rejectValue: string }
>('recipes/fetchRecipeDetail', async (id, { rejectWithValue }) => {
  try {
    const response = await api.get(api_url.GETRECIPEDETAIL(id));
    console.log('RESPONSE :', response);
    return response.data;
  } catch {
    return rejectWithValue('Could not load recipe');
  }
});

const RecipeSlice = createSlice({
  name: 'recipe',
  initialState,
  reducers: {
    toggle: (state, action: PayloadAction<number>) => {
      const found = state.recipe.find(item => item.id === action.payload);
      if (found) {
        found.isLiked = !found.isLiked;
      }
    },
  },
  extraReducers: builder => {
    builder
      .addCase(fetchRecipe.pending, state => {
        state.loader = true;
        state.error = null;
      })
      .addCase(fetchRecipe.fulfilled, (state, action) => {
        state.loader = false;
        state.recipe = action.payload.map(item => ({
          ...item,
          isLiked:
            state.recipe.find(old => old.id === item.id)?.isLiked ?? false,
        }));
      })
      .addCase(fetchRecipe.rejected, (state, action) => {
        state.loader = false;
        state.error = action.payload ?? 'Could not load recipes';
      });

    builder
      .addCase(DetailRecipe.pending, state => {
        state.loader = true;
        state.error = null;
      })
      .addCase(DetailRecipe.fulfilled, (state, action) => {
        state.loader = false;
        const index = state.recipe.findIndex(
          item => item.id === action.payload.id,
        );
        if (index !== -1) {
          state.recipe[index] = {
            ...action.payload,
            isLiked: state.recipe[index].isLiked ?? false,
          };
        }
      })
      .addCase(DetailRecipe.rejected, (state, action) => {
        state.loader = false;
        state.error = action.payload ?? 'Could not load recipe';
      });
  },
});

export const { toggle } = RecipeSlice.actions;
export default RecipeSlice.reducer;
