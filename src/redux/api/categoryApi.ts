import { TCategory, TFood, TResponse } from "@/types/api";
import { baseApi } from "./baseApi";

export const categoryApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getAllCategories: builder.query<TResponse<TCategory[]>, void>({
      query: () => "/categories",
      providesTags: ["Categories"],
    }),
    getFoodsByCategory: builder.query<TResponse<TFood[]>, string>({
      query: (categoryId) => `/categories/category-foods/${categoryId}`,
      providesTags: ["Foods"],
    }),
  }),
});

export const { 
  useGetAllCategoriesQuery, 
  useGetFoodsByCategoryQuery 
} = categoryApi;
