import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import RecipeList from '../screens/RecipeList';
import RecipeDetails from '../screens/RecipeDetails';

export type RecipeStackParamList = {
  recipeList: undefined;
  recipeDetail: { recipeId: number };
};

const Stack = createStackNavigator<RecipeStackParamList>();

const RecipeStack = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="recipeList" component={RecipeList} />
      <Stack.Screen name="recipeDetail" component={RecipeDetails} />
    </Stack.Navigator>
  );
};

export default RecipeStack;
