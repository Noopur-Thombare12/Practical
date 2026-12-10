 const BASE_URL = 'https://dummyjson.com';

 //AUTH MODULE
 const LOGIN = `/auth/login`;

 //RECIPE MODULE

const GET_RECIPES = `/recipes?limit=30&skip=0`;

const GETRECIPEDETAIL =(id:number)=> `/recipes/${id}`

export default {
    BASE_URL,
    LOGIN,
    GET_RECIPES,
    GETRECIPEDETAIL
}
