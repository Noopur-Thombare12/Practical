import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
  Button,
  Pressable,
} from 'react-native';
import React, { useEffect, useLayoutEffect, useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { useAppDispatch, useAppSelector } from '../redux/hook';
import { fetchRecipe, toggle } from '../redux/RecipeSlice';
import Ionicons from '@react-native-vector-icons/ionicons';
import Screen from '../components/Screen';
import AppButton from '../components/AppButton';
import AppInput from '../components/AppInput';
import LottieView from 'lottie-react-native';

const RecipeList = () => {
  const dispatch = useAppDispatch();
  const navigation = useNavigation<any>();
  const { recipe, loader, error } = useAppSelector(state => state.recipe);
  const [search, setSearch] = useState('');
  const [tag, setTag] = useState('All');
  const filteredRecipes = recipe.filter(item => {
    const matchesSearch = item.name
      .toLowerCase()
      .includes(search.toLowerCase());
    const matchesTag = tag === 'All' || item.tags.includes(tag);
    return matchesSearch && matchesTag;
  });
  useEffect(() => {
    dispatch(fetchRecipe());
  }, [dispatch]);

  if (loader) {
    return (
      <LottieView
        source={require('../assets/Loader.json')}
        autoPlay
        loop
        style={styles.loader}
      />
    );
  }

  if (error) {
    return <Text>{error}</Text>;
  }
  console.log(recipe);
  return (
    <Screen>
      <Text style={styles.text}>Recipes</Text>
      <FlatList
        data={filteredRecipes}
        keyExtractor={item => item.id.toString()}
        ListHeaderComponent={
          <>
            <AppInput
              value={search}
              placeholder="Search recipes"
              onChangeText={setSearch}
            />
            <View style={styles.row}>
              {['All', 'Pizza', 'Pasta', 'Vegetarian'].map(t => (
                <AppButton
                  key={t}
                  title={t}
                  outline={t !== tag}
                  onPress={() => setTag(t)}
                />
              ))}
            </View>
          </>
        }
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
                  {item.isLiked ? (
                    <Ionicons name="heart" size={24} color="#b53d1b" />
                  ) : (
                    <Ionicons name="heart-outline" size={24} />
                  )}
                </Pressable>
              </View>
              <Text style={styles.innerText}>
                {item.cuisine} - {item.difficulty}
              </Text>
              <Text>
                <Ionicons name="star" color="#b53d1b" size={15} /> {item.rating}{' '}
                <Ionicons name="time-outline" size={15} />{' '}
                {item.prepTimeMinutes + item.cookTimeMinutes} min
              </Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </Screen>
  );
};

export default RecipeList;

const styles = StyleSheet.create({
  text: {
    fontSize: 30,
    fontWeight: 'bold',
    padding: 10,
  },
  outer: {
    width: '88%',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  inner: {
    marginLeft: 10,
  },
  innerText: {
    paddingBottom: 25,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    padding: 10,
    marginBottom: 15,
    borderRadius: 8,
  },
  image: {
    width: 85,
    height: 85,
    borderRadius: 8,
  },
  name: {
    fontWeight: '700',
    flex: 1,
    fontSize: 18,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  loader: {
    width: 100,
    height: 100,
  },
});
