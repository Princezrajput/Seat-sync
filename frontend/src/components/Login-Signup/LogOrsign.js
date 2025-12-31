import React, { useState } from "react";
import * as logFunc from "./loginFunctions.js";
import "./logOrsign.css";
import { FaFacebookF, FaTwitterSquare } from "react-icons/fa";

export default function LogOrsign({ history }) {
  let [userData, setUserData] = useState({});
  let [error, setError] = useState("");
  let [loading, setLoading] = useState(false);

  const getToSignUp = (e) => {
    e.preventDefault();
    history.push("/register");
  };

  // 🔹 ADDED: Cancel button handler
  const handleCancel = () => {
    history.push("/"); // ← Back to Home/Dashboard
  };

  const handleChangeEvent = (e, title) => {
    let value = e.target.value;
    setUserData({ ...userData, [title]: value });
    setError("");
  };

  const submitData = (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    if (!userData.email || !userData.password) {
      setError("Please enter both email and password");
      setLoading(false);
      return;
    }

    logFunc
      .logUserIn(userData)
      .then((response) => {
        if (response.data && response.data.token) {
          const { token } = response.data;
          sessionStorage.setItem("authToken", token);
          history.push("/routes");
        } else {
          setError("Invalid response from server");
          setLoading(false);
        }
      })
      .catch((error) => {
        console.error("Login error:", error);
        if (error.response) {
          const errorMessage =
            error.response.data?.message ||
            error.response.data?.error ||
            "Login failed";
          setError(errorMessage);
        } else if (error.request) {
          setError(
            "Cannot connect to server. Please check if backend is running on port 8080"
          );
        } else {
          setError("An error occurred. Please try again");
        }
        setLoading(false);
      });
  };

  return (
    <div className="container">
      <section className="myform-area">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <div className="form-area login-form">
                <div className="form-content">
                  <h2>Login</h2>
                  <p>you chose the right option</p>
                  <ul>
                    <li>
                      <a href="/#" className="facebook">
                        <FaFacebookF />
                      </a>
                    </li>
                  </ul>
                  <ul>
                    <li>
                      <a href="/#" className="twitter">
                        <FaTwitterSquare />
                      </a>
                    </li>
                  </ul>
                </div>

                <div className="form-input">
                  <h2>Enter Credentials</h2>

                  <form onSubmit={submitData}>
                    {error && (
                      <div className="alert alert-danger" role="alert">
                        {error}
                      </div>
                    )}

                    <div className="form-group">
                      <input
                        className="loginInfo"
                        type="email"
                        name="email"
                        required
                        value={userData.email || ""}
                        onChange={(e) => handleChangeEvent(e, "email")}
                        disabled={loading}
                      />
                      <label>Email-Id</label>
                    </div>

                    <div className="form-group">
                      <input
                        className="loginInfo"
                        type="password"
                        name="password"
                        required
                        value={userData.password || ""}
                        onChange={(e) => handleChangeEvent(e, "password")}
                        disabled={loading}
                      />
                      <label>password</label>
                    </div>

                    {/* 🔹 UPDATED: Login + Cancel buttons together */}
                    <div
                      className="myform-button"
                      style={{ display: "flex", gap: "10px" }}
                    >
                      <button
                        type="submit"
                        className="myform-btn"
                        disabled={loading}
                        style={{ flex: 1 }}
                      >
                        {loading ? "Logging in..." : "Login"}
                      </button>

                      <button
                        type="button"
                        onClick={handleCancel}
                        className="myform-btn"
                        style={{
                          backgroundColor: "#ccc",
                          color: "#000",
                          flex: 1,
                        }}
                      >
                        Cancel
                      </button>
                    </div>

                    <div>
                      <small className="form-text text-muted signup-text">
                        Don't have an account?
                      </small>
                      <span className="signUPtext">
                        <a href="/#" onClick={getToSignUp}>
                          Sign-Up
                        </a>
                      </span>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
