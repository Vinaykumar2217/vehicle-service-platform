import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-black text-white px-6">
      <div className="text-center">
        <h1 className="text-8xl font-bold text-sky-400">404</h1>

        <h2 className="mt-6 text-3xl font-bold">
          Oops! Page Not Found
        </h2>

        <p className="mt-4 max-w-lg text-gray-400 mx-auto">
          The page you are looking for doesn't exist or has been moved.
        </p>

        <Link
          href="/"
          className="mt-8 inline-block rounded-xl bg-sky-400 px-6 py-3 font-semibold text-black hover:bg-sky-300 transition"
        >
          ← Back to Home
        </Link>
      </div>
    </main>
  );
}