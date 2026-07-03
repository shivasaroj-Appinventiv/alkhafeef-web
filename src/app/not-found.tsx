import Link from "next/link";

export default function NotFound() {
    return (
        <div className="flex py-6 flex-col items-center justify-center bg-white px-6">
            <h1 className="text-8xl font-bold text-orange-500">404</h1>

            <h2 className="mt-4 text-3xl font-semibold">
                Page Not Found
            </h2>

            <p className="mt-3 text-center text-gray-500">
                Sorry, the page you're looking for doesn't exist.
            </p>

            <Link
                href="/"
                className="mt-8 rounded-full bg-orange-500 px-6 py-3 text-white hover:bg-orange-600"
            >
                Go Home
            </Link>
        </div>
    );
}