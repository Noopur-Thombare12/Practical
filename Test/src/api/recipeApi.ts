import { api } from "./api";
import api_url from "../constant/api_url";

const getRecipeDetail = (id:number) => api.get(api_url.GETRECIPEDETAIL(id))