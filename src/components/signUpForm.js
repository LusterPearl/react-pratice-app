import { useState } from "react";

function SignUpForm() {
    const [formData, setFormData] = useState({ username:"", email:"", password:"" });

    function handleChange(e) {
        const {name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    }

    return (
        <div>
        <h2> Sign Up</h2>

        <input
            type="text"
            name="username"
            value={formData.username}
            onChange={handleChange}
            placeholder="Enter your username"
        />

        <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter your email"
        />

        <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Enter your password"
        />

        <p>username: {FormData.username}</p>
        <p>Email: {FormData.email}</p>
        <p>password: {FormData.password}</p>
        </div>
    );
}
export default SignUpForm;