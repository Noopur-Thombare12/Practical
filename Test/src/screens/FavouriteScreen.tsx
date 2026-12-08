import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Image,
  Pressable,
  StyleSheet,
} from 'react-native';
import React from 'react';
import { useNavigation } from '@react-navigation/native';
import { useAppDispatch, useAppSelector } from '../redux/hook';
import { toggle } from '../redux/RecipeSlice';
import Ionicons from '@react-native-vector-icons/ionicons';
import Screen from '../components/Screen';

const FavouriteScreen = () => {
  const dispatch = useAppDispatch();
  const navigation = useNavigation<any>();
  const { recipe } = useAppSelector(state => state.recipe);
  const favouriteRecipes = recipe.filter(item => item.isLiked);

  return (
    <Screen>
      <View style={styles.row}>
        <Text style={styles.heading}>Favourites</Text>
        <Text>{favouriteRecipes.length} saved</Text>
      </View>
      <View>
        {favouriteRecipes.length === 0 ? (
          <Text style={styles.empty}>No favourite recipe found</Text>
        ) : (
          <FlatList
            data={favouriteRecipes}
            keyExtractor={item => item.id.toString()}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={styles.card}
                onPress={() =>
                  navigation.navigate('recipeDetail', { recipeId: item.id })
                }
              >
                <Image source={{ uri: item.image }} style={styles.image} />
                <View style={styles.inner}>
                  <View style={styles.outer}>
                    <Text style={styles.name}>{item.name}</Text>
                    <Pressable onPress={() => dispatch(toggle(item.id))}>
                      <Ionicons name="heart" size={24} color="#b53d1b" />
                    </Pressable>
                  </View>
                  <Text style={styles.innerText}>
                    {item.cuisine} - {item.difficulty}
                  </Text>
                  <Text>
                    <Ionicons name="star" color="#b53d1b" size={15} />{' '}
                    {item.rating} <Ionicons name="time-outline" size={15} />{' '}
                    {item.prepTimeMinutes + item.cookTimeMinutes} min
                  </Text>
                </View>
              </TouchableOpacity>
            )}
          />
        )}
      </View>
    </Screen>
  );
};

export default FavouriteScreen;

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 10,
  },
  heading: { fontSize: 30, fontWeight: 'bold' },
  empty: { textAlign: 'center', marginTop: 40, fontSize: 16 },
  outer: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  inner: { marginLeft: 10, flex: 1 },
  innerText: { paddingBottom: 25 },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    padding: 10,
    marginBottom: 15,
    borderRadius: 8,
  },
  image: { width: 85, height: 85, borderRadius: 8 },
  name: { fontWeight: '700', flex: 1, fontSize: 18 },
});
