import { configureStore } from "@reduxjs/toolkit";
import AuthReducer from './AuthSlice'
import RecipeReducer from './RecipeSlice'
export const store = configureStore({
    reducer: {
        auth: AuthReducer,
        recipe: RecipeReducer,
    }
})

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;