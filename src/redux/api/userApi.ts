import { TFood, TResponse, TUser } from "@/types/api";
import { baseApi } from "./baseApi";

export const userApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getSingleUser: builder.query<TResponse<TUser>, string>({
      query: (email) => `/users/user/${email}`,
      providesTags: ["Users"],
    }),
    getAllUsers: builder.query<TResponse<TUser[]>, Record<string, unknown>>({
      query: (params) => ({
        url: "/users",
        params: params,
      }),
      providesTags: ["Users"],
    }),
    updateUser: builder.mutation<TResponse<TUser>, { id: string; data: FormData }>({
      query: ({ id, data }) => ({
        url: `/users/update/${id}`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: ["Users"],
    }),
    toggleFavorite: builder.mutation<TResponse<TUser>, string>({
      query: (foodId) => ({
        url: `/users/toggle-favorite/${foodId}`,
        method: "PATCH",
      }),
      invalidatesTags: ["Users"],
    }),
    getFavorites: builder.query<TResponse<TFood[]>, string>({
      query: (email) => `/users/favorites/${email}`,
      providesTags: ["Users"],
    }),
  }),
});

export const { 
  useGetSingleUserQuery, 
  useLazyGetSingleUserQuery,
  useGetAllUsersQuery,
  useUpdateUserMutation,
  useToggleFavoriteMutation,
  useGetFavoritesQuery
} = userApi;
