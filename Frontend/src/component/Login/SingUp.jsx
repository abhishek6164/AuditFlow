import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { User, Mail, Lock } from "lucide-react";

import auditImg from "../../assets/pexels-goumbik-669615.jpg";

function Signup() {

    const navigate = useNavigate();

    const [role, setRole] = useState("admin");
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [errors, setErrors] = useState({});

    const validateForm = () => {

        let errorObj = {};

        if (!name.trim()) {
            errorObj.name = "Name is required";
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {
            errorObj.email = "Please enter valid email";
        }

        const passwordPattern =
            /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;

        if (!passwordPattern.test(password)) {
            errorObj.password =
                "Password must contain letter, number and symbol";
        }

        if (password !== confirmPassword) {
            errorObj.confirmPassword = "Passwords do not match";
        }

        setErrors(errorObj);

        return Object.keys(errorObj).length === 0;

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        if (validateForm()) {

            try {

                const res = await fetch("http://localhost:5000/api/users/signup", {

                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify({
                        name,
                        email,
                        password,
                        role
                    })

                });

                const data = await res.json();

                alert(data.message);

                if (res.ok) {
                    navigate("/");
                }

            } catch {

                alert("Server error");

            }

        }

    };

    return (

        <div className="min-h-screen flex items-center justify-center 
        bg-gradient-to-br from-[#eef2f3] to-[#d9e4ec] p-6">

            <div className="bg-white/90 backdrop-blur-lg border border-gray-200
            w-[900px] rounded-2xl shadow-2xl flex overflow-hidden
            animate-in fade-in zoom-in-95 duration-500">

                {/* LEFT SECTION */}

                <div className="w-[45%] bg-gradient-to-b from-[#1a4d45] via-[#163630] to-[#0a1514]
                text-white flex flex-col items-center justify-center p-10">

                    <h1 className="text-3xl font-bold mb-6 
                    bg-gradient-to-r from-teal-300 to-cyan-300 
                    bg-clip-text text-transparent">

                        AuditFlow

                    </h1>

                    <img
                        src={auditImg}
                        alt="audit"
                        className="rounded-xl shadow-xl hover:scale-105 transition-all duration-300"
                    />

                </div>

                {/* RIGHT SECTION */}

                <div className="w-[55%] p-10">

                    <div className="flex justify-between items-center mb-6">

                        <h2 className="text-2xl font-semibold text-gray-800">
                            Create Account
                        </h2>

                        {/* ROLE SELECTOR */}

                        <div className="flex bg-gray-100 rounded-xl overflow-hidden shadow-inner">

                            <button
                                type="button"
                                className={`px-4 py-2 text-sm transition-all duration-300
                                ${role === "admin"
                                        ? "bg-gradient-to-r from-teal-500 to-cyan-500 text-white shadow"
                                        : "text-gray-600 hover:bg-gray-200"}`}
                                onClick={() => setRole("admin")}
                            >
                                Admin
                            </button>

                            <button
                                type="button"
                                className={`px-4 py-2 text-sm transition-all duration-300
                                ${role === "auditor"
                                        ? "bg-gradient-to-r from-teal-500 to-cyan-500 text-white shadow"
                                        : "text-gray-600 hover:bg-gray-200"}`}
                                onClick={() => setRole("auditor")}
                            >
                                Auditor
                            </button>

                        </div>

                    </div>

                    <p className="text-sm text-gray-500 mb-6">
                        Create your AuditFlow account
                    </p>

                    <form onSubmit={handleSubmit}>

                        {/* NAME */}

                        <div className="mb-4 relative">

                            <User size={18} className="absolute top-3 left-3 text-gray-400" />

                            <input
                                type="text"
                                placeholder="Full Name"
                                className="w-full pl-10 pr-3 py-2 border border-gray-200 rounded-xl
                                focus:ring-2 focus:ring-teal-500 focus:border-teal-500
                                hover:border-teal-300 transition-all duration-300"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                            />

                            {errors.name && (
                                <p className="text-red-500 text-xs mt-1">
                                    {errors.name}
                                </p>
                            )}

                        </div>

                        {/* EMAIL */}

                        <div className="mb-4 relative">

                            <Mail size={18} className="absolute top-3 left-3 text-gray-400" />

                            <input
                                type="text"
                                placeholder="example@email.com"
                                className="w-full pl-10 pr-3 py-2 border border-gray-200 rounded-xl
                                focus:ring-2 focus:ring-teal-500 focus:border-teal-500
                                hover:border-teal-300 transition-all duration-300"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />

                            {errors.email && (
                                <p className="text-red-500 text-xs mt-1">
                                    {errors.email}
                                </p>
                            )}

                        </div>

                        {/* PASSWORD */}

                        <div className="mb-4 relative">

                            <Lock size={18} className="absolute top-3 left-3 text-gray-400" />

                            <input
                                type="password"
                                placeholder="Password"
                                className="w-full pl-10 pr-3 py-2 border border-gray-200 rounded-xl
                                focus:ring-2 focus:ring-teal-500 focus:border-teal-500
                                hover:border-teal-300 transition-all duration-300"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />

                            {errors.password && (
                                <p className="text-red-500 text-xs mt-1">
                                    {errors.password}
                                </p>
                            )}

                        </div>

                        {/* CONFIRM PASSWORD */}

                        <div className="mb-5">

                            <input
                                type="password"
                                placeholder="Confirm Password"
                                className="w-full px-3 py-2 border border-gray-200 rounded-xl
                                focus:ring-2 focus:ring-teal-500 focus:border-teal-500
                                hover:border-teal-300 transition-all duration-300"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                            />

                            {errors.confirmPassword && (
                                <p className="text-red-500 text-xs mt-1">
                                    {errors.confirmPassword}
                                </p>
                            )}

                        </div>

                        {/* BUTTON */}

                        <button
                            type="submit"
                            className="w-full bg-gradient-to-r from-teal-500 to-cyan-500
                            text-white py-2 rounded-xl shadow-lg
                            hover:shadow-teal-500/40 hover:scale-[1.02]
                            transition-all duration-300"
                        >
                            Sign Up
                        </button>

                    </form>

                    {/* LOGIN LINK */}

                    <p className="text-sm text-center text-gray-600 mt-5">

                        Already have an account?

                        <span
                            onClick={() => navigate("/")}
                            className="text-teal-600 cursor-pointer ml-1 hover:underline"
                        >
                            Login
                        </span>

                    </p>

                </div>

            </div>

        </div>

    );

}

export default Signup;