import React, { useState } from "react";
import "./App.css";

function App() {

  const [form, setForm] = useState({
    name: "",
    username: "",
    college: "",
    email: "",
    password: "",
    address: ""
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const validate = () => {

    let newErrors = {};

    if (!form.name) {
      newErrors.name = "Name is required";
    }

    if (form.username && form.username !== form.username.toLowerCase()) {
      newErrors.username = "Username must be lowercase";
    }

    if (!form.college) {
      newErrors.college = "College is required";
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(form.email)) {
      newErrors.email = "Enter a valid email address";
    }

    if (form.password.length < 8) {
      newErrors.password = "Password must be at least 8 characters";
    }

    if (!form.address) {
      newErrors.address = "Address is required";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    validate();
  };

  return (
    <div className="container">

      <h1>Student Registration Form</h1>

      <form onSubmit={handleSubmit}>

        <label>Name</label>
        <input
          name="name"
          placeholder="Enter name"
          value={form.name}
          onChange={handleChange}
        />
        {errors.name && <p className="error">{errors.name}</p>}

        <label>Username</label>
        <input
          name="username"
          placeholder="Enter username"
          value={form.username}
          onChange={handleChange}
        />
        {errors.username && <p className="error">{errors.username}</p>}

        <label>College</label>
        <input
          name="college"
          placeholder="Enter college"
          value={form.college}
          onChange={handleChange}
        />
        {errors.college && <p className="error">{errors.college}</p>}

        <label>Email</label>
        <input
          name="email"
          placeholder="Enter email"
          value={form.email}
          onChange={handleChange}
        />
        {errors.email && <p className="error">{errors.email}</p>}

        <label>Password</label>
        <input
          type="password"
          name="password"
          placeholder="Enter password"
          value={form.password}
          onChange={handleChange}
        />
        {errors.password && <p className="error">{errors.password}</p>}

        <label>Address</label>
        <input
          name="address"
          placeholder="Enter address"
          value={form.address}
          onChange={handleChange}
        />
        {errors.address && <p className="error">{errors.address}</p>}

        <button type="submit">Register</button>

      </form>

    </div>
  );
}

export default App;