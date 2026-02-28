import { TResponse } from "@/types/api";
import { baseApi } from "./baseApi";

export type TFeedbackInput = {
  food: string;
  feedback: string;
  rating: number;
};

export type TReviewPayload = {
  user: string;
  order: string;
  feedbacks: TFeedbackInput[];
};

export const reviewApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    createReview: builder.mutation<TResponse<any>, TReviewPayload>({
      query: (data) => ({
        url: "/reviews/create-review",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Orders"], // Refresh orders to update review status
    }),
    getAllReviews: builder.query<TResponse<any[]>, void>({
      query: () => "/reviews",
      providesTags: ["Orders"],
    }),
    getReviewsByFoodId: builder.query<TResponse<any[]>, string>({
      query: (id) => `/reviews/food/${id}`,
      providesTags: ["Reviews"],
    }),
  }),
});

export const { 
  useCreateReviewMutation, 
  useGetAllReviewsQuery, 
  useGetReviewsByFoodIdQuery 
} = reviewApi;
