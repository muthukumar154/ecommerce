import { apiSlice } from "./apiSlices"
import { CARTS_URL } from "../constant"

export const cartApiSlice = apiSlice.injectEndpoints({
    endpoints: (builder) => ({
        getcart: builder.query({
            query: () => ({
                url: CARTS_URL
            }),
            providesTags: ["Cart"],
        }),
        addCart: builder.mutation({
            query: (item) => ({
                url: CARTS_URL,
                method: "POST",
                body: item
            }),
            invalidatesTags: ["Cart"],
        }),
        updateCart: builder.mutation({
            query: (data)=>({
                url: `${CARTS_URL}/${data._id}`,
                method:'PUT',
                body:data
            }),
            invalidatesTags: ["Cart"]
        }),
        deleteCart: builder.mutation({
            query:(id)=>({
                url:`${CARTS_URL}/${id}`,
                method:"DELETE"
            }),
            invalidatesTags: ["Cart"]
        })
    })
})

export const { useGetcartQuery, useAddCartMutation, useUpdateCartMutation, useDeleteCartMutation } = cartApiSlice;