import { TResponse } from "@/types/api";
import { baseApi } from "./baseApi";

export type TServiceReviewPayload = {
  user: string;
  order: string;
  rating: number;
  feedback: string;
};

export const serviceReviewApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    createServiceReview: builder.mutation<TResponse<any>, TServiceReviewPayload>({
      query: (data) => ({
        url: "/service-reviews/create-service-review",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Orders"],
    }),
    getAllServiceReviews: builder.query<TResponse<any[]>, Record<string, unknown>>({
      query: (params) => ({
        url: "/service-reviews",
        method: "GET",
        params,
      }),
      providesTags: ["Orders"],
    }),
  }),
});

export const { 
  useCreateServiceReviewMutation, 
  useGetAllServiceReviewsQuery 
} = serviceReviewApi;
