import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { RiAdminFill, RiLockPasswordLine } from "react-icons/ri";
import { FaKey, FaUser } from "react-icons/fa";
import mylogo from "./assets/mylogo.jpg";
import adminLogo from "./assets/adminlogo.jpg";
import toast from "react-hot-toast";

const API = import.meta.env.VITE_API_URL || "http://localhost:8080";

const Admin = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    if (!email || !password) {
      toast.error("Please enter email and password");
      return;
    }
    try {
      const res = await fetch(`${API}/login`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (data.alert) {
        localStorage.setItem("adminToken", data.token);
        localStorage.setItem("adminUser", JSON.stringify(data.data));
        toast.success(data.message);
        navigate("/Dashboard");
      } else {
        toast.error(data.message);
      }
    } catch {
      toast.error("Server error. Make sure backend is running.");
    }
  };

  return (
    <div className="container fluid d-flex">
      <div
        className="container-left d-flex"
        style={{
          display: "flex",
          position: "relative",
          top: "20%",
          height: "80vh",
          width: "50%",
        }}
      >
        <img
          src={mylogo}
          alt=""
          style={{
            height: "70px",
            width: "70px",
            borderRadius: "100px",
            position: "relative",
            right: "50px",
            top: "10px",
          }}
        />
        <img
          src={adminLogo}
          alt=""
          style={{
            justifyContent: "center",
            alignItems: "center",
            height: "650px",
            width: "500px",
          }}
        />
      </div>
      <div
        className="container-right d-flex flex-column align-items-center"
        style={{ height: "100vh" }}
      >
        <h1
          style={{
            position: "relative",
            top: "100px",
            textDecoration: "underline",
            textDecorationColor: "green",
          }}
        >
          Login as Admin
        </h1>
        <FaUser
          style={{
            position: "relative",
            top: "215px",
            fontSize: "30px",
            right: "120px",
          }}
        />
        <input
          type="text"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{
            position: "absolute",
            border: "1px solid black",
            top: "255px",
            left: "820px",
            width: "450px",
            height: "60px",
            borderRadius: "10px",
          }}
        />
        <RiLockPasswordLine
          style={{
            position: "relative",
            fontSize: "35px",
            top: "290px",
            right: "120px",
          }}
        />
        <input
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{
            position: "absolute",
            top: "360px",
            left: "820px",
            height: "60px",
            width: "450px",
            borderRadius: "10px",
            border: "1px solid black",
          }}
        />
        <button
          onClick={handleLogin}
          style={{
            position: "relative",
            top: "380px",
            left: "130px",
            height: "60px",
            width: "320px",
            fontSize: "20px",
            backgroundColor: "green",
            color: "white",
            letterSpacing: "0.1em",
            borderRadius: "10px",
            border: "1px solid black",
          }}
        >
          Login
        </button>
      </div>
      <p
        style={{
          textAlign: "center",
          position: "relative",
          top: "600px",
          right: "120px",
        }}
      >
        Terms of use. Privacy Policy
      </p>
    </div>
  );
};

export default Admin;
