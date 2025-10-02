import { PRODUCT_URL } from "../constant";
import { apiSlice } from "./apiSlices";


export const productSlice = apiSlice.injectEndpoints({
    endpoints: (builder) => ({
        getProducts: builder.query({
            query: () => ({
                url: PRODUCT_URL
            })
        }),
        getProductDetail: builder.query({
            query: (productId) => ({
                url: `${PRODUCT_URL}/${productId}`
            })
        })
    })
})

export const { useGetProductsQuery, useGetProductDetailQuery } = productSlice;