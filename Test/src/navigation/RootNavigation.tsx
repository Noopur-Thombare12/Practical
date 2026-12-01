import { View, Text } from 'react-native'
import React from 'react'
import { NavigationContainer, TabActions } from '@react-navigation/native'
import TabNavigation from './TabNavigation'
import StackNavigation from './StackNavigation'

const RootNavigation = () => {
  return (
    <NavigationContainer>
        <StackNavigation />
    </NavigationContainer>
        
  )
}

export default RootNavigation