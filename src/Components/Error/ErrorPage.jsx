import { Link, useRouteError } from 'react-router';

const ErrorPage = () => {
  const error = useRouteError();

  return (
    <section className="flex flex-col justify-center items-center min-h-screen bg-gray-50 text-center px-4">
      <h1 className="text-7xl font-extrabold text-purple-600 mb-3">404</h1>
      <h2 className="text-2xl font-semibold text-gray-800 mb-2">
        Oops! Page Not Found
      </h2>
      <p className="text-gray-600 mb-6">
        {error?.statusText || 'The page you’re looking for doesn’t exist.'}
      </p>

      <Link
        to="/"
        className="px-6 py-2 bg-purple-600 text-white rounded-md font-medium hover:bg-purple-700 transition"
      >
        Back to Home
      </Link>
    </section>
  );
};

export default ErrorPage;
