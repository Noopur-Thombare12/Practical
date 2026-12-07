import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Pressable,
  Image,
} from 'react-native';
import React, { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../redux/hook';
import { DetailRecipe, toggle } from '../redux/RecipeSlice';
import { StackScreenProps } from '@react-navigation/stack';
import { StackParamList } from '../navigation/StackNavigation';
import Ionicons from '@react-native-vector-icons/ionicons';
import AppChip from '../components/AppChip';
import Screen from '../components/Screen';

type Props = StackScreenProps<StackParamList, 'recipeDetail'>;

const RecipeDetails = ({ route, navigation }: Props) => {
  const dispatch = useAppDispatch();
  const { recipeId } = route.params;
  const { recipe } = useAppSelector(state => state.recipe);
  const selectedRecipe = recipe.find(item => item.id === recipeId);
  const liked = selectedRecipe?.isLiked ?? false;

  useEffect(() => {
    dispatch(DetailRecipe(recipeId));
  }, [dispatch, recipeId]);

  return (
    <Screen>
      <View style={styles.screen}>
        <View style={styles.header}>
          <Pressable onPress={() => navigation.goBack()}>
            <Ionicons name="chevron-back" size={24} />
          </Pressable>

          <Text style={styles.headerTitle} numberOfLines={1}>
            {selectedRecipe?.name}
          </Text>

          <Pressable onPress={() => dispatch(toggle(recipeId))}>
            <Ionicons
              name={liked ? 'heart' : 'heart-outline'}
              size={24}
              color="#b53d1b"
            />
          </Pressable>
        </View>

        <FlatList
          style={styles.container}
          data={selectedRecipe?.ingredients}
          keyExtractor={(_, index) => index.toString()}
          ListHeaderComponent={
            <>
              <Image
                source={{ uri: selectedRecipe?.image }}
                style={styles.image}
              />
              <Text style={styles.heading}>{selectedRecipe?.name}</Text>
              <Text style={styles.rating}>
                <Ionicons name="star" color="#b53d1b" size={12} />{' '}
                {selectedRecipe?.rating} {selectedRecipe?.cuisine} -{' '}
                {selectedRecipe?.mealType}
              </Text>
              <View style={styles.row}>
                <AppChip
                  title={`${selectedRecipe?.prepTimeMinutes} min`}
                  subtitle="Prep"
                />
                <AppChip
                  title={`${selectedRecipe?.cookTimeMinutes} min`}
                  subtitle="Cook"
                />
                <AppChip
                  title={`${selectedRecipe?.servings} `}
                  subtitle="Services"
                />
                <AppChip
                  title={`${selectedRecipe?.difficulty} `}
                  subtitle="Level"
                />
              </View>
              <Text style={styles.heading}>Ingredients</Text>
            </>
          }
          renderItem={({ item }) => (
            <Text style={styles.text}>
              <Ionicons name="ellipse" color="#b53d1b" size={10} /> {item}
            </Text>
          )}
          ListFooterComponent={
            <FlatList
              data={selectedRecipe?.instructions}
              keyExtractor={(_, index) => index.toString()}
              ListHeaderComponent={
                <Text style={styles.heading}>Instructions</Text>
              }
              renderItem={({ item }) => (
                <Text style={styles.text}>
                  <Ionicons name="ellipse" color="#b53d1b" size={18} /> {item}
                </Text>
              )}
            />
          }
        />
      </View>
    </Screen>
  );
};

export default RecipeDetails;

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#fff' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  image: { height: 250, width: '100%', borderRadius: 15 },
  headerTitle: { flex: 1, marginLeft: 12, fontSize: 16, fontWeight: '600' },
  container: { flex: 1, padding: 10 },
  heading: { margin: 10, fontSize: 26, fontWeight: 'bold' },
  text: { marginLeft: 10, padding: 5 },
  rating: { marginBottom: 10 },
  row: { flexDirection: 'row', justifyContent: 'space-around' },
});
