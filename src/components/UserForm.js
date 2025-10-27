import { useState } from "react";
function UserForm(){
    const [formData, setFormData] =useState({ username: "", email: ""});

    function handleChange(event) {
        const {name, value} = event.target;
        setFormData(prev => ({  ...prev, [name]: value }));
    }
    
    return(
        <div>
        <h3>Enter your username: {formData.username}</h3>
        <h3>Login your Email: {formData.email} </h3>
        <input
            type="text"
            name="username"
            placeholder="Enter username"
            value={formData.username}
            onChange={handleChange}
        />

        <input
            type="email"
            name="email"
            placeholder="Enter email"
            value={formData.email}
            onChange={handleChange}
        />
        </div>
    );
}
export default UserForm;