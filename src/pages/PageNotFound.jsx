import { Link } from 'react-router-dom';

const PageNotFound = () => {
  return (
    <div className="h-200 flex justify-center items-center flex-col space-y-6 p-8">
      <h2 className='font-black text-4xl text-center'>404 Page Not Found!!!</h2>
      <p>The page you are trying to access does not exist.</p>
      <Link
        to="/"
        className="flex items-center text-indigo-600 font-semibold hover:text-indigo-800 bg-indigo-300 py-2 px-4 rounded-2xl transition-colors"
      >
        Go to Home
      </Link>
    </div>
  );
}

export default PageNotFound
