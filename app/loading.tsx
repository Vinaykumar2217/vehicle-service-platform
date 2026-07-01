export default function Loading() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-black">
      <div className="text-center">
        <div className="mx-auto h-16 w-16 animate-spin rounded-full border-4 border-sky-400 border-t-transparent"></div>

        <h2 className="mt-6 text-2xl font-semibold text-white">
          Loading Velciti...
        </h2>

        <p className="mt-2 text-gray-400">
          Please wait while we prepare your experience.
        </p>
      </div>
    </main>
  );
}