export type Recipies = {
    id: number,
    name: string;
    ingredients: string[];
    instructions: [];
    tags: string[];
    image: string;
    rating: number;
    difficulty: string;
    cuisine: string;
    prepTimeMinutes: number;
    cookTimeMinutes: number;
    mealType: string[];
    servings: number;
    isLiked: boolean;
}

export type User = {
    username: string,
    email: string,
    firstName: string,
    lastName: string,
    gender: string,
    image: string,
}