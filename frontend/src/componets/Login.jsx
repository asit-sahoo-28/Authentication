import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [currentState, setCurrentState] = useState("Sign up");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password || (currentState === "Sign up" && !name)) return;

    try {
      let res;
      if (currentState === "Sign up") {
        res = await axios.post("http://localhost:5000/api/auth/register", {
          name,
          email,
          password,
        });
        console.log("Signup successful:", res.data);
      } else {
        res = await axios.post("http://localhost:5000/api/auth/login", {
          email,
          password,
        });
        console.log("Login successful:", res.data);
      }

      // Save user info to localStorage
      const userData = { name: name || res.data.name, email };
      localStorage.setItem("user", JSON.stringify(userData));

      // Clear fields
      setName("");
      setEmail("");
      setPassword("");

      // Redirect to dashboard
      navigate("/dashboard");
    } catch (error) {
      console.error("Error:", error.response?.data || error.message);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-purple-500 to-violet-700 flex items-center justify-center px-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md bg-white/10 text-white backdrop-blur-md border border-gray-400 p-8 flex flex-col gap-6 rounded-xl shadow-xl"
      >
        <h2 className="text-3xl font-bold text-center">{currentState}</h2>

        {currentState === "Sign up" && (
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your full name"
            className="p-3 rounded-md border border-gray-400 focus:outline-none focus:ring-2 focus:ring-violet-400 text-black placeholder-gray-500"
            required
          />
        )}

        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email address"
          className="p-3 rounded-md border border-gray-400 focus:outline-none focus:ring-2 focus:ring-violet-400 text-black placeholder-gray-500"
          required
        />

        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter your password"
          className="p-3 rounded-md border border-gray-400 focus:outline-none focus:ring-2 focus:ring-violet-400 text-black placeholder-gray-500"
          required
        />

        <button
          type="submit"
          className="py-3 bg-gradient-to-r from-purple-400 to-violet-600 rounded-md font-semibold text-white hover:scale-105 transform transition-transform duration-200"
        >
          {currentState === "Sign up" ? "Create Account" : "Login Now"}
        </button>

        <div className="flex items-center gap-2 text-xs text-white">
          <input type="checkbox" className="mt-[2px]" />
          <p>Agree to the terms of use & privacy policy.</p>
        </div>

        <p className="text-center text-sm text-gray-300">
          {currentState === "Sign up" ? (
            <>
              Already have an account?{" "}
              <span
                onClick={() => setCurrentState("Login")}
                className="text-violet-400 font-medium cursor-pointer hover:underline"
              >
                Login here
              </span>
            </>
          ) : (
            <>
              Create an account{" "}
              <span
                onClick={() => setCurrentState("Sign up")}
                className="text-violet-400 font-medium cursor-pointer hover:underline"
              >
                Click here
              </span>
            </>
          )}
        </p>
      </form>
    </div>
  );
};

export default Login;


