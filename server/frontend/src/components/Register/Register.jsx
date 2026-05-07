import React, { useState } from "react";

import emailIcon from "../assets/email.png";
import passwordIcon from "../assets/password.png";
import confirmIcon from "../assets/password confirm.png";
import person from "../assets/person.png";
import Header from "../Header/Header";
import "./Register.css";

const Register = () => {
  const [form, setForm] = useState({
    userName: "",
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const updateField = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const register = async (event) => {
    event.preventDefault();
    if (
      !form.userName ||
      !form.firstName ||
      !form.lastName ||
      !form.email ||
      !form.password
    ) {
      alert("Please complete all fields.");
      return;
    }

    if (form.password !== form.confirmPassword) {
      alert("Passwords do not match.");
      return;
    }

    const response = await fetch(`${window.location.origin}/djangoapp/registration`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        userName: form.userName,
        firstName: form.firstName,
        lastName: form.lastName,
        email: form.email,
        password: form.password,
      }),
    });

    const result = await response.json();
    if (result.status === 200) {
      sessionStorage.setItem("username", result.userName);
      sessionStorage.setItem("firstname", result.firstName);
      sessionStorage.setItem("lastname", result.lastName);
      window.location.href = "/dealers";
      return;
    }

    alert(result.message || "Registration failed.");
  };

  return (
    <div>
      <Header />
      <form className="register_container" onSubmit={register}>
        <div className="header">Sign Up</div>
        <div className="inputs">
          <div className="input">
            <img className="img_icon" src={person} alt="username icon" />
            <input
              className="input_field"
              type="text"
              placeholder="Username"
              value={form.userName}
              onChange={(event) => updateField("userName", event.target.value)}
            />
          </div>
          <div className="input">
            <img className="img_icon" src={person} alt="first name icon" />
            <input
              className="input_field"
              type="text"
              placeholder="First Name"
              value={form.firstName}
              onChange={(event) => updateField("firstName", event.target.value)}
            />
          </div>
          <div className="input">
            <img className="img_icon" src={person} alt="last name icon" />
            <input
              className="input_field"
              type="text"
              placeholder="Last Name"
              value={form.lastName}
              onChange={(event) => updateField("lastName", event.target.value)}
            />
          </div>
          <div className="input">
            <img className="img_icon" src={emailIcon} alt="email icon" />
            <input
              className="input_field"
              type="email"
              placeholder="Email"
              value={form.email}
              onChange={(event) => updateField("email", event.target.value)}
            />
          </div>
          <div className="input">
            <img className="img_icon" src={passwordIcon} alt="password icon" />
            <input
              className="input_field"
              type="password"
              placeholder="Password"
              value={form.password}
              onChange={(event) => updateField("password", event.target.value)}
            />
          </div>
          <div className="input">
            <img className="img_icon" src={confirmIcon} alt="confirm password icon" />
            <input
              className="input_field"
              type="password"
              placeholder="Confirm Password"
              value={form.confirmPassword}
              onChange={(event) =>
                updateField("confirmPassword", event.target.value)
              }
            />
          </div>
        </div>
        <div className="submit_panel">
          <input className="submit" type="submit" value="Register" />
        </div>
      </form>
    </div>
  );
};

export default Register;
