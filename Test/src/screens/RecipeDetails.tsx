import { View, Text, ScrollView, StyleSheet, Image, ActivityIndicator, FlatList } from 'react-native'
import React, { useEffect } from 'react'
import { useAppDispatch, useAppSelector } from '../redux/hook'
import { DetailRecipe } from '../redux/RecipeSlice'
import { useRoute } from '@react-navigation/native'
import { StackScreenProps } from '@react-navigation/stack'
import { StackParamList } from '../navigation/StackNavigation'
import Ionicons from '@react-native-vector-icons/ionicons'

type Props = StackScreenProps<StackParamList, 'recipeDetail'>

const RecipeDetails = ({route}:Props ) => {
  const dispatch = useAppDispatch()
  const { recipeId } = route.params 
  const { recipe } = useAppSelector(state => state.recipe)
  
  const selectedRecipe = recipe.find(item => item.id === recipeId)
console.log(selectedRecipe)
  useEffect(() => {
    dispatch(DetailRecipe(recipeId))
  }, [dispatch, recipeId])

  return (
    <ScrollView style={styles.container}>
        <Image source={{ uri: selectedRecipe?.image }} resizeMode='contain' style={styles.image}/>
        <Text style={styles.heading}>{selectedRecipe?.name}</Text>
        <Text>Rating {selectedRecipe?.rating}</Text>
        <Text style={styles.heading}>Ingredients</Text>
        <FlatList data={selectedRecipe?.ingredients}
        renderItem={({item}) => (
            <View>
                <Text style={styles.text}>
                    <Ionicons name="star"/>    {item}</Text>
            </View>
        )}/> 
        <Text style={styles.heading}>Instructions</Text>
        <FlatList data={selectedRecipe?.instructions}
        renderItem={({item}) => (
            <View>
                <Text style={styles.text}>
                    <Ionicons name="star"/>    {item}</Text>
            </View>
        )}/> 
    </ScrollView>
  )
}

export default RecipeDetails

const styles = StyleSheet.create({
    container: {flex:1, padding:10},
    heading: {margin:10 ,fontSize:30,fontWeight:'bold'},
    image: {width:'100%', height:200},
    text: {marginLeft:10, padding:10}
})