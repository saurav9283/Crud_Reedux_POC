import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { login } from "../../features/auth/authSlice";
import { useNavigate } from 'react-router-dom';
import { emailValidate } from '../../services/userService';
import { loginUser, clearAuthMessages } from "../../features/auth/authSlice";


function LoginForm() {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const { users, error, isAuthenticated } = useSelector(
        (state) => state.auth
    );

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = () => {
        // dispatch(clearAuthMessages());
        if (!email) return alert("Email is required");
        if (!emailValidate(email)) return alert("Invalid email address");
        if (!password) return alert("Password is required");

        dispatch(loginUser({ email, password }));
    };

    useEffect(() => {
        if (isAuthenticated) {
            navigate("/users");
            dispatch(clearAuthMessages());
        }
    }, [isAuthenticated]);

    return (
        <div className="bg-white p-8 rounded-lg shadow-lg w-96">
            <h2 className="text-2xl font-bold mb-6 text-center">
                Login
            </h2>

            {error && (
                <p className="text-red-500 text-sm mb-3 text-center">
                    {error}
                </p>
            )}

            <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2 border rounded mb-4"
            />

            <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-2 border rounded mb-6"
            />

            <button
                onClick={handleLogin}
                className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
            >
                Login
            </button>

            <p className="text-sm text-center mt-4">
                Don’t have an account?{" "}
                <span
                    onClick={() => navigate("/register")}
                    className="text-blue-600 cursor-pointer hover:underline"
                >
                    Register
                </span>
            </p>
        </div>
    )
}

export default LoginForm
