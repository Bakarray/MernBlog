import { useState } from "react";
import { Link } from "react-router-dom";

const AuthForm = ({ type, onSubmit, error, loading }) => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (type === "register") {
      onSubmit(username, email, password);
    } else {
      onSubmit(email, password);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-80px)]">
      <div className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-xl w-full max-w-md border border-gray-200 dark:border-gray-700 transform transition-all duration-300 hover:shadow-2xl">
        <h2 className="text-3xl font-bold text-center mb-6 text-primary-light dark:text-primary-dark">
          {type === "register" ? "Register" : "Login"}
        </h2>
        {error && <p className="text-red-500 text-center m-4">{error}</p>}
        <form onSubmit={handleSubmit} className="space-y-5">
          {type === "register" && (
            <div>
              <label
                htmlFor="username"
                className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
              >
                Username
              </label>
              <input
                type="text"
                id="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:ring-2 focus:ring-primary-light dark:focus:ring-primary-dark focus:outline-none bg-gray-50 dark:bg-gray-700 text-text-light dark:text-text-dark transition-all duration-200"
              />
            </div>
          )}
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
            >
              Email
            </label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:ring-2 focus:ring-primary-light dark:focus:ring-primary-dark focus:outline-none bg-gray-50 dark:bg-gray-700 text-text-light dark:text-text-dark transition-all duration-200"
            />
          </div>
          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
            >
              Password
            </label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:ring-2 focus:ring-primary-light dark:focus:ring-primary-dark focus:outline-none bg-gray-50 dark:bg-gray-700 text-text-light dark:text-text-dark transition-all duration-200"
            />
          </div>
          <button
            type="submit"
            className="w-full py-3 rounded-md text-white font-semibold bg-gradient-to-r from-primary-light to-primary-dark hover:from-primary-dark hover:to-primary-light transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary-light focus:ring-offset-2 dark:focus:ring-offset-gray-800"
            disabled={loading}
          >
            {loading
              ? "Loading..."
              : type === "register"
              ? "Register"
              : "Login"}
          </button>
        </form>
        <p className="text-center text-sm text-gray-600 dark:text-gray-400 mt-6">
          {type === "register"
            ? "Already have an account?"
            : "Don't have an account?"}{" "}
          <Link
            to={type === "register" ? "login" : "register"}
            className="text-primary-light dark:text-primary-dark hover:underline"
          >
            {type === "register" ? "Login" : "Register"}
          </Link>
        </p>
      </div>
    </div>
  );
};

export default AuthForm;
