import React, { useState } from "react";
import { FcGoogle } from "react-icons/fc";

const SignUp = () => {
    const [formData, setFormData] = useState({
        firstname: "",
        lastname: "",
        phone: "",
        email: "",
        password: "",
        confirmPassword: "",
        profilePic: null,
    });

    const handleChange = (e) => {
        const { name, value, files } = e.target;
        setFormData({ ...formData, [name]: files ? files[0] : value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Form Submitted:", formData);
        // Send formData to backend using fetch/axios
    };

    return (
        <div className="flex flex-col md:flex-row min-h-screen bg-white overflow-auto">
            {/* Left Side Image */}
            <div className="md:w-1/2 w-full h-64 md:h-screen flex-shrink-0">
                <img
                    src="https://images.pexels.com/photos/2983464/pexels-photo-2983464.jpeg"
                    alt="Fashion"
                    className="w-full h-full object-cover object-top"
                />
            </div>

            {/* Right Side Form */}
            <div className="md:w-1/2 w-full flex items-start md:items-center justify-center p-6 md:p-12">
                <div className="max-w-md w-full">
                    <h1 className="text-4xl font-bold mb-2 text-gray-800 text-left">FASCO</h1>
                    <h2 className="text-xl font-semibold text-gray-700 text-left mb-6">
                        Create Your Account
                    </h2>

                    {/* Google Sign-up */}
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

                    {/* Sign Up Form */}
                    <form
                        onSubmit={handleSubmit}
                        className="grid grid-cols-1 md:grid-cols-2 gap-4 p-6 bg-white rounded-2xl"
                    >
                        <div>
                            <label className="block font-medium mb-1">First Name</label>
                            <input
                                type="text"
                                name="firstname"
                                onChange={handleChange}
                                className="w-full p-2 border rounded"
                                required
                            />
                        </div>

                        <div>
                            <label className="block font-medium mb-1">Last Name</label>
                            <input
                                type="text"
                                name="lastname"
                                onChange={handleChange}
                                className="w-full p-2 border rounded"
                                required
                            />
                        </div>

                        {/* PHONE NUMBER NOW VISIBLE */}
                        <div className="md:col-span-2">
                            <label className="block font-medium mb-1">Phone Number</label>
                            <input
                                type="text"
                                name="phone"
                                onChange={handleChange}
                                className="w-full p-2 border rounded"
                                required
                            />
                        </div>

                        <div className="md:col-span-2">
                            <label className="block font-medium mb-1">Email</label>
                            <input
                                type="email"
                                name="email"
                                onChange={handleChange}
                                className="w-full p-2 border rounded"
                                required
                            />
                        </div>

                        <div>
                            <label className="block font-medium mb-1">Password</label>
                            <input
                                type="password"
                                name="password"
                                onChange={handleChange}
                                className="w-full p-2 border rounded"
                                required
                            />
                        </div>

                        <div>
                            <label className="block font-medium mb-1">Confirm Password</label>
                            <input
                                type="password"
                                name="confirmPassword"
                                onChange={handleChange}
                                className="w-full p-2 border rounded"
                                required
                            />
                        </div>

                        <div className="md:col-span-2">
                            <label className="block font-medium mb-1">Profile Picture</label>
                            <input
                                type="file"
                                name="profilePic"
                                onChange={handleChange}
                                className="w-full p-2 border rounded"
                            />
                        </div>

                        <button
                            type="submit"
                            className="md:col-span-2 w-full p-2 bg-black text-white rounded"
                        >
                            Sign Up
                        </button>

                        <p className="md:col-span-2 text-center mt-2">
                            Already have an account?{" "}
                            <a href="/signin" className="text-blue-500">
                                Sign In
                            </a>
                        </p>
                    </form>

                
                </div>
            </div>
        </div>
    );
};

export default SignUp;
