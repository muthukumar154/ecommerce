import { CARTS_URL, ORDERS_URL } from "../constant";
import { apiSlice } from "./apiSlices";

export const orderSlice = apiSlice.injectEndpoints({
    endpoints: (builder) => ({
        getAddress: builder.query({
            query: () => ({
                url: ORDERS_URL
            }),
            providesTags: ["Addresses"],
        }),
        addAddress: builder.mutation({
            query: (data) => ({
                url: ORDERS_URL,
                method: "POST",
                body: data
            }),
            invalidatesTags: ["Addresses"]
        }),
        updateAddress: builder.mutation({
            query: (data) => ({
                url: `${ORDERS_URL}/${data._id}`,
                method: "PUT",
                body: data
            }),
            invalidatesTags: ["Addresses"]
        }),
        verifyUpi: builder.mutation({
            query: (upi) => ({
                url: `${ORDERS_URL}/verify`,
                method: "POST",
                body: upi
            })
        }),
        getOrder: builder.query({
            query: () => ({
                url: `${ORDERS_URL}/payment`
            }),
            providesTags: ["Orders"]
        }),
        createOrder: builder.mutation({
            query: (data) => ({
                url: `${ORDERS_URL}/payment`,
                method: "POST",
                body: data
            }),
            invalidatesTags: ["Orders"]
        }),

    })
})

export const { useGetAddressQuery, useAddAddressMutation, useUpdateAddressMutation, useVerifyUpiMutation, useCreateOrderMutation, useGetOrderQuery } = orderSlice;