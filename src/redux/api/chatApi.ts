import { TResponse } from "@/types/api";
import { baseApi } from "./baseApi";

export type TChat = {
  _id: string;
  participants: any[];
  lastMessage: string;
  updatedAt: string;
};

export type TMessage = {
  _id: string;
  chatId: string;
  sender: string;
  content: string;
  createdAt: string;
};

export const chatApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getOrCreateChat: builder.mutation<TResponse<TChat>, { userId: string; adminId: string }>({
      query: (data) => ({
        url: "/chats/get-chat",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Chats"],
    }),
    getMessages: builder.query<TResponse<TMessage[]>, string>({
      query: (chatId) => `/chats/messages/${chatId}`,
      providesTags: ["Messages"],
    }),
    getAllChats: builder.query<TResponse<TChat[]>, void>({
      query: () => "/chats/all-chats",
      providesTags: ["Chats"],
    }),
  }),
});

export const { 
  useGetOrCreateChatMutation, 
  useGetMessagesQuery, 
  useGetAllChatsQuery 
} = chatApi;
