import React, { useState } from "react";
import { FcGoogle } from "react-icons/fc";

const SignIn = () => {
  const [isSignUp, setIsSignUp] = useState(false);

  return (
    <div className="flex flex-col md:flex-row h-screen bg-white overflow-auto">
      {/* Left Side Image */}
      <div className="md:w-1/2 w-full h-1/2 md:h-full">
        <img
          src="https://images.pexels.com/photos/2983464/pexels-photo-2983464.jpeg"
          alt="Fashion"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Right Side Form */}
      <div className="md:w-1/2 w-full flex items-center justify-center p-6 md:p-12 ">
        <div className="max-w-md w-full">
          <h1 className="text-4xl font-bold mb-2 text-gray-800 text-left">FASCO</h1>
          <h2 className="text-xl font-semibold text-gray-700 text-left mb-6">
            {isSignUp ? "Create Your Account" : "Sign In To FASCO"}
          </h2>

          {/* Google Sign-in */}
          <div className="flex gap-4 mb-8 w-full">
            <button className="flex items-center justify-center gap-3 border rounded-lg px-6 py-3 w-full text-lg font-medium hover:bg-gray-100 transition">
              <FcGoogle size={28} /> Continue with Google
            </button>
          </div>

          <div className="flex items-center mb-6">
            <div className="flex-grow h-px bg-gray-300"></div>
            <span className="px-2 text-gray-500 text-sm">OR</span>
            <div className="flex-grow h-px bg-gray-300"></div>
          </div>

          {/* Form */}
          <form className="space-y-4">
            {isSignUp && (
              <input
                type="text"
                placeholder="Full Name"
                className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
              />
            )}
            <input
              type="email"
              placeholder="Email"
              className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
            />
            <input
              type="password"
              placeholder="Password"
              className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
            />
            {isSignUp && (
              <input
                type="password"
                placeholder="Confirm Password"
                className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
              />
            )}

            <button
              type="submit"
              className="w-full bg-black text-white py-3 rounded-lg font-semibold hover:bg-gray-800 transition"
            >
              {isSignUp ? "Sign Up" : "Sign In"}
            </button>
          </form>

          <div className="flex justify-between mt-4 text-sm">
            <button
              onClick={() => setIsSignUp(!isSignUp)}
              className="text-blue-600 hover:underline"
            >
              {isSignUp
                ? "Already have an account? Sign In"
                : "New here? Register Now"}
            </button>
            {!isSignUp && (
              <a href="#" className="text-blue-600 hover:underline">
                Forgot Password?
              </a>
            )}
          </div>

          <p className="text-xs text-gray-500 text-center mt-8">
            © 2025 FASCO | Terms & Conditions
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignIn;
