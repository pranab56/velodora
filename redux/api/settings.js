import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const settingsApi = createApi({
  reducerPath: "settingsApi",
  baseQuery: fetchBaseQuery({ baseUrl: "https://www.velodora.com/api/v1" }),
  endpoints: (builder) => ({
    getTermsAndConditions: builder.query({
      query: () => "/settings/termsAndConditions",
    }),

    getPrivacyPolicy: builder.query({
      query: () => "/settings/privacyPolicy",
    }),


  }),
});

export const { useGetTermsAndConditionsQuery, useGetPrivacyPolicyQuery } = settingsApi;
