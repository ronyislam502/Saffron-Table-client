import { TFood, TResponse } from "@/types/api";
import { baseApi } from "./baseApi";

export const foodApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getAllFoods: builder.query<TResponse<TFood[]>, Record<string, unknown>>({
      query: (params) => ({
        url: "/foods",
        params: params,
      }),
      providesTags: ["Foods"],
    }),
    getSingleFood: builder.query<TResponse<TFood>, string>({
      query: (id) => `/foods/food/${id}`,
      providesTags: (result, error, id) => [{ type: "Foods", id }],
    }),
    getWeeklyTopFoods: builder.query<TResponse<TFood[]>, void>({
      query: () => "/foods/weekly-top",
      providesTags: ["Foods"],
    }),
    createFood: builder.mutation<TResponse<TFood>, FormData>({
      query: (data) => ({
        url: "/foods/create-food",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Foods"],
    }),
    updateFood: builder.mutation<TResponse<TFood>, { id: string; data: FormData }>({
      query: ({ id, data }) => ({
        url: `/foods/update/${id}`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: (result, error, { id }) => ["Foods", { type: "Foods", id }],
    }),
    deleteFood: builder.mutation<TResponse<any>, string>({
      query: (id) => ({
        url: `/foods/delete/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Foods"],
    }),
  }),
});

export const { 
  useGetAllFoodsQuery, 
  useGetSingleFoodQuery, 
  useGetWeeklyTopFoodsQuery,
  useCreateFoodMutation,
  useUpdateFoodMutation,
  useDeleteFoodMutation
} = foodApi;
