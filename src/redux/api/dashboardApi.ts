import { TResponse } from "@/types/api";
import { baseApi } from "./baseApi";

export const dashboardApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getAdminStats: builder.query<TResponse<any>, Record<string, unknown>>({
      query: (params) => ({
        url: "/dashboard/admin-stats",
        params: params,
      }),
      providesTags: ["Foods", "Users"], // Orders would be better but not defined in baseApi yet
    }),
    getTopFoods: builder.query<TResponse<any[]>, string | void>({
      query: (filter) => ({
        url: "/dashboard/top-foods",
        params: { filter: filter || "monthly" },
      }),
      providesTags: ["Foods"],
    }),
    getUserStats: builder.query<TResponse<any>, { email: string; startDate?: string; endDate?: string }>({
      query: ({ email, ...params }) => ({
        url: `/dashboard/user-stats/${email}`,
        params,
      }),
      providesTags: ["Orders"],
    }),
  }),
});

export const { 
  useGetAdminStatsQuery, 
  useGetTopFoodsQuery,
  useGetUserStatsQuery 
} = dashboardApi;
