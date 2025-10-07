import React from "react";

const App = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white p-6 rounded-lg shadow-lg w-96 text-center">
        <img
          className="mx-auto mb-4 w-32"
          src="https://upload.wikimedia.org/wikipedia/commons/a/a5/Instagram_icon.png"
          alt="Instagram Logo"
        />
        <form className="space-y-4">
          <input
            type="text"
            placeholder="Phone number, username, or email"
            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <input
            type="password"
            placeholder="Password"
            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <button
            type="submit"
            className="w-full py-2 bg-blue-500 text-white font-semibold rounded-md hover:bg-blue-600"
          >
            Log in
          </button>
        </form>
        <div className="mt-4 text-gray-500 text-sm">
          <a href="#" className="text-blue-500 hover:underline">
            Forgot password?
          </a>
        </div>
        <div className="mt-4 text-sm">
          Don't have an account?{" "}
          <a href="#" className="text-blue-500 font-semibold hover:underline">
            Sign up
          </a>
        </div>
      </div>
    </div>
  );
};

export default App;
