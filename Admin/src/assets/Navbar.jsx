import { Link } from "react-router-dom";
import { useNavigate } from "react-router";
import toast from "react-hot-toast";

const Navbar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    localStorage.removeItem("adminUser");
    toast.success("Logged out");
    navigate("/");
  };

  return (
    <div className="continer fluid d-flex text-center">
      <h1>BachatBazar</h1>
      <div
        className="d-flex position-relative align-items-center gap-5"
        style={{
          justifyContent: "center",
          left: "400px",
          fontSize: "25px",
        }}
      >
        <Link style={{ textDecoration: "none", color: "black" }} to="/dashboard/User">
          Users
        </Link>
        <Link style={{ textDecoration: "none", color: "black" }} to="/Orders">
          Orders
        </Link>
        <button
          onClick={handleLogout}
          style={{
            textDecoration: "none",
            color: "white",
            background: "red",
            border: "none",
            borderRadius: "5px",
            padding: "5px 15px",
            cursor: "pointer",
          }}
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default Navbar;
