import { IoIosCart } from "react-icons/io";
import { FaUserCheck } from "react-icons/fa";
import { CiShoppingTag } from "react-icons/ci";
import Navbar from "./Navbar";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const API = import.meta.env.VITE_API_URL || "http://localhost:8080";

const Dashboard = () => {
  const [products, setProducts] = useState(null);
  const [user, setUser] = useState(null);

  const getProducts = async () => {
    try {
      const response = await fetch(`${API}/product`);
      const data = await response.json();
      setProducts(data);
    } catch (error) {
      console.log(error);
    }
  };

  const getUsers = async () => {
    try {
      const response = await fetch(`${API}/users`);
      const data = await response.json();
      setUser(data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getProducts();
    getUsers();
  }, []);

  if (products && user)
    return (
      <>
        <Navbar />
        <div
          className="dashbaord-head bg-primary p-2"
          style={{ height: "100px", color: "white" }}
        >
          <h1>Dashboard</h1>
          <div className="row d-flex">
            <div className="col d-flex gap-2">
              <div
                className="card p-2 w-50 bg-dark"
                style={{ height: "100px", color: "white" }}
              >
                <div className="d-flex justify-content-between">
                  <h3>Total Products</h3>
                  <IoIosCart className="px-1" style={{ fontSize: "40px" }} />
                </div>
                <p>{products && products.length}</p>
              </div>
              <div className="card p-2 w-50 bg-dark" style={{ color: "white" }}>
                <div className="d-flex justify-content-between">
                  <h3 className="px-2">Total Users</h3>
                  <CiShoppingTag className="px-1" style={{ fontSize: "40px" }} />
                </div>
                <p>{user && user.length}</p>
              </div>
              <div className="card w-50 p-2 bg-dark" style={{ color: "white" }}>
                <div className="d-flex justify-content-between">
                  <h3 className="px-2">Total Employee</h3>
                  <FaUserCheck className="px-1" style={{ fontSize: "40px" }} />
                </div>
                <p>{user && user.length}</p>
              </div>
            </div>
          </div>
        </div>
        <div className="d-flex justify-content-between">
          <h1
            className="position-relative"
            style={{ top: "120px", left: "20px" }}
          >
            Orders
          </h1>
          <Link
            to="/dashboard/Allorder"
            className="position-relative rounded bg-primary"
            style={{
              top: "120px",
              right: "50px",
              color: "white",
              width: "170px",
              textDecoration: "none",
              padding: "15px",
              paddingLeft: "20px",
              fontSize: "20px",
            }}
          >
            View all order
          </Link>
        </div>
        <div
          className="Container fluid position-relative px-5"
          style={{ top: "150px" }}
        >
          <table className="table border border-dark">
            <thead>
              <tr className="border-dark">
                <th scope="col">Product Name</th>
                <th scope="col">Category</th>
                <th scope="col">price</th>
              </tr>
            </thead>
            <tbody>
              {products &&
                products.map(
                  (product, index) =>
                    index < 5 && (
                      <tr key={product._id} className="border-dark">
                        <th>{product.name}</th>
                        <th>{product.category}</th>
                        <th>{product.price}</th>
                      </tr>
                    )
                )}
            </tbody>
          </table>
          <div className="d-flex justify-content-between">
            <h1
              className="position-relative"
              style={{ top: "20px", left: "20px" }}
            >
              User
            </h1>
            <Link
              to="/dashboard/User"
              className="position-relative rounded bg-primary"
              style={{
                top: "20px",
                color: "white",
                width: "170px",
                textDecoration: "none",
                padding: "15px",
                paddingLeft: "20px",
                fontSize: "20px",
              }}
            >
              View all user
            </Link>
          </div>
          <table
            className="table border border-dark position-relative"
            style={{ top: "50px" }}
          >
            <thead>
              <tr className="border-dark">
                <th scope="col">User Name</th>
                <th scope="col">Email</th>
                <th scope="col">Role</th>
              </tr>
            </thead>
            <tbody>
              {user &&
                user.map(
                  (u, index) =>
                    index < 5 && (
                      <tr key={u._id} className="border-dark">
                        <th>{u.firstName}</th>
                        <th>{u.email}</th>
                        <th>{u.role}</th>
                      </tr>
                    )
                )}
            </tbody>
          </table>
        </div>
      </>
    );
};

export default Dashboard;
