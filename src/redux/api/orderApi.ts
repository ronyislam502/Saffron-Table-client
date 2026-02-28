import { TResponse } from "@/types/api";
import { baseApi } from "./baseApi";

export const orderApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getAllOrders: builder.query<TResponse<any[]>, Record<string, unknown>>({
      query: (params) => ({
        url: "/orders",
        params: params,
      }),
      providesTags: ["Orders"],
    }),
    getMyOrders: builder.query<TResponse<any[]>, { email: string; [key: string]: any }>({
      query: ({ email, ...params }) => ({
        url: `/orders/my-orders/${email}`,
        params: params,
      }),
      providesTags: ["Orders"],
    }),
    updateOrder: builder.mutation<TResponse<any>, { id: string; data: any }>({
      query: ({ id, data }) => ({
        url: `/orders/update/${id}`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: ["Orders"],
    }),
    createOrder: builder.mutation<TResponse<string>, any>({
      query: (data) => ({
        url: "/orders/create-order",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Orders"],
    }),
  }),
});

export const { 
  useGetAllOrdersQuery, 
  useGetMyOrdersQuery,
  useUpdateOrderMutation,
  useCreateOrderMutation
} = orderApi;
