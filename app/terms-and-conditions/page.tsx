'use client'

import { useGetTermsAndConditionsQuery } from '../../redux/api/settings';

export default function Page() {
  const { data, isLoading, isError } = useGetTermsAndConditionsQuery(undefined);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (isError || !data?.success) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-destructive font-medium">Failed to load terms and conditions. Please try again later.</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <h1 className="text-3xl font-bold mb-6">Terms and Conditions</h1>
      <div
        className="policy-content max-w-none bg-white p-6 rounded-lg shadow-sm border border-border"
        dangerouslySetInnerHTML={{ __html: data.data.termsAndConditions }}
      />
    </div>
  )
}