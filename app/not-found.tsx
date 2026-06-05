import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 text-center">
      <h1 className="text-6xl font-bold mb-4 text-primary">404</h1>
      <h2 className="text-2xl font-semibold mb-4">Page Not Found</h2>
      <p className="text-lg mb-8 text-muted-foreground max-w-md">
        The page you are looking for does not exist or has been moved. 
        Please navigate to our official policy pages.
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
      <Link href="/" className="mt-8 text-sm text-muted-foreground hover:text-primary underline">
        Back to Home
      </Link>
    </div>
  );
}
