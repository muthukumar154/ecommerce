import { USERS_URL } from '../constant'
import { apiSlice } from './apiSlices'

export const userApiSlice = apiSlice.injectEndpoints({
    endpoints: (builder) => ({
        lognin: builder.mutation({
            query: (data) => ({
                url: `${USERS_URL}/login`,
                method: "POST",
                body: data
            })
        }),
        register :builder.mutation({
            query: (data)=>({
                url: `${USERS_URL}`,
                method: "POST",
                body: data
            })
        }), 
        logout: builder.mutation({
            query: (data) => ({
                url: `${USERS_URL}/logout`,
                method: "POST",
                body: data
            })
        }),
        getProfile: builder.query({
            query: () => ({
                url:`${USERS_URL}/profile`
            })
        }),
        updateProfile: builder.mutation({
            query: (data)=>({
                url: `${USERS_URL}/profile`,
                method: "PUT",
                body: data
            })
        })
    })
});

export const { useLogninMutation, useRegisterMutation, useLogoutMutation, useGetProfileQuery, useUpdateProfileMutation } = userApiSlice