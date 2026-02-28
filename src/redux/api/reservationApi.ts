import { baseApi } from "./baseApi";

export const reservationApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    createReservation: builder.mutation({
      query: (data) => ({
        url: "/reservations",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Reservation"],
    }),
    getAllReservations: builder.query({
      query: () => ({
        url: "/reservations",
        method: "GET",
      }),
      providesTags: ["Reservation"],
    }),
    getMyReservations: builder.query({
      query: (email) => ({
        url: `/reservations/my-reservations?email=${email}`,
        method: "GET",
      }),
      providesTags: ["Reservation"],
    }),
    updateReservationStatus: builder.mutation({
      query: ({ id, status }) => ({
        url: `/reservations/${id}`,
        method: "PATCH",
        body: { status },
      }),
      invalidatesTags: ["Reservation"],
    }),
    deleteReservation: builder.mutation({
      query: (id) => ({
        url: `/reservations/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Reservation"],
    }),
  }),
});

export const {
  useCreateReservationMutation,
  useGetAllReservationsQuery,
  useGetMyReservationsQuery,
  useUpdateReservationStatusMutation,
  useDeleteReservationMutation,
} = reservationApi;
