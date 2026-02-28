import { baseApi } from "./baseApi";

const contactApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    sendContactMessage: builder.mutation({
      query: (data) => ({
        url: "/contacts",
        method: "POST",
        body: data,
      }),
    }),
    getAllContactMessages: builder.query({
      query: () => ({
        url: "/contacts",
        method: "GET",
      }),
    }),
  }),
});

export const { 
  useSendContactMessageMutation, 
  useGetAllContactMessagesQuery 
} = contactApi;
