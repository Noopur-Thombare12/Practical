import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import FavouriteScreen from '../screens/FavouriteScreen';
import RecipeDetails from '../screens/RecipeDetails';
import { RecipeStackParamList } from './RecipeStack';

const Stack = createStackNavigator<RecipeStackParamList>();

const FavouriteStack = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="recipeList" component={FavouriteScreen} />
      <Stack.Screen name="recipeDetail" component={RecipeDetails} />
    </Stack.Navigator>
  );
};

export default FavouriteStack;
