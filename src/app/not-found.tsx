import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-[var(--bg-color)] text-[var(--text-color)]">
      <h2 className="text-3xl font-bold mb-4">404 - Page Not Found</h2>
      <p className="mb-6">The page you are looking for does not exist.</p>
      <Link 
        href="/" 
        className="px-6 py-3 bg-[var(--accent-color)] text-[var(--button-text)] rounded-lg hover:opacity-90 transition-opacity"
      >
        Return Home
      </Link>
    </div>
  );
}