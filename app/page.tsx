import Link from 'next/link';

export default function Page() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 text-center">
      <h1 className="text-4xl font-bold mb-4 text-primary">Velodora</h1>
      <p className="text-xl mb-8 text-muted-foreground">
        Welcome to Velodora. Please use the app or navigate to our policy pages.
      </p>
      <div className="flex gap-4">
        <Link
          href="/privacy-policy"
          className="px-6 py-2 bg-primary text-white rounded-md hover:bg-primary/90 transition-colors"
        >
          Privacy Policy
        </Link>
        <Link
          href="/terms-and-conditions"
          className="px-6 py-2 border border-primary text-primary rounded-md hover:bg-primary/10 transition-colors"
        >
          Terms & Conditions
        </Link>
      </div>
    </div>
  )
}