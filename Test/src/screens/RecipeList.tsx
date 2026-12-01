import { View, Text, FlatList, Image, TouchableOpacity, ActivityIndicator, StyleSheet } from 'react-native'
import React, { useEffect } from 'react'
import { useNavigation } from '@react-navigation/native'
import { useAppDispatch, useAppSelector } from '../redux/hook'
import { fetchRecipe } from '../redux/RecipeSlice'

const RecipeList = () => {
  const dispatch = useAppDispatch()
  const navigation = useNavigation<any>()
  const { recipe, loader, error } = useAppSelector(state => state.recipe)

  useEffect(() => {
    dispatch(fetchRecipe())
  }, [dispatch])

  if (loader) {
    return <ActivityIndicator size="large" style={styles.loader} />
  }

  if (error) {
    return <Text style={styles.error}>{error}</Text>
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={recipe}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => navigation.navigate('recipeDetail', { recipeId: item.id })}
          >
            <Image source={{ uri: item.image }} style={styles.image} />
            <Text style={styles.name}>{item.name}</Text>
          </TouchableOpacity>
        )} 
      />
    </View>
  )
}

export default RecipeList

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
  },
  loader: {
    flex: 1,
  },
  error: {
    color: 'red',
    textAlign: 'center',
    marginTop: 20,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    padding: 10,
    marginBottom: 10,
    borderRadius: 8,
  },
  image: {
    width: 70,
    height: 70,
    borderRadius: 8,
  },
  name: {
    flex: 1,
    fontSize: 16,
    marginLeft: 10,
  },
})