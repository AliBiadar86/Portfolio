import { apiSlice } from "./api/apiSlice";

export const projectApi = apiSlice.injectEndpoints({
    endpoints: (builder) => ({
        sendOtp: builder.mutation<void, { mobile: string }>({
            query: (body: any) => ({
                url: '/api/v1',
                method: 'POST',
                body,
            })
        }),
        getOrder: builder.query<boolean, string>({
            query: () => '/api/v1',
            transformResponse: (response: any) => response,
            providesTags: ['project']
        }),
    })
})