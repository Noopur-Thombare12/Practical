import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@react-native-vector-icons/ionicons/static';
import RecipeList from '../screens/RecipeList';
import FavouriteScreen from '../screens/FavouriteScreen';
import ProfileScreen from '../screens/ProfileScreen';

export type TabParamList = {
  recipe: undefined;
  favourite: undefined;
  profile: undefined;
};

type TabIconProps = { focused: boolean; color: string; size: number };

const RecipeIcon = ({ focused, color, size }: TabIconProps) => (
  <Ionicons
    name={focused ? 'restaurant' : 'restaurant-outline'}
    size={size}
    color={color}
  />
);

const FavouriteIcon = ({ focused, color, size }: TabIconProps) => (
  <Ionicons
    name={focused ? 'heart' : 'heart-outline'}
    size={size}
    color={color}
  />
);

const ProfileIcon = ({ focused, color, size }: TabIconProps) => (
  <Ionicons
    name={focused ? 'person' : 'person-outline'}
    size={size}
    color={color}
  />
);

const Tab = createBottomTabNavigator<TabParamList>();

const TabNavigation = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: '#b53d1b',
        tabBarInactiveTintColor: '#6f625b',
      }}
    >
      <Tab.Screen
        name="recipe"
        component={RecipeList}
        options={{
          title: 'Recipes',
          tabBarIcon: RecipeIcon,
          headerShown: false,
        }}
      />
      <Tab.Screen
        name="favourite"
        component={FavouriteScreen}
        options={{
          title: 'Favourites',
          tabBarIcon: FavouriteIcon,
          headerShown: false,
        }}
      />
      <Tab.Screen
        name="profile"
        component={ProfileScreen}
        options={{
          title: 'Profile',
          tabBarIcon: ProfileIcon,
          headerShown: false,
        }}
      />
    </Tab.Navigator>
  );
};

export default TabNavigation;
