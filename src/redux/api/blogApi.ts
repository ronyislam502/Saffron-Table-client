import { TResponse } from "@/types/api";
import { baseApi } from "./baseApi";

export type TBlog = {
  _id: string;
  user: {
    _id: string;
    name: string;
    avatar?: string;
    email: string;
  };
  title: string;
  description: string;
  image?: string;
  tags: string[];
  isDeleted: boolean;
  createdAt: string;
  updatedAt: string;
};

export const blogApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getBlogs: builder.query<TResponse<TBlog[]>, Record<string, unknown>>({
      query: (params) => ({
        url: "/blogs",
        method: "GET",
        params,
      }),
      providesTags: ["Blogs"],
    }),
    getSingleBlog: builder.query<TResponse<TBlog>, string>({
      query: (id) => ({
        url: `/blogs/blog/${id}`,
        method: "GET",
      }),
      providesTags: ["Blogs"],
    }),
    createBlog: builder.mutation<TResponse<TBlog>, FormData>({
      query: (data) => ({
        url: "/blogs/create-blog",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Blogs"],
    }),
    updateBlog: builder.mutation<TResponse<TBlog>, { id: string; data: FormData }>({
      query: ({ id, data }) => ({
        url: `/blogs/update/${id}`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: ["Blogs"],
    }),
    deleteBlog: builder.mutation<TResponse<any>, string>({
      query: (id) => ({
        url: `/blogs/delete/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Blogs"],
    }),
  }),
});

export const { 
  useGetBlogsQuery, 
  useGetSingleBlogQuery,
  useCreateBlogMutation,
  useUpdateBlogMutation,
  useDeleteBlogMutation
} = blogApi;
