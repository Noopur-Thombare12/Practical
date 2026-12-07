import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import LoginScreen from '../screens/LoginScreen';
import RecipeDetails from '../screens/RecipeDetails';
import TabNavigation from './TabNavigation';
import { useAppSelector } from '../redux/hook';

export type StackParamList = {
  login: undefined;
  tabs: undefined;
  recipeDetail: { recipeId: number };
};

const Stack = createStackNavigator<StackParamList>();

const StackNavigation = () => {
  const isAuthenticated = useAppSelector(state => state.auth.isAuthenticated);

  return (
    <Stack.Navigator>
      {isAuthenticated ? (
        <>
          <Stack.Screen
            name="tabs"
            component={TabNavigation}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="recipeDetail"
            component={RecipeDetails}
            options={{ headerShown: false }}
          />
        </>
      ) : (
        <Stack.Screen
          name="login"
          component={LoginScreen}
          options={{ headerShown: false }}
        />
      )}
    </Stack.Navigator>
  );
};

export default StackNavigation;
